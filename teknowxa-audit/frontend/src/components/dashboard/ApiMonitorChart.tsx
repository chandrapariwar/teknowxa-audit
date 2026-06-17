import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ApiMonitorChart: React.FC = () => {
    const [chartData, setChartData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchChartData();
    }, []);

    const fetchChartData = async () => {
        try {
            const response = await api.get('/dashboard/charts/api-monitor');
            setChartData(response.data?.data || response.data);
        } catch (error) {
            console.error('Error fetching chart data:', error);
            // Fallback demo data
            setChartData({
                chartData: [
                    { date: 'Mon', success: 0, failed: 0 },
                    { date: 'Tue', success: 0, failed: 0 },
                    { date: 'Wed', success: 0, failed: 0 },
                    { date: 'Thu', success: 0, failed: 0 },
                    { date: 'Fri', success: 0, failed: 0 },
                    { date: 'Sat', success: 0, failed: 0 },
                    { date: 'Sun', success: 0, failed: 0 },
                ],
                totalEndpoints: 0,
                avgResponseTime: 0
            });
        } finally {
            setLoading(false);
        }
    };

    const maxValue = chartData?.chartData ? Math.max(
        ...chartData.chartData.flatMap((d: any) => [d.success, d.failed])
    ) : 10;

    if (loading) {
        return (
            <div className="bg-surface-800 rounded-lg border border-surface-700 p-4">
                <div className="animate-pulse">
                    <div className="h-6 bg-surface-700 rounded w-32 mb-4"></div>
                    <div className="h-48 bg-surface-700 rounded"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-surface-800 rounded-lg border border-surface-700 p-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-200">API Monitor</h3>
                <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-gray-400">Success</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-gray-400">Failed</span>
                    </div>
                </div>
            </div>

            {/* Bar Chart */}
            <div className="h-48 flex items-end gap-2">
                {chartData?.chartData?.map((day: any, idx: number) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full flex flex-col gap-1">
                            <div
                                className="w-full bg-green-500 rounded-t transition-all duration-500"
                                style={{ height: `${(day.success / (maxValue || 1)) * 120}px` }}
                            ></div>
                            <div
                                className="w-full bg-red-500 rounded-b transition-all duration-500"
                                style={{ height: `${(day.failed / (maxValue || 1)) * 80}px` }}
                            ></div>
                        </div>
                        <span className="text-xs text-gray-500 mt-2">{day.date}</span>
                    </div>
                ))}
            </div>

            {/* Stats */}
            <div className="flex justify-between mt-4 pt-4 border-t border-surface-700">
                <div>
                    <p className="text-xs text-gray-500">Total Endpoints</p>
                    <p className="text-lg font-semibold text-gray-200">{chartData?.totalEndpoints || 0}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Avg Response Time</p>
                    <p className="text-lg font-semibold text-gray-200">{chartData?.avgResponseTime || 0}ms</p>
                </div>
            </div>
        </div>
    );
};

export default ApiMonitorChart;