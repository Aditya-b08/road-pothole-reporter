import React, { useState } from 'react';
import PotholeCard from '../components/PotholeCard';
import { MOCK_REPORTS } from '../constants';
import { List, Search, Filter } from 'lucide-react';

const MyReports = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReports = MOCK_REPORTS.filter(r => 
    r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.location.address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-24 md:pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">MY REPORTS</h1>
          <p className="text-neutral-500 font-medium">Tracking {MOCK_REPORTS.length} reports submitted by you.</p>
        </div>

        <div className="flex gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-neutral-200 rounded-2xl pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-road-yellow transition-all"
            />
          </div>
          <button className="bg-white border border-neutral-200 p-3 rounded-2xl text-neutral-500 hover:text-road-black transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {filteredReports.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <PotholeCard key={report.id} report={report} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[40px] p-20 text-center border border-neutral-200 border-dashed space-y-4">
          <div className="w-20 h-20 bg-neutral-50 rounded-3xl flex items-center justify-center mx-auto">
            <List size={40} className="text-neutral-200" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold">No reports found</h3>
            <p className="text-neutral-400">
              {searchTerm ? "No reports match your search criteria." : "You haven't reported any potholes yet."}
            </p>
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
        {[
          { label: 'Total Reported', value: MOCK_REPORTS.length, color: 'text-road-black' },
          { label: 'Pending', value: MOCK_REPORTS.filter(r => r.status === 'Pending').length, color: 'text-neutral-500' },
          { label: 'Under Review', value: MOCK_REPORTS.filter(r => r.status === 'Under Review').length, color: 'text-amber-600' },
          { label: 'Fixed', value: MOCK_REPORTS.filter(r => r.status === 'Fixed').length, color: 'text-emerald-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-neutral-200 text-center space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">{stat.label}</p>
            <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyReports;
