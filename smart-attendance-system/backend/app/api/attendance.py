from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from ..models.user import Attendance
from ..schemas.attendance import AttendanceCreate, AttendanceReport
from ..services.attendance_service import AttendanceService
from ..utils.auth import get_current_user

router = APIRouter()

@router.post("/check-in", response_model=AttendanceReport)
def check_in(attendance: AttendanceCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    try:
        return AttendanceService.check_in(db=db, user=current_user, attendance=attendance)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/reports", response_model=List[AttendanceReport])
def get_attendance_reports(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    try:
        return AttendanceService.get_reports(db=db, user=current_user)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))