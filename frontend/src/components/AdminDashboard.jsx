import React, { useState, useEffect } from 'react';
import { 
  Users, DollarSign, Clock, CheckCircle2, Search, Filter, 
  Trash2, MessageSquare, RefreshCw, Database, ExternalLink, 
  ArrowLeft, Edit2, ShieldAlert, Sparkles, Send, Download, 
  Layers, UserCheck, Check, AlertCircle, PlusCircle, X,
  Lock, Shield, History, UserPlus, Power
} from 'lucide-react';
import { AdminTableSkeleton } from './Skeleton';
import { 
  fetchOrders, 
  updateOrderStatusAPI, 
  assignOrderAPI, 
  deliverOrderAPI, 
  addOrderMessageAPI,
  fetchServices, 
  updateServiceAPI, 
  fetchCreatorsAPI,
  fetchAuditLogsAPI,
  fetchStaffAccountsAPI,
  createStaffAccountAPI,
  updateStaffAccountAPI,
  deleteStaffAccountAPI
} from '../services/api';

const ROLE_PERMISSIONS = {
  'Super Admin': {
    tabs: ['orders', 'chats', 'services', 'creators', 'financials', 'staff', 'audit'],
    canChangeStatus: true,
    canAssign: true,
    canMessage: true,
    canDeliver: true,
    canEditServices: true,
    canViewRevenue: true,
    canManageStaff: true,
    canViewAudit: true,
    summary: 'Full access: Orders, Creator Chats, Services & Pricing, Creators CRM, Financials, Staff Accounts & Audit Logs.'
  },
  'Operations Manager': {
    tabs: ['orders', 'chats', 'creators'],
    canChangeStatus: true,
    canAssign: true,
    canMessage: true,
    canDeliver: false,
    canEditServices: false,
    canViewRevenue: false,
    canManageStaff: false,
    canViewAudit: false,
    summary: 'Unlocked: Order lifecycle, Creator Chats, Specialist assignment, Creator messages & CRM. Locked: Pricing, Financials, Deliverables & Admin.'
  },
  'Service Provider': {
    tabs: ['orders', 'chats'],
    canChangeStatus: true,
    canAssign: false,
    canMessage: true,
    canDeliver: true,
    canEditServices: false,
    canViewRevenue: false,
    canManageStaff: false,
    canViewAudit: false,
    summary: 'Unlocked: Order status updates, Creator Chats & Deliverable uploads. Locked: Team assignment, CRM, Pricing & Financials.'
  }
};

const ORDER_STAGES = [
  'payment_pending',
  'order_confirmed',
  'brief_received',
  'in_progress',
  'review_clarification',
  'delivered',
  'completed'
];

