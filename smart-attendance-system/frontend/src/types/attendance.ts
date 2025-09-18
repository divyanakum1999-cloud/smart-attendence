export interface Attendance {
    id: number;
    userId: number;
    checkInTime: Date;
    checkOutTime: Date | null;
    date: Date;
    status: 'present' | 'absent' | 'late';
}

export interface AttendanceReport {
    date: Date;
    totalPresent: number;
    totalAbsent: number;
    totalLate: number;
    attendanceDetails: Attendance[];
}