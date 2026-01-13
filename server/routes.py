import string
import random
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from database import meetings_collection
from models import CreateMeetingResponse, Meeting
from auth import verify_token

router = APIRouter()

def generate_meeting_id():
    chars = string.ascii_lowercase + string.digits
    return ''.join(random.choices(chars, k=6))

@router.post("/create", response_model=CreateMeetingResponse)
async def create_meeting(user: dict = Depends(verify_token)):
    meeting_id = generate_meeting_id()
    while await meetings_collection.find_one({"meetingId": meeting_id}):
        meeting_id = generate_meeting_id()

    new_meeting = {
        "meetingId": meeting_id,
        "createdBy": user.get("sub"),
        "createdAt": datetime.utcnow(),
        "participants": []
    }
    
    await meetings_collection.insert_one(new_meeting)
    
    return {
        "meetingId": meeting_id,
        "url": f"/meeting/{meeting_id}"
    }

@router.get("/{meeting_id}")
async def validate_meeting(meeting_id: str):
    meeting = await meetings_collection.find_one({"meetingId": meeting_id})
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    
    return {"valid": True, "meetingId": meeting_id}
