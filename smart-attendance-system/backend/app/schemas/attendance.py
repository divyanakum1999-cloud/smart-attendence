from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class AttendanceBase(BaseModel):
    user_id: int
    check_in_time: datetime
    check_out_time: Optional[datetime] = None

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceUpdate(BaseModel):
    check_out_time: datetime

class Attendance(AttendanceBase):
    id: int

    class Config:
        orm_mode = True

class AttendanceReport(BaseModel):
    user_id: int
    total_days_present: int
    total_days_absent: int
    attendance_records: List[Attendance]