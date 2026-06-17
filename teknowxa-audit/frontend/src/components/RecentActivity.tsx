import React from 'react';

interface Activity {
  id: string;
  type: string;
  title: string;
  timestamp: string;
  status?: string;
  severity?: string;
}

interface RecentActivityProps {
  activities?: Activity[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities = [] }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No recent activities</p>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className="border-b pb-2">
              <p className="font-medium">{activity.title}</p>
              <p className="text-sm text-gray-500">{activity.timestamp}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivity;