import React, { useEffect, useState } from 'react';
import { fetchAttendanceData } from '../services/api';
import { AttendanceRecord } from '../types/attendance';

const AttendanceTable: React.FC = () => {
    const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getAttendanceData = async () => {
            try {
                const data = await fetchAttendanceData();
                setAttendanceRecords(data);
            } catch (err) {
                setError('Failed to fetch attendance data');
            } finally {
                setLoading(false);
            }
        };

        getAttendanceData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>User</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {attendanceRecords.map((record) => (
                    <tr key={record.id}>
                        <td>{record.date}</td>
                        <td>{record.user}</td>
                        <td>{record.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default AttendanceTable;