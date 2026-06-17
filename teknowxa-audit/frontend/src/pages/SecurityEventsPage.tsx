import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

interface SecurityEvent {
    id: string;
    eventType: string;
    severity: string;
    description: string;
    sourceIp: string;
    username: string;
    createdAt: string;
}

const SecurityEventsPage: React.FC = () => {
    const [events, setEvents] = useState<SecurityEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [severity, setSeverity] = useState('');

    useEffect(() => {
        fetchEvents();
    }, [severity]);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await api.get('/security-events', {
                params: { severity: severity || undefined }
            });
            setEvents(response.data?.data || response.data || []);
        } catch (error) {
            console.error('Error fetching security events:', error);
            toast.error('Failed to fetch security events');
        } finally {
            setLoading(false);
        }
    };

    const getSeverityColor = (severity: string) => {
        const colors: Record<string, string> = {
            CRITICAL: 'bg-red-600/20 text-red-400',
            HIGH: 'bg-orange-600/20 text-orange-400',
            MEDIUM: 'bg-yellow-600/20 text-yellow-400',
            LOW: 'bg-green-600/20 text-green-400'
        };
        return colors[severity] || 'bg-gray-600/20 text-gray-400';
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-200">Security Events</h1>
                <select
                    className="p-2 border border-surface-700 rounded bg-surface-900 text-gray-200"
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                >
                    <option value="">All Severities</option>
                    <option value="CRITICAL">Critical</option>
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                </select>
            </div>

            {loading ? (
                <div className="text-center py-10 text-gray-400">Loading...</div>
            ) : events.length === 0 ? (
                <div className="text-center py-10 text-gray-400">No security events found</div>
            ) : (
                <div className="space-y-3">
                    {events.map((event) => (
                        <div key={event.id} className="bg-surface-800 rounded-lg p-4 border border-surface-700">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(event.severity)}`}>
                                            {event.severity}
                                        </span>
                                        <span className="text-sm text-gray-400">{event.eventType}</span>
                                    </div>
                                    <p className="text-gray-200 mt-2">{event.description}</p>
                                    <div className="flex gap-4 mt-2 text-xs text-gray-500">
                                        <span>User: {event.username || 'System'}</span>
                                        <span>IP: {event.sourceIp || '-'}</span>
                                        <span>Time: {new Date(event.createdAt).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SecurityEventsPage;