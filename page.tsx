'use client';

import { useState } from 'react';

export default function AdminDashboard() {
  const [audits] = useState([
    {
      id: '1',
      email: 'owner@bmw.com',
      model: '2023 M340i',
      engine: 'B58',
      riskScore: 82,
      status: 'completed',
      createdAt: '2026-06-03',
    },
    {
      id: '2',
      email: 'trackday@supra.com',
      model: '2024 Supra',
      engine: 'B58',
      riskScore: 71,
      status: 'pending',
      createdAt: '2026-06-04',
    },
  ]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Admin Dashboard</h1>
            <p className="text-white/60">BuildAuditor Operations</p>
          </div>
          <div className="text-sm px-4 py-2 bg-white/5 rounded-full border border-white/10">
            God Mode Mode Active
          </div>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-8">
          <h2 className="text-2xl mb-6">Recent Audits</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-white/10 text-sm text-white/60">
                  <th className="pb-4">Customer</th>
                  <th className="pb-4">Vehicle</th>
                  <th className="pb-4">Risk Score</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4">Date</th>
                  <th className="pb-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {audits.map((audit) => (
                  <tr key={audit.id} className="border-b border-white/10 hover:bg-white/5">
                    <td className="py-5">{audit.email}</td>
                    <td>{audit.model} ({audit.engine})</td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-sm ${audit.riskScore > 75 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {audit.riskScore}
                      </span>
                    </td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-xs ${audit.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                        {audit.status}
                      </span>
                    </td>
                    <td className="text-white/60">{audit.createdAt}</td>
                    <td>
                      <button className="text-red-500 hover:underline text-sm">View Full Report</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-xs text-white/40">
          This is a starter admin dashboard. Connect to Supabase for live data.
        </div>
      </div>
    </div>
  );
}
