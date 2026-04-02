import React from 'react';
import { PotholeReport } from '../types';
import { MapPin, Calendar, Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface PotholeCardProps {
  report: PotholeReport;
}

const PotholeCard: React.FC<PotholeCardProps> = ({ report }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Fixed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Under Review': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Fixed': return <CheckCircle2 size={14} />;
      case 'Under Review': return <Loader2 size={14} className="animate-spin" />;
      default: return <Clock size={14} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-amber-600';
      default: return 'text-blue-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="relative h-48">
        <img
          src={report.image}
          alt="Pothole"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3">
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(report.status)} shadow-sm backdrop-blur-sm bg-opacity-90`}>
            {getStatusIcon(report.status)}
            {report.status}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${getSeverityColor(report.severity)}`}>
            <AlertCircle size={14} />
            <span>{report.severity} Severity</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-neutral-400">
            <Calendar size={12} />
            <span>{new Date(report.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <p className="text-neutral-700 text-sm line-clamp-2 min-h-[2.5rem]">
          {report.description}
        </p>

        <div className="pt-3 border-t border-neutral-100 flex items-center gap-2 text-neutral-500 text-xs">
          <MapPin size={14} className="text-road-yellow shrink-0" />
          <span className="truncate">{report.location.address || `${report.location.lat.toFixed(4)}, ${report.location.lng.toFixed(4)}`}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PotholeCard;
