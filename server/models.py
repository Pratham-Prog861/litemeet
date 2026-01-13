from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class User(BaseModel):
    user_id: str
    email: str
    name: Optional[str] = None

class Meeting(BaseModel):
    meetingId: str
    createdBy: str
    createdAt: datetime
    participants: List[str] = []

class CreateMeetingResponse(BaseModel):
    meetingId: str
    url: str

class JoinMeetingRequest(BaseModel):
    meetingId: str
