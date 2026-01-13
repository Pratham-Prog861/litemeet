import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SimplePeer, { Instance } from "simple-peer";
import { useUser } from "@clerk/clerk-react";
import { useSocket } from "../contexts/SocketContext";
import { Button } from "../components/Button";
import { Navbar } from "../components/Navbar";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageSquare,
  Users,
  Copy,
  ScreenShare,
} from "lucide-react";
import { cn, formatTime } from "../lib/utils";
import { ChatMessage, PeerSignalPayload } from "../types";

export const Room: React.FC = () => {
  const { id: roomId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useUser();
  const { socket, isConnected } = useSocket();

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [remoteUserId, setRemoteUserId] = useState<string | null>(null);
  const [callAccepted, setCallAccepted] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const myVideo = useRef<HTMLVideoElement>(null);
  const remoteVideo = useRef<HTMLVideoElement>(null);
  const connectionRef = useRef<Instance | null>(null);
  const screenTrackRef = useRef<MediaStreamTrack | null>(null);

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((currentStream) => {
        setStream(currentStream);
        if (myVideo.current) {
          myVideo.current.srcObject = currentStream;
        }
      })
      .catch((err) => {
        console.error("Failed to get media:", err);
        setError(
          "Could not access camera/microphone. Please check permissions."
        );
      });

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!socket || !stream || !user || !roomId) return;

    socket.emit("join-room", { roomId, userId: user.id, name: user.fullName });

    socket.on(
      "user-connected",
      ({ userId, name }: { userId: string; name: string }) => {
        console.log("User connected:", name);
        setRemoteUserId(userId);
        callUser(userId);
      }
    );

    socket.on("offer", async (data: { offer: any; from: string }) => {
      console.log("Receiving call from", data.from);
      setRemoteUserId(data.from);
      answerCall(data.offer, data.from);
    });

    socket.on("answer", (data: { answer: any }) => {
      console.log("Call answered");
      setCallAccepted(true);
      connectionRef.current?.signal(data.answer);
    });

    socket.on("ice-candidate", (data: { candidate: any }) => {
      connectionRef.current?.signal(data.candidate);
    });

    socket.on("chat-message", (message: ChatMessage) => {
      setMessages((prev) => [
        ...prev,
        { ...message, isSelf: message.senderId === user.id },
      ]);
    });

    return () => {
      socket.off("user-connected");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
      socket.off("chat-message");
      connectionRef.current?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, stream, user, roomId]);

  const callUser = (remoteSocketId: string) => {
    if (!stream) return;

    const peer = new SimplePeer({
      initiator: true,
      trickle: false,
      stream: stream,
    });

    peer.on("signal", (data) => {
      if (data.type === "offer") {
        socket?.emit("offer", {
          meetingId: roomId,
          to: remoteSocketId,
          offer: data,
        });
      } else if (data.candidate) {
        socket?.emit("ice-candidate", {
          meetingId: roomId,
          candidate: data,
          to: remoteSocketId,
        });
      }
    });

    peer.on("stream", (currentRemoteStream) => {
      setRemoteStream(currentRemoteStream);
      if (remoteVideo.current) {
        remoteVideo.current.srcObject = currentRemoteStream;
      }
    });

    connectionRef.current = peer;
  };

  const answerCall = (callSignal: any, callerId: string) => {
    if (!stream) return;

    setCallAccepted(true);
    const peer = new SimplePeer({
      initiator: false,
      trickle: false,
      stream: stream,
    });

    peer.on("signal", (data) => {
      if (data.type === "answer") {
        socket?.emit("answer", {
          meetingId: roomId,
          to: callerId,
          answer: data,
        });
      } else if (data.candidate) {
        socket?.emit("ice-candidate", {
          meetingId: roomId,
          candidate: data,
          to: callerId,
        });
      }
    });

    peer.on("stream", (currentRemoteStream) => {
      setRemoteStream(currentRemoteStream);
      if (remoteVideo.current) {
        remoteVideo.current.srcObject = currentRemoteStream;
      }
    });

    peer.signal(callSignal);
    connectionRef.current = peer;
  };

  const toggleMic = () => {
    if (stream) {
      stream.getAudioTracks()[0].enabled = !isMicOn;
      setIsMicOn(!isMicOn);
    }
  };

  const toggleCamera = () => {
    if (stream) {
      stream.getVideoTracks()[0].enabled = !isCameraOn;
      setIsCameraOn(!isCameraOn);
    }
  };

  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          cursor: true,
        } as DisplayMediaStreamOptions);
        const screenTrack = screenStream.getVideoTracks()[0];

        if (connectionRef.current && stream) {
          const videoTrack = stream.getVideoTracks()[0];
          connectionRef.current.replaceTrack(videoTrack, screenTrack, stream);
        }

        screenTrack.onended = () => {
          stopScreenShare();
        };

        screenTrackRef.current = screenTrack;
        setIsScreenSharing(true);
      } catch (error) {
        console.error("Error sharing screen", error);
      }
    } else {
      stopScreenShare();
    }
  };

  const stopScreenShare = () => {
    if (screenTrackRef.current && stream && connectionRef.current) {
      const videoTrack = stream.getVideoTracks()[0];
      connectionRef.current.replaceTrack(
        screenTrackRef.current,
        videoTrack,
        stream
      );
      screenTrackRef.current.stop();
      screenTrackRef.current = null;
      setIsScreenSharing(false);
    }
  };

  const leaveCall = () => {
    connectionRef.current?.destroy();
    stream?.getTracks().forEach((track) => track.stop());
    navigate("/dashboard");
    window.location.reload();
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user || !roomId) return;

    const messageData: ChatMessage = {
      id: crypto.randomUUID(),
      senderId: user.id,
      senderName: user.fullName || "User",
      text: newMessage,
      timestamp: Date.now(),
      isSelf: true,
    };

    socket?.emit("chat-message", {
      meetingId: roomId,
      message: messageData.text,
      sender: messageData.senderName,
      timestamp: messageData.timestamp,
    });

    setMessages((prev) => [...prev, messageData]);
    setNewMessage("");
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Meeting link copied to clipboard!");
  };

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-white p-4">
        <div className="glass-strong p-10 rounded-3xl max-w-md text-center border border-destructive/30 shadow-2xl">
          <VideoOff className="w-20 h-20 text-destructive mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-3">Camera Access Error</h2>
          <p className="text-muted-foreground mb-8 text-lg">{error}</p>
          <Button
            onClick={() => navigate("/dashboard")}
            className="gradient-primary hover:opacity-90"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        <div
          className={cn(
            "flex-1 p-4 flex flex-col transition-all duration-300",
            chatOpen ? "mr-0 md:mr-80" : ""
          )}
        >
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 h-full max-h-[calc(100vh-8rem)]">
            <div className="relative glass-strong rounded-3xl overflow-hidden border border-white/10 shadow-2xl group hover:border-primary/30 transition-all">
              <video
                playsInline
                muted
                ref={myVideo}
                autoPlay
                className={cn(
                  "w-full h-full object-cover mirror",
                  !isCameraOn && "hidden"
                )}
              />
              {!isCameraOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/10 to-accent/10">
                  <div className="w-28 h-28 rounded-full gradient-primary flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
                    {user?.firstName?.charAt(0) || "U"}
                  </div>
                </div>
              )}
              <div className="absolute bottom-5 left-5 glass px-4 py-2 rounded-xl text-sm text-white font-semibold shadow-lg border border-white/10">
                You {isScreenSharing && "(Presenting)"}
              </div>
            </div>

            {callAccepted || remoteStream ? (
              <div className="relative glass-strong rounded-3xl overflow-hidden border border-white/10 shadow-2xl hover:border-primary/30 transition-all">
                <video
                  playsInline
                  ref={remoteVideo}
                  autoPlay
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-5 left-5 glass px-4 py-2 rounded-xl text-sm text-white font-semibold shadow-lg border border-white/10">
                  Participant
                </div>
              </div>
            ) : (
              <div className="glass rounded-3xl border border-dashed border-white/20 flex flex-col items-center justify-center text-muted-foreground gap-6 hover:border-primary/30 transition-all">
                <div className="p-6 bg-primary/20 rounded-full animate-pulse">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <p className="text-lg font-medium">
                  Waiting for others to join...
                </p>
                <div
                  className="flex items-center gap-3 glass-strong px-4 py-3 rounded-xl cursor-pointer hover:border-primary/30 border border-white/10 transition-all group"
                  onClick={copyInviteLink}
                >
                  <span className="text-sm font-mono text-foreground">
                    {roomId}
                  </span>
                  <Copy className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className={cn(
            "fixed right-0 top-16 bottom-0 w-80 glass-strong border-l border-white/10 transform transition-transform duration-300 ease-in-out z-20 flex flex-col shadow-2xl",
            chatOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="p-5 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-bold text-xl text-foreground">Meeting Chat</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setChatOpen(false)}
              className="hover:bg-white/10 rounded-xl"
            >
              ×
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-hide">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col max-w-[85%]",
                  msg.isSelf ? "ml-auto items-end" : "mr-auto items-start"
                )}
              >
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span className="text-xs font-bold text-muted-foreground">
                    {msg.senderName}
                  </span>
                  <span className="text-[10px] text-muted-foreground/60">
                    {formatTime(msg.timestamp)}
                  </span>
                </div>
                <div
                  className={cn(
                    "px-4 py-2.5 rounded-2xl text-sm font-medium shadow-lg",
                    msg.isSelf
                      ? "gradient-primary text-white rounded-tr-sm"
                      : "glass border border-white/10 text-foreground rounded-tl-sm"
                  )}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} className="p-5 border-t border-white/10">
            <div className="flex gap-3">
              <input
                type="text"
                className="flex-1 glass border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary text-white placeholder:text-muted-foreground transition-all"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button
                type="submit"
                size="sm"
                disabled={!newMessage.trim()}
                className="gradient-primary hover:opacity-90 px-6 rounded-xl font-semibold"
              >
                Send
              </Button>
            </div>
          </form>
        </div>
      </div>

      <div className="h-24 glass-strong border-t border-white/10 px-8 flex items-center justify-between z-30 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 glass px-4 py-2 rounded-xl border border-white/10">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">
              {formatTime(Date.now())}
            </span>
          </div>
          <div className="h-6 w-px bg-white/10 hidden md:block" />
          <span className="text-sm font-semibold text-foreground font-mono glass px-4 py-2 rounded-xl border border-white/10">
            {roomId}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant={isMicOn ? "secondary" : "danger"}
            size="icon"
            onClick={toggleMic}
            className="rounded-2xl w-14 h-14 hover:scale-110 transition-all shadow-lg"
          >
            {isMicOn ? (
              <Mic className="w-6 h-6" />
            ) : (
              <MicOff className="w-6 h-6" />
            )}
          </Button>

          <Button
            variant={isCameraOn ? "secondary" : "danger"}
            size="icon"
            onClick={toggleCamera}
            className="rounded-2xl w-14 h-14 hover:scale-110 transition-all shadow-lg"
          >
            {isCameraOn ? (
              <Video className="w-6 h-6" />
            ) : (
              <VideoOff className="w-6 h-6" />
            )}
          </Button>

          <Button
            variant={isScreenSharing ? "primary" : "secondary"}
            size="icon"
            onClick={toggleScreenShare}
            className="rounded-2xl w-14 h-14 hover:scale-110 transition-all shadow-lg"
          >
            <ScreenShare className="w-6 h-6" />
          </Button>

          <Button
            variant="danger"
            size="lg"
            onClick={leaveCall}
            className="rounded-2xl px-10 h-14 ml-4 hover:scale-105 transition-all shadow-xl font-semibold"
          >
            <PhoneOff className="w-5 h-5 mr-3" />
            End Call
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="icon"
            onClick={copyInviteLink}
            title="Copy Invite Link"
            className="rounded-2xl w-12 h-12 hover:scale-110 transition-all"
          >
            <Copy className="w-5 h-5" />
          </Button>

          <Button
            variant={chatOpen ? "primary" : "secondary"}
            size="icon"
            onClick={() => setChatOpen(!chatOpen)}
            className="relative rounded-2xl w-12 h-12 hover:scale-110 transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            {messages.length > 0 && !chatOpen && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full border-2 border-background shadow-lg animate-pulse" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