export default function AdminDashboard({ onBackToPublic, showToast, dbStatus, adminRole: controlledRole, setAdminRole: setControlledRole, adminUser }) {
  const [localRole, setLocalRole] = useState('Super Admin'); // 'Super Admin', 'Operations Manager', 'Service Provider'
  const adminRole = controlledRole ?? localRole;
  const setAdminRole = setControlledRole ?? setLocalRole;
  const permissions = ROLE_PERMISSIONS[adminRole] || ROLE_PERMISSIONS['Service Provider'];
  const actor = {
    role: adminRole,
    name: adminUser?.name || adminRole,
    email: adminUser?.email || ''
  };
  const [adminTab, setAdminTab] = useState('orders'); // 'orders', 'services', 'creators', 'financials', 'staff', 'audit'

  // Orders State
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Services State (Dynamic Catalogue)
  const [services, setServices] = useState([]);
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceEditForm, setServiceEditForm] = useState({ price: 0, turnaround: '', badge: '', isActive: true });

  // Creators State
  const [creators, setCreators] = useState([]);

  // Staff Accounts & Audit Logs State (Super Admin)
  const [staffAccounts, setStaffAccounts] = useState([]);
  const [newStaffForm, setNewStaffForm] = useState({
    name: '',
    email: '',
    role: 'Operations Manager',
    city: 'Mumbai',
    specialty: ''
  });
  const [creatingStaff, setCreatingStaff] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);
  const [auditRoleFilter, setAuditRoleFilter] = useState('all');

  // Active Modals for Admin Actions
  const [deliverModal, setDeliverModal] = useState({ isOpen: false, orderId: null, deliverableUrl: '', deliveryNotes: '' });
  const [messageModal, setMessageModal] = useState({ isOpen: false, orderId: null, text: '' });
  const [assignModal, setAssignModal] = useState({ isOpen: false, orderId: null, name: 'Rohit K. (Senior Video Editor)', role: 'Senior Video Editor' });

  // Creator Chats Inbox State (Grouped by Creator Name)
  const [selectedChatCreatorKey, setSelectedChatCreatorKey] = useState(null);
  const [selectedChatOrderId, setSelectedChatOrderId] = useState(null);
  const [chatSearch, setChatSearch] = useState('');
  const [chatReplyText, setChatReplyText] = useState('');
  const [sendingChatReply, setSendingChatReply] = useState(false);

  useEffect(() => {
    if (!permissions.tabs.includes(adminTab)) {
      setAdminTab(permissions.tabs[0] || 'orders');
    }
  }, [adminRole]);

  const loadAllAdminData = async () => {
    setLoadingOrders(true);
    try {
      const requests = [
        fetchOrders({ status: statusFilter !== 'all' ? statusFilter : undefined, search }),
        fetchServices(),
        fetchCreatorsAPI(),
        fetchStaffAccountsAPI(actor)
      ];
      if (permissions.canViewAudit) {
        requests.push(fetchAuditLogsAPI({ role: auditRoleFilter }, actor));
      }

      const [ordersData, servicesData, creatorsData, staffRes, auditRes] = await Promise.all(requests);

      setOrders(ordersData);
      setServices(servicesData);
      setCreators(creatorsData);
      if (staffRes?.success) setStaffAccounts(staffRes.data || []);
      if (auditRes?.success) setAuditLogs(auditRes.data || []);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    loadAllAdminData();
  }, [statusFilter, search, adminRole, auditRoleFilter]);

  // Order Actions
  const handleStatusChange = async (orderId, newStatus) => {
    if (!permissions.canChangeStatus) {
      showToast(`Locked for ${adminRole}`);
      return;
    }
    try {
      const res = await updateOrderStatusAPI(orderId, newStatus, {}, actor);
      if (res && res.success) {
        showToast(`Order status updated to: ${newStatus.replace('_', ' ').toUpperCase()}`);
        loadAllAdminData();
      }
    } catch (err) {
      showToast('Error updating status');
    }
  };

  const handleDeliverSubmit = async (e) => {
    e.preventDefault();
    if (!permissions.canDeliver) {
      showToast(`Deliverables are locked for ${adminRole}`);
      return;
    }
    try {
      const res = await deliverOrderAPI(deliverModal.orderId, {
        deliverableUrl: deliverModal.deliverableUrl,
        deliveryNotes: deliverModal.deliveryNotes
      }, actor);
      if (res && res.success) {
        showToast('🎉 Deliverables published to creator!');
        setDeliverModal({ isOpen: false, orderId: null, deliverableUrl: '', deliveryNotes: '' });
        loadAllAdminData();
      }
    } catch (err) {
      showToast('Error delivering order');
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageModal.text.trim()) return;

    try {
      const res = await addOrderMessageAPI(messageModal.orderId, {
        text: messageModal.text,
        sender: 'admin',
        senderName: `${actor.name} (${adminRole})`
      }, actor);
      if (res && res.success) {
        showToast('Clarification sent to creator thread');
        setMessageModal({ isOpen: false, orderId: null, text: '' });
        loadAllAdminData();
      }
    } catch (err) {
      showToast('Error sending message');
    }
  };

  // Group all orders & messages by Creator Name / Email for the Creator Chats inbox
  const creatorThreads = React.useMemo(() => {
    const map = new Map();
    orders.forEach((order) => {
      const key = (order.creatorEmail || order.creatorName || order.orderId).toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          key,
          creatorName: order.creatorName || 'Creator',
          creatorEmail: order.creatorEmail || '',
          creatorHandle: order.creatorHandle || '',
          orders: [],
          totalMessages: 0,
          latestMessage: null,
          latestTime: new Date(order.updatedAt || order.createdAt || 0).getTime()
        });
      }
      const entry = map.get(key);
      entry.orders.push(order);
      const msgs = order.messages || [];
      entry.totalMessages += msgs.length;
      if (msgs.length > 0) {
        const lastMsg = msgs[msgs.length - 1];
        const msgTime = new Date(lastMsg.timestamp || order.updatedAt || 0).getTime();
        if (!entry.latestMessage || msgTime >= entry.latestTime) {
          entry.latestMessage = lastMsg;
          entry.latestTime = msgTime;
        }
      }
    });

    return Array.from(map.values())
      .filter((t) => {
        if (!chatSearch.trim()) return true;
        const q = chatSearch.toLowerCase();
        return (
          t.creatorName.toLowerCase().includes(q) ||
          t.creatorEmail.toLowerCase().includes(q) ||
          t.creatorHandle.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (b.totalMessages !== a.totalMessages && (a.totalMessages === 0 || b.totalMessages === 0)) {
          return b.totalMessages - a.totalMessages;
        }
        return b.latestTime - a.latestTime;
      });
  }, [orders, chatSearch]);

  const activeThread =
    creatorThreads.find((t) => t.key === selectedChatCreatorKey) || creatorThreads[0] || null;

  const activeChatOrder = activeThread
    ? activeThread.orders.find((o) => o.orderId === selectedChatOrderId) ||
      activeThread.orders.find((o) => o.serviceId === 'free-social-media-manager') ||
      activeThread.orders[0]
    : null;

  const handleSendCreatorChatReply = async (e) => {
    e.preventDefault();
    if (!chatReplyText.trim() || !activeChatOrder) return;
    setSendingChatReply(true);
    try {
      const res = await addOrderMessageAPI(
        activeChatOrder.orderId,
        {
          text: chatReplyText.trim(),
          sender: 'admin',
          senderName: `${actor.name} (${adminRole})`
        },
        actor
      );
      if (res && res.success) {
        setChatReplyText('');
        await loadAllAdminData();
      } else {
        showToast(res?.message || 'Could not send message');
      }
    } catch {
      showToast('Error sending message');
    } finally {
      setSendingChatReply(false);
    }
  };

  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    if (!permissions.canAssign) {
      showToast(`Specialist assignment is locked for ${adminRole}`);
      return;
    }
    try {
      const res = await assignOrderAPI(assignModal.orderId, {
        name: assignModal.name,
        role: assignModal.role
      }, actor);
      if (res && res.success) {
        showToast(`Assigned to ${assignModal.name}`);
        setAssignModal({ isOpen: false, orderId: null, name: 'Rohit K. (Senior Video Editor)', role: 'Senior Video Editor' });
        loadAllAdminData();
      }
    } catch (err) {
      showToast('Error assigning order');
    }
  };

  // Super Admin: Staff Account Actions
  const handleCreateStaff = async (e) => {
    e.preventDefault();
    if (!permissions.canManageStaff) return;
    setCreatingStaff(true);
    try {
      const res = await createStaffAccountAPI(newStaffForm, actor);
      if (res && res.success) {
        showToast(`✅ ${res.message}`);
        setNewStaffForm({ name: '', email: '', role: 'Operations Manager', city: 'Mumbai', specialty: '' });
        loadAllAdminData();
      } else {
        showToast(res?.message || 'Failed to create staff account');
      }
    } catch {
      showToast('Error creating staff account');
    } finally {
      setCreatingStaff(false);
    }
  };

  const handleToggleStaffActive = async (staff) => {
    if (!permissions.canManageStaff) return;
    const res = await updateStaffAccountAPI(staff._id, { isActive: !staff.isActive }, actor);
    if (res && res.success) {
      showToast(res.message);
      loadAllAdminData();
    } else {
      showToast(res?.message || 'Failed to update staff status');
    }
  };

  const handleChangeStaffRole = async (staff, newRole) => {
    if (!permissions.canManageStaff) return;
    const res = await updateStaffAccountAPI(staff._id, { role: newRole }, actor);
    if (res && res.success) {
      showToast(`Updated ${staff.name} to ${newRole}`);
      loadAllAdminData();
    } else {
      showToast(res?.message || 'Failed to update role');
    }
  };

  const handleDeleteStaff = async (staff) => {
    if (!permissions.canManageStaff) return;
    const res = await deleteStaffAccountAPI(staff._id, actor);
    if (res && res.success) {
      showToast(res.message);
      loadAllAdminData();
    } else {
      showToast(res?.message || 'Could not remove staff account');
    }
  };

  // Dynamic Service Price Management
  const handleStartEditService = (service) => {
    setEditingServiceId(service._id || service.serviceId);
    setServiceEditForm({
      price: service.price,
      turnaround: service.turnaround || '48 Hours',
      badge: service.badge || '',
      isActive: service.isActive !== false
    });
  };

  const handleSaveService = async (serviceId) => {
    if (!permissions.canEditServices) {
      showToast(`Service pricing is locked for ${adminRole}`);
      return;
    }
    try {
      const res = await updateServiceAPI(serviceId, serviceEditForm, actor);
      if (res && res.success) {
        showToast('Service price & scope updated in marketplace!');
        setEditingServiceId(null);
        loadAllAdminData();
      }
    } catch (err) {
      showToast('Error updating service');
    }
  };

  // Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.pricing?.totalAmount || 0), 0);
  const activeOrders = orders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').length;

  return (
    <div className="min-h-screen bg-[#140124] text-white pt-6 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#450F73] pb-4">
          <div className="flex items-start sm:items-center gap-3">
            <button
              onClick={onBackToPublic}
              className="p-2 rounded-xl bg-[#260542] hover:bg-[#340859] border border-[#5E189B] text-[#D4C3EC] hover:text-white transition-colors shrink-0"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  PULAAOO Operations Panel
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#B8F500] text-[#140124]">
                  {adminRole.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-[#9E88BD]">
                {permissions.summary}
              </p>
            </div>
          </div>

          {/* Role Switcher (Super Admin can preview any role; other roles are locked to their assigned role) */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {adminRole === 'Super Admin' ? (
              <div className="flex flex-wrap items-center gap-1 bg-[#260542] p-1 rounded-2xl border border-[#5E189B]">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase px-2 hidden sm:inline">Preview Role:</span>
                {['Super Admin', 'Operations Manager', 'Service Provider'].map((role) => (
                  <button
                    key={role}
                    onClick={() => setAdminRole(role)}
                    className={`text-[11px] sm:text-xs font-mono font-bold px-2.5 sm:px-3 py-1.5 rounded-xl transition-all ${
                      adminRole === role ? 'bg-[#B8F500] text-[#140124]' : 'text-[#D4C3EC] hover:text-white'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-[#260542] px-3 py-2 rounded-2xl border border-[#5E189B] text-xs font-mono text-[#D4C3EC]">
                <Lock className="w-3.5 h-3.5 text-[#B8F500]" />
                <span>Locked to: <strong className="text-white">{adminRole}</strong></span>
              </div>
            )}

            <button
              onClick={() => setAdminTab('chats')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 border transition-all ${
                adminTab === 'chats'
                  ? 'bg-[#B8F500] text-[#140124] border-[#B8F500] shadow-lg'
                  : 'bg-[#260542] text-[#B8F500] border-[#5E189B] hover:border-[#B8F500]'
              }`}
              title="Open Creator Chats"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Creator Chats ({creatorThreads.length})</span>
            </button>

            <button
              onClick={loadAllAdminData}
              className="p-2.5 rounded-xl bg-[#1D0233] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500]"
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Operational Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Total Orders</span>
            <span className="text-2xl font-mono font-extrabold text-white mt-1 block">{orders.length}</span>
            <span className="text-[10px] text-[#B8F500]">All bookings recorded</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Active In Production</span>
            <span className="text-2xl font-mono font-extrabold text-[#B8F500] mt-1 block">{activeOrders}</span>
            <span className="text-[10px] text-[#D4C3EC]">Pending fulfillment</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Total Revenue</span>
            {permissions.canViewRevenue ? (
              <>
                <span className="text-2xl font-mono font-extrabold text-[#B8F500] mt-1 block">₹{totalRevenue}</span>
                <span className="text-[10px] text-[#D4C3EC]">Gross order collections</span>
              </>
            ) : (
              <>
                <span className="text-lg font-mono font-bold text-[#9E88BD] mt-1 flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> Restricted
                </span>
                <span className="text-[10px] text-[#9E88BD]">Super Admin only</span>
              </>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#1D0233] border border-[#450F73]">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Registered Creators</span>
            <span className="text-2xl font-mono font-extrabold text-white mt-1 block">{creators.length}</span>
            <span className="text-[10px] text-[#B8F500]">Verified profiles</span>
          </div>
        </div>

        {/* Navigation Tabs (Role-Based Unlocking) */}
        <div className="flex items-center gap-2 border-b border-[#450F73] pb-3 overflow-x-auto no-scrollbar">
          {[
            { id: 'orders', label: `Orders & Fulfillment (${orders.length})` },
            { id: 'chats', label: `Creator Chats (${creatorThreads.length})` },
            { id: 'services', label: `Service & Price Manager (${services.length})` },
            { id: 'creators', label: `Creators CRM (${creators.length})` },
            { id: 'financials', label: 'Financials & Coupons' },
            { id: 'staff', label: `Team & Roles (${staffAccounts.length})` },
            { id: 'audit', label: `Audit Logs (${auditLogs.length})` }
          ].map((tab) => {
            const isUnlocked = permissions.tabs.includes(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (!isUnlocked) {
                    showToast(`🔒 "${tab.label}" is locked for ${adminRole}`);
                    return;
                  }
                  setAdminTab(tab.id);
                }}
                title={isUnlocked ? tab.label : `Locked for ${adminRole}`}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  !isUnlocked
                    ? 'bg-[#1D0233] text-[#9E88BD]/60 border border-[#450F73]/50 cursor-not-allowed'
                    : adminTab === tab.id
                    ? 'bg-[#B8F500] text-[#140124]'
                    : 'bg-[#260542] text-[#D4C3EC] hover:bg-[#340859]'
                }`}
              >
                {!isUnlocked && <Lock className="w-3 h-3" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS & FULFILLMENT */}
        {adminTab === 'orders' && (
          <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-lg text-white">Active Creator Orders</h2>
                <p className="text-xs text-[#9E88BD]">Update lifecycle statuses, assign specialists, and upload deliverables.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search order ID / creator..."
                  className="bg-[#140124] border border-[#450F73] rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#140124] border border-[#450F73] rounded-xl px-3 py-1.5 text-xs text-white outline-none font-mono"
                >
                  <option value="all">All Stages</option>
                  {ORDER_STAGES.map(s => (
                    <option key={s} value={s}>{s.replace('_', ' ').toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto">
              {loadingOrders ? (
                <AdminTableSkeleton rows={4} />
              ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#450F73] text-[#9E88BD] font-mono uppercase text-[10px]">
                    <th className="py-3 px-3">Order ID</th>
                    <th className="py-3 px-3">Creator</th>
                    <th className="py-3 px-3">Service</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Lifecycle Status</th>
                    <th className="py-3 px-3">Assignee</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#450F73]/40">
                  {orders.map((order) => (
                    <tr key={order._id || order.orderId} className="hover:bg-[#260542]/40 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-[#B8F500]">
                        {order.orderId}
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-white">{order.creatorName}</div>
                        <div className="text-[#9E88BD] text-[10px]">{order.creatorHandle}</div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="text-white font-medium">{order.serviceTitle}</div>
                        {order.brief?.footageUrl && (
                          <a href={order.brief.footageUrl} target="_blank" rel="noreferrer" className="text-[#B8F500] text-[10px] hover:underline flex items-center gap-1">
                            <span>Footage Drive Link</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-white">
                        ₹{order.pricing?.totalAmount}
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.orderId || order._id, e.target.value)}
                          className="bg-[#140124] border border-[#5E189B] text-xs text-[#B8F500] font-mono rounded-lg px-2 py-1 outline-none font-bold"
                        >
                          {ORDER_STAGES.map((st) => (
                            <option key={st} value={st}>{st.replace('_', ' ').toUpperCase()}</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3">
                        {permissions.canAssign ? (
                          <button
                            onClick={() => setAssignModal({ isOpen: true, orderId: order.orderId || order._id, name: order.assignedTo?.name || 'Rohit K. (Senior Video Editor)', role: order.assignedTo?.role || 'Lead Editor' })}
                            className="text-[11px] text-[#D4C3EC] hover:text-[#B8F500] underline"
                          >
                            {order.assignedTo?.name || 'Assign Team'}
                          </button>
                        ) : (
                          <span className="text-[11px] text-[#9E88BD] flex items-center gap-1" title={`Assignment locked for ${adminRole}`}>
                            <Lock className="w-3 h-3" />
                            <span>{order.assignedTo?.name || 'Unassigned'}</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setMessageModal({ isOpen: true, orderId: order.orderId || order._id, text: '' })}
                            className="p-1.5 rounded-lg bg-[#260542] hover:bg-[#340859] text-[#D4C3EC] hover:text-white"
                            title="Send Clarification / Message"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>

                          {permissions.canDeliver ? (
                            <button
                              onClick={() => setDeliverModal({ isOpen: true, orderId: order.orderId || order._id, deliverableUrl: order.delivery?.deliverableUrl || '', deliveryNotes: order.delivery?.deliveryNotes || '' })}
                              className="py-1 px-2.5 rounded-lg bg-[#B8F500] hover:bg-[#c9ff1a] text-[#140124] font-bold text-[11px] flex items-center gap-1"
                              title="Deliver Files"
                            >
                              <span>Deliver</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => showToast(`🔒 Deliverable upload is unlocked for Service Provider / Super Admin`)}
                              className="py-1 px-2.5 rounded-lg bg-[#260542] text-[#9E88BD] font-bold text-[11px] flex items-center gap-1 cursor-not-allowed opacity-70"
                              title={`Locked for ${adminRole}`}
                            >
                              <Lock className="w-3 h-3" />
                              <span>Deliver</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CREATOR CHATS INBOX (GROUPED BY CREATOR NAME) */}
        {adminTab === 'chats' && (
          <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
            {/* Left Sidebar: Creators List */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#450F73] bg-[#140124]/60 flex flex-col">
              <div className="p-4 border-b border-[#450F73] space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-sm text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#B8F500]" />
                    <span>Creator Chats</span>
                  </h2>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#260542] text-[#B8F500] border border-[#5E189B]">
                    {creatorThreads.length} Creators
                  </span>
                </div>
                <input
                  type="text"
                  value={chatSearch}
                  onChange={(e) => setChatSearch(e.target.value)}
                  placeholder="Search creator name..."
                  className="w-full bg-[#1D0233] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3 py-2 text-xs text-white placeholder-[#9E88BD] outline-none"
                />
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-[#450F73]/40 max-h-[300px] lg:max-h-[480px]">
                {creatorThreads.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#9E88BD]">
                    No creator chats yet.
                  </div>
                ) : (
                  creatorThreads.map((thread) => {
                    const isSelected = activeThread?.key === thread.key;
                    const primaryOrder =
                      thread.orders.find((o) => o.serviceId === 'free-social-media-manager') ||
                      thread.orders[0];
                    return (
                      <button
                        key={thread.key}
                        type="button"
                        onClick={() => {
                          setSelectedChatCreatorKey(thread.key);
                          setSelectedChatOrderId(primaryOrder?.orderId || null);
                        }}
                        className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#260542] border-l-4 border-[#B8F500]'
                            : 'hover:bg-[#260542]/50'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-white truncate">
                              {thread.creatorName}
                            </span>
                            {thread.creatorHandle && (
                              <span className="text-[10px] font-mono text-[#9E88BD] truncate">
                                {thread.creatorHandle}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] font-mono text-[#B8F500] mt-0.5 truncate">
                            {primaryOrder?.serviceTitle || 'Creator Order'}
                          </div>
                          <p className="text-xs text-[#D4C3EC] mt-1 truncate">
                            {thread.latestMessage?.text || 'No messages yet — click to start chat'}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#B8F500]/15 text-[#B8F500] border border-[#B8F500]/40">
                            {thread.totalMessages}
                          </span>
                          <span className="text-[9px] font-mono text-[#9E88BD]">
                            {thread.orders.length} {thread.orders.length === 1 ? 'order' : 'orders'}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Pane: Active Creator Chat Thread */}
            <div className="lg:col-span-8 flex flex-col">
              {activeThread && activeChatOrder ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 sm:p-5 border-b border-[#450F73] bg-[#260542]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-extrabold text-lg text-white">
                          {activeThread.creatorName}
                        </h3>
                        {activeThread.creatorHandle && (
                          <span className="text-xs font-mono text-[#B8F500]">
                            {activeThread.creatorHandle}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-mono text-[#9E88BD]">
                        {activeThread.creatorEmail} • Active Thread: #{activeChatOrder.orderId}
                      </p>
                    </div>

                    {/* Order Switcher if creator has multiple orders */}
                    {activeThread.orders.length > 1 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeThread.orders.map((ord) => (
                          <button
                            key={ord.orderId}
                            type="button"
                            onClick={() => setSelectedChatOrderId(ord.orderId)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-all ${
                              activeChatOrder.orderId === ord.orderId
                                ? 'bg-[#B8F500] text-[#140124] border-[#B8F500]'
                                : 'bg-[#140124] text-[#D4C3EC] border-[#450F73] hover:border-[#B8F500]'
                            }`}
                          >
                            #{ord.orderId} ({ord.messages?.length || 0})
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Messages Feed */}
                  <div className="flex-1 p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[360px] bg-[#140124]/40">
                    {(activeChatOrder.messages || []).length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-12 text-xs text-[#9E88BD]">
                        <MessageSquare className="w-8 h-8 text-[#5E189B] mb-2" />
                        <p>No messages with {activeThread.creatorName} on #{activeChatOrder.orderId} yet.</p>
                        <p className="text-[11px] mt-1">Send a message below to connect directly.</p>
                      </div>
                    ) : (
                      (activeChatOrder.messages || []).map((msg, idx) => {
                        const isCreator = msg.sender === 'creator';
                        return (
                          <div
                            key={idx}
                            className={`flex flex-col ${isCreator ? 'items-start' : 'items-end'}`}
                          >
                            <div
                              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                                isCreator
                                  ? 'bg-[#260542] border border-[#5E189B] text-white'
                                  : 'bg-[#B8F500]/15 border border-[#B8F500]/50 text-white'
                              }`}
                            >
                              <div className="text-[10px] font-mono font-bold mb-1 text-[#B8F500]">
                                {msg.senderName || (isCreator ? activeThread.creatorName : adminRole)}
                              </div>
                              <p>{msg.text}</p>
                            </div>
                            {msg.timestamp && (
                              <span className="text-[9px] font-mono text-[#9E88BD] mt-1 px-1">
                                {new Date(msg.timestamp).toLocaleString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Reply Box */}
                  <form
                    onSubmit={handleSendCreatorChatReply}
                    className="p-4 border-t border-[#450F73] bg-[#1D0233] flex items-center gap-2.5"
                  >
                    <input
                      type="text"
                      value={chatReplyText}
                      onChange={(e) => setChatReplyText(e.target.value)}
                      placeholder={`Reply to ${activeThread.creatorName}...`}
                      className="flex-1 bg-[#140124] border border-[#5E189B] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-xs text-white placeholder-[#9E88BD] outline-none"
                    />
                    <button
                      type="submit"
                      disabled={sendingChatReply || !chatReplyText.trim()}
                      className="btn-primary px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{sendingChatReply ? 'Sending...' : 'Send'}</span>
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-10 text-center text-xs text-[#9E88BD]">
                  <MessageSquare className="w-10 h-10 text-[#5E189B] mb-2" />
                  <p>Select a creator from the left to view and reply to their chat.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SERVICE & PRICE MANAGER (Dynamic Catalogue) */}
        {adminTab === 'services' && (
          <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-lg text-white">Dynamic Service & Price Catalogue</h2>
                <p className="text-xs text-[#9E88BD]">Edit prices, turnaround times, and badges without touching code.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => {
                const isEditing = editingServiceId === (s._id || s.serviceId);

                return (
                  <div key={s._id || s.serviceId} className="p-5 rounded-2xl bg-[#140124] border border-[#450F73] space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-[#9E88BD] uppercase">{s.serviceId}</span>
                        <h3 className="font-display font-bold text-base text-white">{s.title}</h3>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${s.isActive !== false ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {s.isActive !== false ? 'Active' : 'Disabled'}
                      </span>
                    </div>

                    {isEditing ? (
                      <div className="space-y-3 pt-2">
                        <div>
                          <label className="text-[10px] font-mono text-[#9E88BD] block">Price (INR)</label>
                          <input
                            type="number"
                            value={serviceEditForm.price}
                            onChange={(e) => setServiceEditForm({ ...serviceEditForm, price: e.target.value })}
                            className="w-full bg-[#260542] border border-[#5E189B] rounded-lg px-3 py-1.5 text-xs text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-[#9E88BD] block">Turnaround</label>
                          <input
                            type="text"
                            value={serviceEditForm.turnaround}
                            onChange={(e) => setServiceEditForm({ ...serviceEditForm, turnaround: e.target.value })}
                            className="w-full bg-[#260542] border border-[#5E189B] rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-[#9E88BD] block">Card Badge</label>
                          <input
                            type="text"
                            value={serviceEditForm.badge}
                            onChange={(e) => setServiceEditForm({ ...serviceEditForm, badge: e.target.value })}
                            className="w-full bg-[#260542] border border-[#5E189B] rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="text-xs text-[#D4C3EC] flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={serviceEditForm.isActive}
                              onChange={(e) => setServiceEditForm({ ...serviceEditForm, isActive: e.target.checked })}
                              className="accent-[#B8F500]"
                            />
                            <span>Active in marketplace</span>
                          </label>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => handleSaveService(s.serviceId || s._id)}
                            className="btn-primary py-1.5 px-4 text-xs font-bold"
                          >
                            Save Changes
                          </button>
                          <button
                            onClick={() => setEditingServiceId(null)}
                            className="py-1.5 px-3 rounded-lg bg-[#260542] text-xs text-[#D4C3EC]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-end justify-between pt-2">
                        <div>
                          <div className="text-2xl font-mono font-extrabold text-[#B8F500]">₹{s.price}</div>
                          <div className="text-[10px] text-[#9E88BD]">Turnaround: {s.turnaround}</div>
                        </div>

                        <button
                          onClick={() => handleStartEditService(s)}
                          className="py-1.5 px-3 rounded-xl bg-[#260542] hover:bg-[#340859] border border-[#5E189B] text-xs text-[#D4C3EC] hover:text-white flex items-center gap-1.5"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>Edit Price / Scope</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: CREATORS CRM */}
        {adminTab === 'creators' && (
          <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-white">Registered Creators CRM</h2>
            <div className="overflow-x-auto">
              {loadingOrders ? (
                <AdminTableSkeleton rows={4} />
              ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#450F73] text-[#9E88BD] font-mono uppercase text-[10px]">
                    <th className="py-3 px-3">Creator Name</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">City</th>
                    <th className="py-3 px-3">Contact</th>
                    <th className="py-3 px-3">Social Handle</th>
                    <th className="py-3 px-3">Goal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#450F73]/40">
                  {creators.map((c, idx) => (
                    <tr key={idx} className="hover:bg-[#260542]/40">
                      <td className="py-3 px-3 font-bold text-white">{c.name}</td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded bg-[#260542] border border-[#5E189B] text-[#B8F500] font-mono text-[10px]">
                          {c.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#D4C3EC]">{c.city}</td>
                      <td className="py-3 px-3 text-[#9E88BD]">{c.email}</td>
                      <td className="py-3 px-3 font-mono text-[#B8F500]">{c.handle}</td>
                      <td className="py-3 px-3 text-xs text-[#D4C3EC] max-w-xs truncate">{c.goals}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: FINANCIALS & COUPONS */}
        {adminTab === 'financials' && permissions.canViewRevenue && (
          <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-6">
            <h2 className="font-display font-bold text-lg text-white">Marketplace Financials & Coupons</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#140124] border border-[#450F73]">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Total Net Revenue</span>
                <span className="text-3xl font-mono font-extrabold text-[#B8F500]">₹{totalRevenue}</span>
              </div>
              <div className="p-5 rounded-2xl bg-[#140124] border border-[#450F73]">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Active Promos</span>
                <span className="text-sm font-mono text-white font-bold block mt-1">PULAAOO50 (₹50 off)</span>
                <span className="text-sm font-mono text-white font-bold block">ZERO100 (₹100 off)</span>
              </div>
              <div className="p-5 rounded-2xl bg-[#140124] border border-[#450F73]">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Payment Gateways</span>
                <span className="text-xs text-white block mt-1">UPI (GPay / PhonePe / Paytm)</span>
                <span className="text-xs text-white block">Credit & Debit Cards</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: TEAM & ROLES (SUPER ADMIN ONLY) */}
        {adminTab === 'staff' && permissions.canManageStaff && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Create Staff Account Form */}
            <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#B8F500]" />
                <div>
                  <h2 className="font-display font-bold text-lg text-white">Create Staff Account</h2>
                  <p className="text-[11px] text-[#9E88BD]">Provision accounts for Operations Managers, Service Providers, or Super Admins.</p>
                </div>
              </div>

              <form onSubmit={handleCreateStaff} className="space-y-3">
                <div>
                  <label className="text-[10px] font-mono text-[#D4C3EC] uppercase block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newStaffForm.name}
                    onChange={(e) => setNewStaffForm({ ...newStaffForm, name: e.target.value })}
                    placeholder="e.g. Priya Nair"
                    className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#D4C3EC] uppercase block mb-1">Staff Email *</label>
                  <input
                    type="email"
                    required
                    value={newStaffForm.email}
                    onChange={(e) => setNewStaffForm({ ...newStaffForm, email: e.target.value })}
                    placeholder="priya@pulaaoo.in"
                    className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#D4C3EC] uppercase block mb-1">Assign Role *</label>
                  <select
                    value={newStaffForm.role}
                    onChange={(e) => setNewStaffForm({ ...newStaffForm, role: e.target.value })}
                    className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-xs text-white font-mono outline-none"
                  >
                    <option value="Operations Manager">Operations Manager</option>
                    <option value="Service Provider">Service Provider</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-mono text-[#D4C3EC] uppercase block mb-1">City</label>
                    <input
                      type="text"
                      value={newStaffForm.city}
                      onChange={(e) => setNewStaffForm({ ...newStaffForm, city: e.target.value })}
                      placeholder="Mumbai"
                      className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-[#D4C3EC] uppercase block mb-1">Specialty</label>
                    <input
                      type="text"
                      value={newStaffForm.specialty}
                      onChange={(e) => setNewStaffForm({ ...newStaffForm, specialty: e.target.value })}
                      placeholder="Reel Editor"
                      className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creatingStaff}
                  className="w-full btn-primary py-2.5 text-xs font-bold flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{creatingStaff ? 'Creating Account...' : 'Create Role Account'}</span>
                </button>
              </form>
            </div>

            {/* Existing Staff Accounts Table */}
            <div className="lg:col-span-2 bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-lg text-white">Active Staff & Role Directory</h2>
                  <p className="text-xs text-[#9E88BD]">Staff members can sign in via /ops-portal using their assigned email & 6-digit OTP.</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#450F73] text-[#9E88BD] font-mono uppercase text-[10px]">
                      <th className="py-3 px-3">Staff Member</th>
                      <th className="py-3 px-3">Role</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Created By</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#450F73]/40">
                    {staffAccounts.map((st) => (
                      <tr key={st._id} className="hover:bg-[#260542]/40">
                        <td className="py-3 px-3">
                          <div className="font-bold text-white">{st.name}</div>
                          <div className="text-[10px] font-mono text-[#9E88BD]">{st.email}</div>
                          {st.specialty && <div className="text-[10px] text-[#D4C3EC]">{st.specialty} • {st.city}</div>}
                        </td>
                        <td className="py-3 px-3">
                          <select
                            value={st.role}
                            disabled={st._id === 'staff-super-1'}
                            onChange={(e) => handleChangeStaffRole(st, e.target.value)}
                            className="bg-[#140124] border border-[#5E189B] rounded-lg px-2 py-1 text-[11px] font-mono text-[#B8F500] outline-none disabled:opacity-60"
                          >
                            <option value="Super Admin">Super Admin</option>
                            <option value="Operations Manager">Operations Manager</option>
                            <option value="Service Provider">Service Provider</option>
                          </select>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            st.isActive !== false ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {st.isActive !== false ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[11px] text-[#9E88BD]">{st.createdBy || 'System'}</td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {st._id !== 'staff-super-1' && (
                              <>
                                <button
                                  onClick={() => handleToggleStaffActive(st)}
                                  className="p-1.5 rounded-lg bg-[#260542] hover:bg-[#340859] text-[#D4C3EC] hover:text-[#B8F500]"
                                  title={st.isActive !== false ? 'Disable Account' : 'Enable Account'}
                                >
                                  <Power className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteStaff(st)}
                                  className="p-1.5 rounded-lg bg-[#260542] hover:bg-red-500/20 text-[#D4C3EC] hover:text-red-400"
                                  title="Delete Staff Account"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: AUDIT LOGS (SUPER ADMIN ONLY) */}
        {adminTab === 'audit' && permissions.canViewAudit && (
          <div className="bg-[#1D0233] border border-[#450F73] rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <History className="w-5 h-5 text-[#B8F500]" />
                <div>
                  <h2 className="font-display font-bold text-lg text-white">Role Activity & Change Audit Log</h2>
                  <p className="text-xs text-[#9E88BD]">Every status update, assignment, delivery, price edit, and staff change tracked by role.</p>
                </div>
              </div>

              <select
                value={auditRoleFilter}
                onChange={(e) => setAuditRoleFilter(e.target.value)}
                className="bg-[#140124] border border-[#450F73] rounded-xl px-3 py-1.5 text-xs text-white font-mono outline-none"
              >
                <option value="all">All Roles</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Operations Manager">Operations Manager</option>
                <option value="Service Provider">Service Provider</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#450F73] text-[#9E88BD] font-mono uppercase text-[10px]">
                    <th className="py-3 px-3">Time</th>
                    <th className="py-3 px-3">Changed By (Role)</th>
                    <th className="py-3 px-3">Action</th>
                    <th className="py-3 px-3">Target</th>
                    <th className="py-3 px-3">Change Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#450F73]/40">
                  {auditLogs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-[#9E88BD] font-mono">
                        No changes recorded for this filter yet.
                      </td>
                    </tr>
                  ) : (
                    auditLogs.map((log) => (
                      <tr key={log._id} className="hover:bg-[#260542]/40">
                        <td className="py-3 px-3 font-mono text-[10px] text-[#9E88BD] whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-bold mb-0.5 ${
                            log.actorRole === 'Super Admin'
                              ? 'bg-purple-400/20 text-purple-300 border border-purple-400/40'
                              : log.actorRole === 'Operations Manager'
                              ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40'
                              : 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                          }`}>
                            {log.actorRole}
                          </span>
                          <div className="text-[11px] font-bold text-white">{log.actorName}</div>
                          {log.actorEmail && <div className="text-[10px] text-[#9E88BD]">{log.actorEmail}</div>}
                        </td>
                        <td className="py-3 px-3 font-mono text-[10px] text-[#B8F500]">{log.action}</td>
                        <td className="py-3 px-3 font-mono text-[11px] text-white">{log.entityId}</td>
                        <td className="py-3 px-3 text-xs text-[#D4C3EC]">{log.summary}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MODAL: DELIVER FILES */}
        {deliverModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-lg bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 text-white space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-lg">Upload Final Deliverable URL</h3>
                <button onClick={() => setDeliverModal({ isOpen: false, orderId: null, deliverableUrl: '', deliveryNotes: '' })}>
                  <X className="w-5 h-5 text-[#9E88BD]" />
                </button>
              </div>

              <form onSubmit={handleDeliverSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-[#D4C3EC] block mb-1">Deliverable URL (Google Drive / WeTransfer / Vimeo) *</label>
                  <input
                    type="url"
                    required
                    value={deliverModal.deliverableUrl}
                    onChange={(e) => setDeliverModal({ ...deliverModal, deliverableUrl: e.target.value })}
                    placeholder="https://drive.google.com/file/d/final-render.mp4"
                    className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-3.5 py-2 text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#D4C3EC] block mb-1">Notes for the Creator</label>
                  <textarea
                    rows={3}
                    value={deliverModal.deliveryNotes}
                    onChange={(e) => setDeliverModal({ ...deliverModal, deliveryNotes: e.target.value })}
                    placeholder="Here is your 4K edited reel with sound design and kinetic captions. Includes 2 free revisions."
                    className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-3.5 py-2 text-xs text-white outline-none resize-none"
                  />
                </div>

                <button type="submit" className="w-full btn-primary py-2.5 font-bold text-xs">
                  Publish Deliverable & Notify Creator
                </button>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: SEND CLARIFICATION MESSAGE */}
        {messageModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-lg bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 text-white space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-lg">Send Message to Creator</h3>
                <button onClick={() => setMessageModal({ isOpen: false, orderId: null, text: '' })}>
                  <X className="w-5 h-5 text-[#9E88BD]" />
                </button>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-[#D4C3EC] block mb-1">Message / Request Missing Information</label>
                  <textarea
                    rows={4}
                    required
                    value={messageModal.text}
                    onChange={(e) => setMessageModal({ ...messageModal, text: e.target.value })}
                    placeholder="e.g. Hi! Could you please ensure your Google Drive folder link has public view permissions?"
                    className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-3.5 py-2 text-xs text-white outline-none resize-none"
                  />
                </div>

                <button type="submit" className="w-full btn-primary py-2.5 font-bold text-xs flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>Send Message to Order Thread</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: ASSIGN SPECIALIST */}
        {assignModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-md bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 text-white space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-lg">Assign Team Specialist</h3>
                <button onClick={() => setAssignModal({ isOpen: false, orderId: null, name: 'Rohit K. (Senior Video Editor)', role: 'Senior Video Editor' })}>
                  <X className="w-5 h-5 text-[#9E88BD]" />
                </button>
              </div>

              <form onSubmit={handleAssignSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-[#D4C3EC] block mb-1">Specialist Name</label>
                  <select
                    value={assignModal.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      let role = 'Senior Video Editor';
                      if (name.includes('Sneha')) role = 'Growth Strategist';
                      if (name.includes('Devansh')) role = 'Podcast Producer';
                      setAssignModal({ ...assignModal, name, role });
                    }}
                    className="w-full bg-[#140124] border border-[#450F73] rounded-xl px-3.5 py-2 text-xs text-white outline-none"
                  >
                    <option value="Rohit K. (Senior Video Editor)">Rohit K. (Senior Video Editor)</option>
                    <option value="Sneha Mehta (Growth Lead)">Sneha Mehta (Growth Lead)</option>
                    <option value="Devansh Rao (Podcast Producer)">Devansh Rao (Podcast Producer)</option>
                    <option value="External Cinema Crew (Mumbai)">External Cinema Crew (Mumbai)</option>
                    {staffAccounts
                      .filter((s) => s.isActive !== false && !['Rohit K.', 'Sneha Mehta'].includes(s.name))
                      .map((s) => (
                        <option key={s._id} value={`${s.name} (${s.specialty || s.role})`}>
                          {s.name} ({s.specialty || s.role})
                        </option>
                      ))}
                  </select>
                </div>

                <button type="submit" className="w-full btn-primary py-2.5 font-bold text-xs">
                  Save Assignment
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
