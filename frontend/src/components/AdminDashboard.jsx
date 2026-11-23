import React, { useState, useEffect } from 'react';
import { 
  Users, DollarSign, Clock, CheckCircle2, Search, Filter, 
  Trash2, MessageSquare, PhoneCall, RefreshCw, Database, 
  ExternalLink, ArrowLeft, Video, Scissors, UserCheck
} from 'lucide-react';
import { 
  fetchAdminBookings, 
  updateBookingStatusAPI, 
  deleteBookingAPI, 
  fetchBookingStatsAPI 
} from '../services/api';

export default function AdminDashboard({ onBackToPublic, showToast, dbStatus }) {
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    inProgress: 0,
    completed: 0,
    totalPipelineValue: 0
  });
  const [serviceFilter, setServiceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, statsRes] = await Promise.all([
        fetchAdminBookings({ service: serviceFilter, status: statusFilter, search }),
        fetchBookingStatsAPI()
      ]);

      if (bookingsRes && bookingsRes.data) {
        setBookings(bookingsRes.data);
      }
      if (statsRes && statsRes.data) {
        setStats(statsRes.data);
      }
    } catch (err) {
      console.error('Error loading CRM data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [serviceFilter, statusFilter, search]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await updateBookingStatusAPI(id, newStatus);
      if (res && res.success) {
        showToast(`Updated status to: ${newStatus}`);
        loadData();
      }
    } catch (err) {
      showToast('Error updating status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      const res = await deleteBookingAPI(id);
      if (res && res.success) {
        showToast('Lead deleted from database');
        loadData();
      }
    } catch (err) {
      showToast('Error deleting lead');
    }
  };

  return (
    <div className="min-h-screen bg-[#140124] text-white pt-8 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#450F73]">
          <div>
            <div className="flex items-center gap-3">
              <button 
                onClick={onBackToPublic}
                className="p-2 rounded-xl bg-[#260542] hover:bg-[#3A0A64] border border-[#5E189B] text-[#D4C3EC] hover:text-white transition-colors"
                title="Return to public site"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Creator CRM & Operations Hub
                </h1>
                <p className="text-xs font-mono text-[#D4C3EC]">
                  Real-time MongoDB Pipeline • Creator Leads • Inbound Requests
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* DB Status Badge */}
            <div className="px-3 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#B8F500]" />
              <span className={dbStatus?.connected ? 'text-[#B8F500]' : 'text-yellow-400'}>
                {dbStatus?.connected ? 'MongoDB Connected' : 'Offline In-Memory Mode'}
              </span>
            </div>

            <button
              onClick={loadData}
              disabled={loading}
              className="btn-secondary text-xs py-2 px-3.5 font-mono flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="pulaa-card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-[#9E88BD]">TOTAL INBOUND LEADS</span>
              <Users className="w-4 h-4 text-[#B8F500]" />
            </div>
            <div className="font-display font-extrabold text-3xl text-white">{stats.totalLeads}</div>
            <div className="text-[10px] font-mono text-[#B8F500] mt-1">Creators & Channels</div>
          </div>

          <div className="pulaa-card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-[#9E88BD]">NEW / UNCONTACTED</span>
              <Clock className="w-4 h-4 text-yellow-400" />
            </div>
            <div className="font-display font-extrabold text-3xl text-yellow-400">{stats.newLeads}</div>
            <div className="text-[10px] font-mono text-[#D4C3EC] mt-1">&lt; 12 min response target</div>
          </div>

          <div className="pulaa-card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-[#9E88BD]">ACTIVE PODS</span>
              <CheckCircle2 className="w-4 h-4 text-[#B8F500]" />
            </div>
            <div className="font-display font-extrabold text-3xl text-[#B8F500]">{stats.inProgress}</div>
            <div className="text-[10px] font-mono text-[#D4C3EC] mt-1">In editing / shoot prep</div>
          </div>

          <div className="pulaa-card p-5 border-[#5E189B]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-[#9E88BD]">PIPELINE SCOPE VALUE</span>
              <DollarSign className="w-4 h-4 text-[#B8F500]" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              ₹{(stats.totalPipelineValue || 215000).toLocaleString('en-IN')}
            </div>
            <div className="text-[10px] font-mono text-[#B8F500] mt-1">Monthly recurring potential</div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 rounded-2xl bg-[#1D0233] border border-[#450F73] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full md:w-auto flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#9E88BD] shrink-0" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by creator name, channel URL, or keywords..."
              className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#B8F500]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#9E88BD]">
              <Filter className="w-3.5 h-3.5" />
              <span>Service:</span>
            </div>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="bg-[#260542] border border-[#5E189B] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#B8F500]"
            >
              <option value="all">All Services</option>
              <option value="editing">Viral Video Editing</option>
              <option value="shoot">Production Shoot</option>
              <option value="smm">Dedicated SMM</option>
              <option value="free-sample">Free Sample Hook</option>
            </select>

            <div className="flex items-center gap-1.5 text-xs font-mono text-[#9E88BD]">
              <span>Status:</span>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#260542] border border-[#5E189B] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#B8F500]"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Leads Table */}
        <div className="pulaa-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#140124] border-b border-[#450F73] text-[#9E88BD] font-mono uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Creator / Handle</th>
                  <th className="py-3.5 px-4">Requirement</th>
                  <th className="py-3.5 px-4">Tier / Notes</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#450F73]/50">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-10 text-center text-[#9E88BD] font-mono">
                      No creator briefs found matching criteria. Submit a form on the main site to test!
                    </td>
                  </tr>
                ) : (
                  bookings.map((item) => (
                    <tr key={item._id} className="hover:bg-[#260542]/50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-bold text-white text-sm">{item.name}</div>
                        <div className="text-[11px] font-mono text-[#B8F500]">{item.handle}</div>
                        {item.phone && (
                          <div className="text-[10px] text-[#9E88BD] font-mono">{item.phone}</div>
                        )}
                      </td>

                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#140124] border border-[#5E189B] text-[#D4C3EC]">
                          {item.service === 'editing' && <Scissors className="w-3 h-3 text-[#B8F500]" />}
                          {item.service === 'shoot' && <Video className="w-3 h-3 text-[#B8F500]" />}
                          {item.service === 'smm' && <UserCheck className="w-3 h-3 text-[#B8F500]" />}
                          <span>{item.service}</span>
                        </span>
                        <div className="text-[10px] text-[#9E88BD] mt-1 font-mono">
                          Bracket: {item.followerBracket || 'mid'}
                        </div>
                      </td>

                      <td className="py-4 px-4 max-w-xs">
                        <p className="text-xs text-[#D4C3EC] line-clamp-2">{item.message || 'No additional notes'}</p>
                        <div className="text-[10px] text-[#9E88BD] font-mono mt-1">
                          {new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <select
                          value={item.status || 'new'}
                          onChange={(e) => handleStatusChange(item._id, e.target.value)}
                          className={`text-xs font-mono font-bold rounded-lg px-2.5 py-1 border focus:outline-none ${
                            item.status === 'new' 
                              ? 'bg-yellow-950/60 border-yellow-500/50 text-yellow-300' 
                              : item.status === 'contacted'
                              ? 'bg-blue-950/60 border-blue-500/50 text-blue-300'
                              : item.status === 'in_progress'
                              ? 'bg-purple-950/60 border-purple-500/50 text-purple-300'
                              : 'bg-green-950/60 border-green-500/50 text-green-300'
                          }`}
                        >
                          <option value="new">● New</option>
                          <option value="contacted">● Contacted</option>
                          <option value="in_progress">● In Progress</option>
                          <option value="completed">● Completed</option>
                        </select>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Direct WhatsApp link */}
                          <a
                            href={`https://wa.me/919876543210?text=${encodeURIComponent(
                              `Hi ${item.name}! Reaching out from PULAA∞ regarding your ${item.service} brief.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg bg-[#260542] hover:bg-[#3A0A64] border border-[#5E189B] text-[#B8F500]"
                            title="Chat with creator on WhatsApp"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </a>

                          <button
                            onClick={() => handleDelete(item._id)}
                            className="p-1.5 rounded-lg bg-[#260542] hover:bg-red-950/60 border border-[#450F73] text-red-400"
                            title="Delete lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
