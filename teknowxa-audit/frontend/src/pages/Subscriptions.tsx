import { useState, useEffect } from 'react';
import { subscriptionAPI } from '../services/api';
import { Plus, Pencil, Trash2, CreditCard } from 'lucide-react';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const response = await subscriptionAPI.getAll();
      setSubscriptions(response.data?.content || response.data || []);
    } catch (error) {
      console.error('Failed to fetch subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this subscription?')) {
      await subscriptionAPI.delete(id);
      fetchSubscriptions();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Subscriptions</h1>
          <p className="text-sm text-slate-400">Manage subscription plans and pricing</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition">
          <Plus className="w-4 h-4" /> Add Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? (
          <div className="col-span-3 text-center p-8 text-slate-400">Loading...</div>
        ) : subscriptions.length === 0 ? (
          <div className="col-span-3 text-center p-8 text-slate-400">No subscriptions found</div>
        ) : (
          subscriptions.map((sub) => (
            <div key={sub.id} className="bg-slate-800/40 rounded-xl border border-slate-700 p-5 hover:border-slate-600 transition">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-semibold text-white">{sub.name}</h3>
                </div>
                <div className="flex gap-1">
                  <button className="p-1 text-slate-400 hover:text-blue-400"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(sub.id)} className="p-1 text-slate-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <p className="text-2xl font-bold text-white">${sub.price}<span className="text-sm text-slate-400">/{sub.duration}</span></p>
              <div className="mt-3 flex flex-wrap gap-1">
                {sub.features?.map((f: string, i: number) => (
                  <span key={i} className="text-xs bg-slate-700/50 text-slate-300 px-2 py-1 rounded-full">{f}</span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}