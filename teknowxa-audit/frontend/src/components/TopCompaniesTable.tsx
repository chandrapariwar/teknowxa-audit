// Add at top:
import React from 'react';

const companies = [
  { name: 'Acme Corporation', plan: 'Enterprise', users: 48, mrr: 999, ai: 12847, status: 'active' },
  { name: 'TechStart Labs', plan: 'Growth', users: 24, mrr: 299, ai: 8234, status: 'active' },
  { name: 'Innovate Inc', plan: 'Enterprise', users: 156, mrr: 2499, ai: 34120, status: 'active' },
  { name: 'DataFlow Co', plan: 'Growth', users: 18, mrr: 299, ai: 5432, status: 'trial' },
  { name: 'CloudPeak', plan: 'Starter', users: 8, mrr: 49, ai: 1205, status: 'active' }
];

export default function TopCompaniesTable() {
  return (
    <div className="bg-[#111827] rounded-xl border border-[#1E2A3A] overflow-hidden">
      <div className="p-4 border-b border-[#1E2A3A]">
        <h3 className="text-white font-semibold">Top Companies by Revenue</h3>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-[#0F172A]">
          <tr className="text-left text-gray-400">
            <th className="p-3">Company</th>
            <th className="p-3">Plan</th>
            <th className="p-3">Users</th>
            <th className="p-3">MRR</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c, i) => (
            <tr key={i} className="border-t border-[#1E2A3A]">
              <td className="p-3 text-white">{c.name}</td>
              <td className="p-3 text-gray-300">{c.plan}</td>
              <td className="p-3 text-gray-300">{c.users}</td>
              <td className="p-3 text-gray-300">${c.mrr}</td>
              <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${c.status === 'active' ? 'bg-green-400/10 text-green-400' : 'bg-yellow-400/10 text-yellow-400'}`}>{c.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}