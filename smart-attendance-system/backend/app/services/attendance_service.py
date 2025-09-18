from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.user import Attendance
from app.schemas.attendance import AttendanceCreate, AttendanceReport
from datetime import datetime

class AttendanceService:
    def __init__(self, db: Session):
        self.db = db

    def check_in(self, attendance_data: AttendanceCreate):
        attendance = Attendance(**attendance_data.dict(), check_in_time=datetime.utcnow())
        self.db.add(attendance)
        self.db.commit()
        self.db.refresh(attendance)
        return attendance

    def get_attendance_report(self, user_id: int) -> AttendanceReport:
        attendance_records = self.db.query(Attendance).filter(Attendance.user_id == user_id).all()
        if not attendance_records:
            raise HTTPException(status_code=404, detail="No attendance records found for this user.")
        return AttendanceReport(records=attendance_records)