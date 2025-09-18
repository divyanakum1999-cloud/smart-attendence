import React, { useEffect, useState } from 'react';
import { fetchAttendanceData } from '../services/api';
import AttendanceTable from '../components/AttendanceTable';

const Dashboard: React.FC = () => {
    const [attendanceData, setAttendanceData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getAttendanceData = async () => {
            try {
                const data = await fetchAttendanceData();
                setAttendanceData(data);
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
        <div>
            <h1>Dashboard</h1>
            <AttendanceTable data={attendanceData} />
        </div>
    );
};

export default Dashboard;