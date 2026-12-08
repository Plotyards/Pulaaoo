import React, { useState, useEffect, useRef } from 'react';
import { 
  X, CheckCircle, Clock, Send, Download, 
  Star, MessageSquare, ExternalLink, AlertCircle, FileText, Printer 
} from 'lucide-react';
import { addOrderMessageAPI, addOrderReviewAPI } from '../services/api';

const ORDER_STAGES = [
  { id: 'payment_pending', label: 'Payment Pending' },
  { id: 'order_confirmed', label: 'Order Confirmed' },
  { id: 'brief_received', label: 'Brief Received' },
  { id: 'in_progress', label: 'Work In Progress' },
  { id: 'review_clarification', label: 'Review / Clarification' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'completed', label: 'Completed' }
];

export default function OrderDetailModal({ 
  order, 
  isOpen, 
  onClose, 
  onUpdateOrder, 
  showToast, 
  onViewInvoice 
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'chat', 'deliverable'
  const [chatMessage, setChatMessage] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (activeTab === 'chat' && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeTab, order?.messages?.length]);

  if (!isOpen || !order) return null;

  const currentStageIndex = ORDER_STAGES.findIndex(s => s.id === order.status);
  const effectiveIndex = currentStageIndex === -1 ? 1 : currentStageIndex;

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    setSendingMsg(true);
    try {
      const res = await addOrderMessageAPI(order.orderId || order._id, {
        text: chatMessage,
        sender: 'creator',
        senderName: order.creatorName || 'Creator'
      });

      if (res && res.success) {
        setChatMessage('');
        onUpdateOrder(res.data);
        showToast('Message sent to production lead');
      } else {
        showToast(res?.message || 'Failed to send message');
      }
    } catch (err) {
      showToast('Error sending message');
    } finally {
      setSendingMsg(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await addOrderReviewAPI(order.orderId || order._id, {
        rating,
        comment: reviewComment
      });

      if (res && res.success) {
        onUpdateOrder(res.data);
        showToast('⭐ Thank you for your review!');
      }
    } catch (err) {
      showToast('Error submitting review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 sm:p-8 relative shadow-2xl my-8 text-white animate-fadeIn"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-12 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#260542] text-[#B8F500] border border-[#5E189B] font-bold">
              {order.orderId}
            </span>
            <span className="text-xs text-[#9E88BD]">
              Booked on {new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            {order.serviceTitle}
          </h2>
          <p className="text-xs text-[#D4C3EC]">
            Creator: <span className="text-white font-medium">{order.creatorName}</span> ({order.creatorHandle || order.creatorEmail})
          </p>
        </div>

        {/* 7-Stage Order Lifecycle Timeline */}
        <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] mb-6 overflow-x-auto">
          <span className="text-[10px] font-mono uppercase text-[#9E88BD] block font-semibold mb-3">
            Order Status Lifecycle
          </span>

          <div className="flex items-center justify-between min-w-[550px] relative">
            {ORDER_STAGES.map((stage, idx) => {
              const isPast = idx < effectiveIndex;
              const isCurrent = idx === effectiveIndex;

              return (
                <div key={stage.id} className="flex-1 flex flex-col items-center relative z-10">
                  {/* Indicator Dot */}
                  <div 
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold mb-2 transition-all ${
                      isCurrent
                        ? 'bg-[#B8F500] text-[#140124] ring-4 ring-[#B8F500]/20 scale-110'
                        : isPast
                        ? 'bg-[#5E189B] text-white'
                        : 'bg-[#260542] text-[#9E88BD] border border-[#450F73]'
                    }`}
                  >
                    {isPast ? '✓' : idx + 1}
                  </div>

                  {/* Stage Label */}
                  <span 
                    className={`text-[9px] text-center font-mono leading-tight px-1 ${
                      isCurrent 
                        ? 'text-[#B8F500] font-bold' 
                        : isPast 
                        ? 'text-white' 
                        : 'text-[#9E88BD]'
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#450F73] pb-3 mb-6">
          {[
            { id: 'overview', label: 'Brief & Scope' },
            { id: 'chat', label: `Messages (${order.messages?.length || 0})` },
            { id: 'deliverable', label: 'Deliverables & Files' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#B8F500] text-[#140124]'
                  : 'text-[#D4C3EC] hover:bg-[#260542]'
              }`}
            >
              {tab.label}
            </button>
          ))}

          <div className="ml-auto">
            <button
              onClick={() => onViewInvoice(order)}
              className="py-1 px-2.5 rounded-lg bg-[#260542] hover:bg-[#340859] border border-[#5E189B] text-[11px] font-mono text-[#D4C3EC] hover:text-white flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#B8F500]" />
              <span>Tax Invoice</span>
            </button>
          </div>
        </div>

        {/* TAB 1: OVERVIEW & BRIEF */}
        {activeTab === 'overview' && (
          <div className="space-y-4 max-h-[42vh] overflow-y-auto pr-2 custom-scrollbar text-xs">
            {/* Assigned Specialist */}
            <div className="p-3.5 rounded-2xl bg-[#140124] border border-[#450F73] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Assigned Lead</span>
                <span className="font-bold text-white text-sm">{order.assignedTo?.name || 'In-House Production Lead'}</span>
                <span className="text-[10px] text-[#B8F500] block">{order.assignedTo?.role || 'Lead Editor'}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Expected Delivery</span>
                <span className="font-mono text-white">
                  {order.delivery?.expectedDate 
                    ? new Date(order.delivery.expectedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
                    : 'Within 48h'}
                </span>
              </div>
            </div>

            {/* Creative Brief Data */}
            <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] space-y-3">
              <span className="text-[10px] font-mono uppercase text-[#B8F500] font-bold block">
                Submitted Creator Brief
              </span>

              {order.brief?.goal && (
                <div>
                  <span className="text-[#9E88BD] block text-[10px]">Objective / Goal:</span>
                  <p className="text-white font-medium mt-0.5">{order.brief.goal}</p>
                </div>
              )}

              {order.brief?.footageUrl && (
                <div>
                  <span className="text-[#9E88BD] block text-[10px]">Raw Footage / Drive Assets:</span>
                  <a 
                    href={order.brief.footageUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-[#B8F500] underline inline-flex items-center gap-1 mt-0.5 break-all hover:text-[#c9ff1a]"
                  >
                    <span>{order.brief.footageUrl}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              )}

              {order.brief?.instructions && (
                <div>
                  <span className="text-[#9E88BD] block text-[10px]">Style & Audio Instructions:</span>
                  <p className="text-[#D4C3EC] mt-0.5 whitespace-pre-wrap">{order.brief.instructions}</p>
                </div>
              )}

              {order.brief?.socialLink && (
                <div>
                  <span className="text-[#9E88BD] block text-[10px]">Channel / Social Profile:</span>
                  <a href={order.brief.socialLink} target="_blank" rel="noreferrer" className="text-white hover:underline mt-0.5 block">
                    {order.brief.socialLink}
                  </a>
                </div>
              )}
            </div>

            {/* Financial Summary */}
            <div className="p-3.5 rounded-2xl bg-[#140124] border border-[#450F73] flex justify-between items-center font-mono">
              <div>
                <span className="text-[10px] text-[#9E88BD] block">Payment Summary</span>
                <span className="text-white font-bold">{order.pricing?.paymentMethod || 'UPI Paid'}</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-[#B8F500]">₹{order.pricing?.totalAmount}</span>
                <span className="text-[10px] text-[#B8F500] block">✓ Verified Paid</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MESSAGING / CLARIFICATION THREAD */}
        {activeTab === 'chat' && (
          <div className="space-y-3">
            <div className="h-56 overflow-y-auto p-3 rounded-2xl bg-[#140124] border border-[#450F73] space-y-2.5 custom-scrollbar">
              {order.messages && order.messages.length > 0 ? (
                order.messages.map((m, idx) => {
                  const isCreator = m.sender === 'creator';
                  const isSystem = m.sender === 'system';

                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col ${isSystem ? 'items-center' : isCreator ? 'items-end' : 'items-start'}`}
                    >
                      {isSystem ? (
                        <div className="text-[10px] font-mono text-[#9E88BD] bg-[#260542] px-2.5 py-1 rounded-full border border-[#450F73]/50 my-1">
                          {m.text}
                        </div>
                      ) : (
                        <div 
                          className={`max-w-[80%] rounded-2xl p-3 text-xs ${
                            isCreator 
                              ? 'bg-[#5E189B] text-white rounded-tr-none' 
                              : 'bg-[#260542] text-[#D4C3EC] border border-[#450F73] rounded-tl-none'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 text-[10px] opacity-75 mb-1 font-mono">
                            <span className="font-bold">{m.senderName}</span>
                            <span>{new Date(m.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-[#9E88BD]">
                  No messages yet. Send a note or ask a question below.
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Field */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type a message or clarification request..."
                className="flex-1 bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#9E88BD] outline-none"
              />
              <button
                type="submit"
                disabled={sendingMsg}
                className="btn-primary py-2 px-4 text-xs font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: DELIVERABLES & RATING */}
        {activeTab === 'deliverable' && (
          <div className="space-y-4 max-h-[42vh] overflow-y-auto pr-2 custom-scrollbar text-xs">
            {order.status === 'delivered' || order.status === 'completed' ? (
              <div className="p-4 rounded-2xl bg-[#260542] border-2 border-[#B8F500] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#B8F500] font-bold font-mono">
                    <CheckCircle className="w-4 h-4" />
                    <span>FINAL DELIVERABLES READY</span>
                  </div>
                  <span className="text-[10px] text-[#9E88BD]">
                    {order.delivery?.deliveredAt 
                      ? new Date(order.delivery.deliveredAt).toLocaleDateString('en-IN') 
                      : 'Delivered'}
                  </span>
                </div>

                <p className="text-white text-xs">
                  {order.delivery?.deliveryNotes || 'Your project files have been completed and rendered to the highest quality.'}
                </p>

                {order.delivery?.deliverableUrl ? (
                  <a
                    href={order.delivery.deliverableUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 btn-primary py-2.5 px-4 font-bold text-xs shadow-lg"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Final Files / Strategy Deck</span>
                  </a>
                ) : (
                  <div className="text-xs text-[#9E88BD]">Deliverable URL will appear here.</div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center rounded-2xl bg-[#140124] border border-[#450F73] space-y-2">
                <Clock className="w-8 h-8 text-[#B8F500] mx-auto animate-pulse" />
                <h4 className="font-display font-bold text-base text-white">Work in Progress</h4>
                <p className="text-xs text-[#D4C3EC] max-w-sm mx-auto">
                  Our team is actively executing your project. As soon as your edited master is ready, the download link will be unlocked here.
                </p>
              </div>
            )}

            {/* Creator Review Section */}
            {(order.status === 'delivered' || order.status === 'completed') && (
              <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] space-y-3">
                <span className="text-[10px] font-mono uppercase text-[#B8F500] font-bold block">
                  {order.review ? 'Your Rating & Feedback' : 'Rate Your Experience & Leave Feedback'}
                </span>

                {order.review ? (
                  <div>
                    <div className="flex items-center gap-1 text-yellow-400 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < order.review.rating ? 'fill-current' : 'text-[#450F73]'}`} />
                      ))}
                    </div>
                    <p className="text-white italic">"{order.review.comment}"</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[#9E88BD]">Rating:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setRating(s)}
                            className="p-1 text-yellow-400 hover:scale-110 transition-transform"
                          >
                            <Star className={`w-5 h-5 ${s <= rating ? 'fill-current' : 'text-[#450F73]'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      rows={2}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="How was the edit pacing, retention, and communication?"
                      className="w-full bg-[#260542] border border-[#5E189B] rounded-xl p-2.5 text-xs text-white outline-none resize-none"
                    />

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="btn-primary py-2 px-4 text-xs font-bold"
                    >
                      Submit Rating
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
