import React, { useState, useEffect } from 'react';
import { 
  User, Package, Clock, CheckCircle2, Search, Filter, 
  ArrowRight, ExternalLink, MessageCircle, AlertCircle, 
  Edit3, FileText, Download, Sparkles, PlusCircle 
} from 'lucide-react';
import { fetchOrders } from '../services/api';
import { DashboardOrdersSkeleton } from './Skeleton';

const STATUS_CONFIG = {
  payment_pending: { label: 'Payment Pending', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40' },
  order_confirmed: { label: 'Order Confirmed', color: 'bg-blue-500/20 text-blue-400 border-blue-500/40' },
  brief_received: { label: 'Brief Received', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40' },
  in_progress: { label: 'Work In Progress', color: 'bg-[#B8F500]/20 text-[#B8F500] border-[#B8F500]/50' },
  review_clarification: { label: 'Clarification Needed', color: 'bg-orange-500/20 text-orange-400 border-orange-500/40' },
  delivered: { label: 'Delivered (Files Ready)', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' },
  completed: { label: 'Completed', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' }
};

export default function CreatorDashboard({ 
  creator, 
  refreshKey = 0,
  onOpenBookModal, 
  onSelectOrder, 
  onEditProfile, 
  showToast 
}) {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const loadCreatorOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrders({ 
        creatorEmail: creator?.email,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        search
      });
      setOrders(data);
    } catch (err) {
      console.warn('Error loading orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCreatorOrders();
  }, [creator, statusFilter, search, refreshKey]);

  const activeOrdersCount = orders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').length;
  const completedOrdersCount = orders.filter(o => o.status === 'completed' || o.status === 'delivered').length;
  const totalInvested = orders.reduce((sum, o) => sum + (o.pricing?.totalAmount || 0), 0);

  return (
    <div className="min-h-screen bg-[#140124] text-white pt-8 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Creator Profile Hero Banner */}
        <div className="relative rounded-3xl p-5 sm:p-8 bg-gradient-to-r from-[#260542] via-[#1D0233] to-[#260542] border-2 border-[#5E189B] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-start sm:items-center gap-4 min-w-0 w-full md:w-auto">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#B8F500] text-[#140124] font-display font-extrabold text-xl sm:text-2xl flex items-center justify-center shadow-lg shrink-0">
              {creator?.name ? creator.name.slice(0, 2).toUpperCase() : 'CR'}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-extrabold text-xl sm:text-3xl text-white break-words">
                  {creator?.name || 'Creator Workspace'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#5E189B] text-[#B8F500]">
                  {creator?.category || 'YouTuber'}
                </span>
                <span className="text-xs text-[#9E88BD]">• {creator?.city || 'India'}</span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-xs text-[#D4C3EC] break-words">
                <span className="font-mono text-[#B8F500]">{creator?.handle || '@creator'}</span>
                <span className="hidden sm:inline">•</span>
                <span className="break-all">{creator?.email}</span>
                {creator?.goals && (
                  <>
                    <span className="hidden sm:inline">•</span>
                    <span className="text-[#9E88BD] italic">"{creator.goals}"</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={onEditProfile}
              className="py-2.5 px-4 rounded-xl bg-[#140124] hover:bg-[#260542] border border-[#450F73] text-xs font-semibold text-[#D4C3EC] hover:text-white flex items-center gap-2 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>

            <button
              onClick={() => onOpenBookModal({ service: 'reel-editing' })}
              className="btn-primary py-2.5 px-5 text-xs font-bold shadow-lg flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Book New Service</span>
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Total Bookings</span>
            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-white mt-1 block">
              {orders.length}
            </span>
            <span className="text-[10px] text-[#B8F500]">All-time creator orders</span>
          </div>

          <div className="p-5 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Active In Production</span>
            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#B8F500] mt-1 block">
              {activeOrdersCount}
            </span>
            <span className="text-[10px] text-[#D4C3EC]">Currently tracked</span>
          </div>

          <div className="p-5 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Completed & Delivered</span>
            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-white mt-1 block">
              {completedOrdersCount}
            </span>
            <span className="text-[10px] text-[#B8F500]">Files delivered</span>
          </div>

          <div className="p-5 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Total Spent</span>
            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#B8F500] mt-1 block">
              ₹{totalInvested}
            </span>
            <span className="text-[10px] text-[#D4C3EC]">No membership fees</span>
          </div>
        </div>

        {/* Quick Service Booking Banner */}
        <div className="p-4 rounded-2xl bg-[#1D0233] border border-[#450F73] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#B8F500]" />
            <span className="text-xs text-[#D4C3EC]">
              Need a quick turn? Book <strong className="text-white">Reel Editing at ₹500</strong> or get your <strong className="text-white">SMM 30-Day Strategy at ₹999 lifetime</strong>.
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onOpenBookModal({ service: 'reel-editing', price: 500 })}
              className="py-1.5 px-3 rounded-lg bg-[#260542] hover:bg-[#340859] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold"
            >
              Book Reel (₹500)
            </button>
            <button
              onClick={() => onOpenBookModal({ service: 'social-media-manager', price: 999, isLifetime: true })}
              className="py-1.5 px-3 rounded-lg bg-[#B8F500] hover:bg-[#c9ff1a] text-[#140124] text-xs font-mono font-bold"
            >
              Get SMM (₹999)
            </button>
          </div>
        </div>

        {/* Orders List Section */}
        <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-extrabold text-xl text-white">Your Bookings & Delivery Track</h2>
              <p className="text-xs text-[#D4C3EC]">Click any order to see 7-stage progress, chat with editors, and download final masters.</p>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#9E88BD] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search order ID or service..."
                  className="bg-[#140124] border border-[#450F73] rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-[#9E88BD] outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#140124] border border-[#450F73] rounded-xl px-3 py-1.5 text-xs text-white outline-none font-mono"
              >
                <option value="all">All Statuses</option>
                <option value="order_confirmed">Order Confirmed</option>
                <option value="in_progress">In Progress</option>
                <option value="delivered">Delivered</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Orders Cards Grid */}
          {loading ? (
            <DashboardOrdersSkeleton rows={3} />
          ) : orders.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-[#450F73] rounded-2xl space-y-3">
              <Package className="w-10 h-10 text-[#450F73] mx-auto" />
              <h3 className="font-display font-bold text-white text-base">No Orders Found</h3>
              <p className="text-xs text-[#D4C3EC] max-w-sm mx-auto">
                You haven’t booked any services yet. Start with our ₹500 Reel Editing launch offer!
              </p>
              <button
                onClick={() => onOpenBookModal({ service: 'reel-editing' })}
                className="btn-primary py-2 px-5 text-xs font-bold"
              >
                Book First Reel (₹500)
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((order) => {
                const statusMeta = STATUS_CONFIG[order.status] || { label: order.status, color: 'bg-gray-500/20 text-gray-400' };

                return (
                  <div
                    key={order._id || order.orderId}
                    onClick={() => onSelectOrder(order)}
                    className="p-5 rounded-2xl bg-[#140124] border border-[#450F73] hover:border-[#B8F500] transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Row: Order ID + Status */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold text-[#B8F500]">
                          {order.orderId}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${statusMeta.color}`}>
                          {statusMeta.label}
                        </span>
                      </div>

                      {/* Title & Date */}
                      <h3 className="font-display font-bold text-lg text-white group-hover:text-[#B8F500] transition-colors mb-1">
                        {order.serviceTitle}
                      </h3>
                      <p className="text-xs text-[#9E88BD] line-clamp-1 mb-3">
                        {order.brief?.goal || 'Standard creator booking'}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#450F73]/50 flex items-center justify-between text-xs">
                      <div className="font-mono">
                        <span className="text-[#9E88BD] text-[10px] block">Amount Paid</span>
                        <span className="font-bold text-white">₹{order.pricing?.totalAmount}</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[#B8F500] font-mono text-xs font-semibold group-hover:translate-x-1 transition-transform">
                        <span>View & Track</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
