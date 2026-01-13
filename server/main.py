from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router as meeting_router
from sockets import socket_app

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meeting_router, prefix="/api/meetings", tags=["Meetings"])

# Mount Socket.IO at root so it's accessible at /socket.io/
app.mount("/", socket_app)

@app.get("/")
async def root():
    return {"message": "LiteMeet Server is running"}
