import React, { useState, useEffect } from 'react';
import api from '../../services/api';

interface Activity {
    type: string;
    title: string;
    timestamp: string;
    status?: string;
    severity?: string;
    details?: string;
}

const RecentActivity: React.FC = () => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchActivities();
    }, []);

    const fetchActivities = async () => {
        try {
            const response = await api.get('/dashboard/recent-activity');
            setActivities(response.data?.data || response.data || []);
        } catch (error) {
            console.error('Error fetching activities:', error);
            setActivities([]);
        } finally {
            setLoading(false);
        }
    };

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'API_CALL': return '🔌';
            case 'FINDING': return '🔍';
            case 'USER': return '👤';
            default: return '📋';
        }
    };

    const getActivityColor = (type: string, status?: string) => {
        if (type === 'API_CALL') {
            return status === 'SUCCESS' ? 'text-green-400' : 'text-red-400';
        }
        if (type === 'FINDING') return 'text-yellow-400';
        return 'text-blue-400';
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} min ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    };

    if (loading) {
        return (
            <div className="bg-surface-800 rounded-lg shadow p-6 border border-surface-700">
                <h3 className="text-lg font-semibold text-gray-200 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="animate-pulse flex items-center gap-3">
                            <div className="w-2 h-2 bg-surface-600 rounded-full"></div>
                            <div className="flex-1">
                                <div className="h-4 bg-surface-700 rounded w-3/4"></div>
                                <div className="h-3 bg-surface-700 rounded w-1/2 mt-1"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-surface-800 rounded-lg shadow p-6 border border-surface-700">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Recent Activity</h3>
            <div className="space-y-4">
                {activities.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <p>No recent activity</p>
                    </div>
                ) : (
                    activities.map((activity, index) => (
                        <div key={index} className="flex items-start gap-3 pb-3 border-b border-surface-700 last:border-0">
                            <div className="flex-shrink-0 text-xl">{getActivityIcon(activity.type)}</div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between flex-wrap gap-2">
                                    <p className={`text-sm font-medium ${getActivityColor(activity.type, activity.status)}`}>
                                        {activity.title}
                                    </p>
                                    <span className="text-xs text-gray-500">{formatTimestamp(activity.timestamp)}</span>
                                </div>
                                {activity.details && <p className="text-xs text-gray-400 mt-1">{activity.details}</p>}
                                {activity.severity && (
                                    <span className={`inline-block text-xs px-2 py-0.5 rounded mt-1 ${
                                        activity.severity === 'CRITICAL' ? 'bg-red-600/20 text-red-400' :
                                        activity.severity === 'HIGH' ? 'bg-orange-600/20 text-orange-400' :
                                        activity.severity === 'MEDIUM' ? 'bg-yellow-600/20 text-yellow-400' :
                                        'bg-green-600/20 text-green-400'
                                    }`}>
                                        {activity.severity}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default RecentActivity;