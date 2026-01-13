import socketio
from datetime import datetime
from database import meetings_collection

sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')
socket_app = socketio.ASGIApp(sio)

@sio.event
async def connect(sid, environ):
    print(f"Client connected: {sid}")

@sio.event
async def disconnect(sid):
    print(f"Client disconnected: {sid}")

@sio.on("join-room")
async def handle_join_room(sid, data):
    room_id = data.get("meetingId")
    user_id = data.get("userId")
    if room_id:
        sio.enter_room(sid, room_id)
        await sio.emit("user-connected", {"userId": user_id}, room=room_id, skip_sid=sid)
        print(f"User {user_id} joined room {room_id}")

@sio.on("offer")
async def handle_offer(sid, data):
    room_id = data.get("meetingId")
    offer = data.get("offer")
    user_id = data.get("userId")
    if room_id:
        await sio.emit("offer", {"offer": offer, "userId": user_id}, room=room_id, skip_sid=sid)

@sio.on("answer")
async def handle_answer(sid, data):
    room_id = data.get("meetingId")
    answer = data.get("answer")
    user_id = data.get("userId")
    if room_id:
        await sio.emit("answer", {"answer": answer, "userId": user_id}, room=room_id, skip_sid=sid)

@sio.on("ice-candidate")
async def handle_ice_candidate(sid, data):
    room_id = data.get("meetingId")
    candidate = data.get("candidate")
    user_id = data.get("userId")
    if room_id:
        await sio.emit("ice-candidate", {"candidate": candidate, "userId": user_id}, room=room_id, skip_sid=sid)

@sio.on("chat-message")
async def handle_chat_message(sid, data):
    room_id = data.get("meetingId")
    message = data.get("message")
    sender = data.get("sender")
    timestamp = data.get("timestamp")
    
    if room_id:
        await sio.emit("chat-message", {
            "message": message,
            "sender": sender,
            "timestamp": timestamp
        }, room=room_id)

@sio.on("leave-room")
async def handle_leave_room(sid, data):
    room_id = data.get("meetingId")
    user_id = data.get("userId")
    if room_id:
        sio.leave_room(sid, room_id)
        await sio.emit("user-disconnected", {"userId": user_id}, room=room_id)
