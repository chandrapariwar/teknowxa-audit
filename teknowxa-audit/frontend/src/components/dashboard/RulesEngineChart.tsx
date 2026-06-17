import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const RulesEngineChart: React.FC = () => {
    const [rulesData, setRulesData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRulesData();
    }, []);

    const fetchRulesData = async () => {
        try {
            const response = await api.get('/dashboard/charts/rules-engine');
            setRulesData(response.data?.data || response.data);
        } catch (error) {
            console.error('Error fetching rules data:', error);
            setRulesData({
                rules: [],
                totalExecutions: 0,
                totalFindingsGenerated: 0
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-surface-800 rounded-lg border border-surface-700 p-4">
                <div className="animate-pulse">
                    <div className="h-6 bg-surface-700 rounded w-32 mb-4"></div>
                    <div className="space-y-2">
                        <div className="h-10 bg-surface-700 rounded"></div>
                        <div className="h-10 bg-surface-700 rounded"></div>
                        <div className="h-10 bg-surface-700 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-surface-800 rounded-lg border border-surface-700 p-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-200">Rules Engine</h3>
                <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                        <span className="text-gray-400">Executions</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span className="text-gray-400">Findings</span>
                    </div>
                </div>
            </div>

            {/* Rules List */}
            <div className="space-y-3 max-h-48 overflow-y-auto">
                {rulesData?.rules?.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <p>No active rules configured</p>
                        <button className="mt-2 text-primary-400 text-sm hover:underline">
                            Create a rule →
                        </button>
                    </div>
                ) : (
                    rulesData?.rules?.map((rule: any, idx: number) => (
                        <div key={idx} className="flex items-center justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-medium text-gray-200">{rule.name}</p>
                                    {rule.active && (
                                        <span className="px-1.5 py-0.5 text-xs rounded-full bg-green-600/20 text-green-400">
                                            Active
                                        </span>
                                    )}
                                </div>
                                <div className="flex gap-4 mt-1">
                                    <span className="text-xs text-gray-500">
                                        Executions: {rule.executionCount || 0}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        Findings: {rule.findingsGenerated || 0}
                                    </span>
                                </div>
                            </div>
                            <div className="w-24 h-1 bg-surface-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary-500 rounded-full"
                                    style={{ width: `${Math.min((rule.executionCount / 100) * 100, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer Stats */}
            <div className="flex justify-between mt-4 pt-4 border-t border-surface-700">
                <div>
                    <p className="text-xs text-gray-500">Total Executions</p>
                    <p className="text-lg font-semibold text-gray-200">{rulesData?.totalExecutions || 0}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Findings Generated</p>
                    <p className="text-lg font-semibold text-gray-200">{rulesData?.totalFindingsGenerated || 0}</p>
                </div>
            </div>
        </div>
    );
};

export default RulesEngineChart;