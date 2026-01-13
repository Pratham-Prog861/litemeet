import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Video,
  Keyboard,
  ArrowRight,
  CheckCircle2,
  PhoneOff,
  Mic,
} from "lucide-react";
import { Button } from "../ui/button";
import { useAuth } from "@clerk/clerk-react";
import { cn } from "../../lib/utils";

export const Hero = () => {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const [meetingId, setMeetingId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const createMeeting = async () => {
    setIsLoading(true);
    try {
      const token = await getToken();
      const res = await fetch("http://localhost:8000/api/meetings/create", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      navigate(`/meeting/${data.meetingId}`);
    } catch (error) {
      console.error("Failed to create meeting", error);
    } finally {
      setIsLoading(false);
    }
  };

  const joinMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (meetingId.trim()) {
      navigate(`/meeting/${meetingId}`);
    }
  };

  return (
    <section className="relative pt-32 pb-24 lg:pt-52 lg:pb-36 overflow-hidden">
      {/* Enhanced Background Gradients */}
      <div className="absolute inset-0 gradient-hero opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 text-center lg:text-left space-y-10">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border-primary/20 hover:border-primary/40 transition-all duration-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold text-foreground">
                Trusted by 10,000+ teams worldwide
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]">
              Video meetings. <br className="hidden md:block" />
              <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient bg-size-[200%_auto]">
                Simplified.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Connect, collaborate, and create together with crystal-clear HD
              video. Built for teams of all sizes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={createMeeting}
                disabled={isLoading}
                className="w-full sm:w-auto text-lg h-16 px-10 gradient-primary hover:opacity-90 text-white shadow-2xl shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-primary/40 rounded-xl font-semibold"
              >
                <Video className="w-6 h-6 mr-3" />
                {isLoading ? "Creating..." : "New Meeting"}
              </Button>

              <form
                onSubmit={joinMeeting}
                className="relative w-full sm:w-auto group"
              >
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Keyboard className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Enter meeting code"
                  className="w-full sm:w-80 glass-strong text-white rounded-xl pl-14 pr-5 h-16 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-muted-foreground text-lg"
                  value={meetingId}
                  onChange={(e) => setMeetingId(e.target.value)}
                />
              </form>
            </div>

            {/* Feature Pills */}
            <div className="pt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start text-sm">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-foreground font-medium">
                  Free forever
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-foreground font-medium">HD Quality</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-foreground font-medium">
                  No downloads
                </span>
              </div>
            </div>
          </div>

          {/* Mock Meeting Preview */}
          <div className="flex-1 w-full max-w-2xl lg:max-w-none relative">
            <div className="relative glass-strong rounded-3xl shadow-2xl overflow-hidden aspect-video border border-white/10 hover:border-primary/30 transition-all duration-500 group">
              {/* Window Controls */}
              <div className="absolute top-5 left-5 flex gap-2 z-10">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500 group-hover:bg-red-400 transition-colors" />
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500 group-hover:bg-yellow-400 transition-colors" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-500 group-hover:bg-green-400 transition-colors" />
              </div>

              {/* Video Grid */}
              <div className="absolute inset-0 grid grid-cols-2 gap-3 p-6 pt-14">
                {[
                  {
                    name: "Sarah Chen",
                    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
                  },
                  {
                    name: "Mike Johnson",
                    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
                  },
                  {
                    name: "You",
                    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
                  },
                ].map((person, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-800/50 rounded-2xl relative overflow-hidden group/card border border-white/5 hover:border-primary/30 transition-all duration-300"
                  >
                    <img
                      src={person.img}
                      alt={person.name}
                      className="w-full h-full object-cover opacity-90 group-hover/card:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-3 left-3 glass px-3 py-1.5 rounded-lg text-xs text-white font-semibold shadow-lg">
                      {person.name}
                    </div>
                  </div>
                ))}

                {/* Waiting Tile */}
                <div className="glass rounded-2xl relative overflow-hidden flex items-center justify-center border border-dashed border-white/20 hover:border-primary/40 transition-all duration-300">
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3 text-primary group-hover:scale-110 transition-transform">
                      <Video className="w-7 h-7" />
                    </div>
                    <div className="text-sm font-semibold text-muted-foreground">
                      Waiting...
                    </div>
                  </div>
                </div>
              </div>

              {/* Control Bar */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 glass-strong px-6 py-3.5 rounded-2xl border border-white/20 shadow-2xl">
                <div className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110">
                  <Video className="w-5 h-5 text-white" />
                </div>
                <div className="w-11 h-11 rounded-xl bg-destructive hover:bg-destructive/80 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 shadow-lg shadow-destructive/20">
                  <PhoneOff className="w-5 h-5 text-white" />
                </div>
                <div className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110">
                  <Mic className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
