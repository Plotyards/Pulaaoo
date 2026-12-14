import React, { useState, useEffect } from 'react';
import { 
  X, CheckCircle2, ArrowRight, ArrowLeft, Upload, 
  CreditCard, ShieldCheck, Sparkles, Receipt, FileText 
} from 'lucide-react';
import { createOrderAPI, validateCouponAPI } from '../services/api';
import { openRazorpayCheckout } from '../utils/razorpay';

export default function BookingCheckoutModal({ 
  isOpen, 
  onClose, 
  selectedService, 
  creator, 
  showToast, 
  onOrderCreated 
}) {
  const [step, setStep] = useState(1); // 1: Brief, 2: Payment, 3: Success

  // Form State
  const [serviceId, setServiceId] = useState('reel-editing');
  const [serviceTitle, setServiceTitle] = useState('Reel Editing');
  const [basePrice, setBasePrice] = useState(500);
  const [creatorName, setCreatorName] = useState('');
  const [creatorEmail, setCreatorEmail] = useState('');
  const [creatorPhone, setCreatorPhone] = useState('');
  const [creatorHandle, setCreatorHandle] = useState('');
  
  // Brief State
  const [goal, setGoal] = useState('');
  const [footageUrl, setFootageUrl] = useState('');
  const [socialLink, setSocialLink] = useState('');
  const [instructions, setInstructions] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [deliveryTiming, setDeliveryTiming] = useState('24h'); // '24h' (₹500) | '12h' (₹600)
  const [shootLocation, setShootLocation] = useState('New Delhi');
  const [shootDate, setShootDate] = useState('');

  // Addons & Pricing
  const [expressDelivery, setExpressDelivery] = useState(false);
  const [fourKRender, setFourKRender] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI', 'CARD', 'NETBANKING'
  const [upiApp, setUpiApp] = useState('gpay'); // 'gpay', 'phonepe', 'paytm', 'bhim'
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setServiceId(selectedService.serviceId || selectedService.service || 'reel-editing');
      setServiceTitle(selectedService.title || 'Reel Editing');
      setBasePrice(selectedService.price ?? 500);
      if (selectedService.deliveryTiming) setDeliveryTiming(selectedService.deliveryTiming);
      if (selectedService.footageUrl !== undefined) setFootageUrl(selectedService.footageUrl);
      if (selectedService.shootLocation) setShootLocation(selectedService.shootLocation);
      if (selectedService.shootDate) setShootDate(selectedService.shootDate);
      if (selectedService.instructions) setInstructions(selectedService.instructions);
      if (selectedService.goal) setGoal(selectedService.goal);
      if (selectedService.initialStep) setStep(selectedService.initialStep);
    }
    if (creator) {
      setCreatorName(creator.name || '');
      setCreatorEmail(creator.email || '');
      setCreatorPhone(creator.phone || '');
      setCreatorHandle(creator.handle || '');
      setSocialLink(creator.channelUrl || '');
    }
  }, [selectedService, creator, isOpen]);

  if (!isOpen) return null;

  const isReelEditing = serviceId === 'reel-editing';
  const isVideographer = serviceId === 'videographer';
  const isFreeSmm = serviceId === 'free-social-media-manager' || serviceId === 'social-media-manager' || selectedService?.isFree;

  // Price Calculation
  const effectiveBasePrice = isFreeSmm
    ? 0
    : isReelEditing
      ? (deliveryTiming === '12h' ? 600 : 500)
      : isVideographer
        ? 3000
        : basePrice;

  const addonTotal = (isReelEditing || isVideographer || isFreeSmm)
    ? 0
    : ((expressDelivery ? 200 : 0) + (fourKRender ? 100 : 0));
  const totalAmount = isFreeSmm ? 0 : Math.max(0, effectiveBasePrice + addonTotal - discountAmount);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    const res = await validateCouponAPI(couponCode, basePrice + addonTotal);
    if (res && res.success) {
      setDiscountAmount(res.discount);
      setCouponApplied(true);
      showToast(res.message);
    } else {
      showToast(res?.message || 'Invalid coupon code. Try PULAAOO50');
      setDiscountAmount(0);
      setCouponApplied(false);
    }
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!creatorName.trim() || !creatorEmail.trim()) {
      showToast('Please enter your name and email');
      return;
    }
    setStep(2);
  };

  const handleConfirmPayment = async () => {
    setIsProcessing(true);
    try {
      let paymentDetails = {};
      if (!isFreeSmm && totalAmount > 0) {
        paymentDetails = await openRazorpayCheckout({
          amount: totalAmount,
          description: `${serviceTitle} — PULAA∞`,
          prefill: {
            name: creatorName,
            email: creatorEmail,
            contact: creatorPhone
          },
          notes: {
            serviceId,
            serviceTitle,
            creatorEmail
          }
        });
      }

      const orderPayload = {
        creatorId: creator?._id || `guest-${Date.now()}`,
        creatorName,
        creatorEmail,
        creatorPhone,
        creatorHandle,
        serviceId,
        serviceTitle,
        pricing: {
          baseAmount: effectiveBasePrice,
          discountAmount: isFreeSmm ? 0 : discountAmount,
          taxAmount: 0,
          totalAmount,
          currency: 'INR',
          isLifetime: isFreeSmm,
          paymentMethod: isFreeSmm ? 'FREE (₹0)' : `Razorpay (${paymentMethod})`,
          paymentStatus: 'paid',
          transactionId: paymentDetails.razorpayPaymentId || (isFreeSmm ? `FREE-${Date.now().toString().slice(-6)}` : ''),
          razorpayOrderId: paymentDetails.razorpayOrderId || '',
          razorpayPaymentId: paymentDetails.razorpayPaymentId || '',
          razorpaySignature: paymentDetails.razorpaySignature || '',
          couponCode: couponApplied ? couponCode : ''
        },
        brief: {
          goal: goal || (isFreeSmm ? `Free SMM Growth Support (Scripting, Searching & Collaboration)` : isVideographer ? `1-Day Videographer Shoot in ${shootLocation}, Delhi NCR` : `Reel Edit (${deliveryTiming === '12h' ? '12 hrs' : '24 hrs'} delivery)`),
          footageUrl,
          socialLink,
          instructions,
          targetAudience,
          deliveryTiming: isReelEditing ? deliveryTiming : '',
          shootLocation: isVideographer ? `${shootLocation}, Delhi NCR` : '',
          shootDate: isVideographer ? shootDate : ''
        }
      };

      const res = await createOrderAPI(orderPayload);
      if (res && res.success) {
        setCreatedOrder(res.data);
        setStep(3);
        showToast(`🎉 Order #${res.data?.orderId} confirmed!`);
        if (onOrderCreated) onOrderCreated(res.data);
      } else {
        showToast(res?.message || 'Failed to place order');
      }
    } catch (err) {
      showToast(err?.message === 'Payment cancelled' ? 'Payment cancelled' : (err?.message || 'Payment processing error'));
    } finally {
      setIsProcessing(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setCreatedOrder(null);
    setCouponApplied(false);
    setDiscountAmount(0);
    setCouponCode('');
    onClose();
  };

  return (
    <div onClick={resetAndClose} className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#1D0233] border-2 border-[#5E189B] rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative shadow-2xl text-white animate-fadeIn max-h-[92dvh] overflow-y-auto custom-scrollbar"
      >
        {/* Close Button */}
        <button 
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-9 h-9 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Indicator Header */}
        <div className="flex items-center justify-between border-b border-[#450F73] pb-4 mb-6 pr-12">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#B8F500] block font-bold">
              Step {step} of 3
            </span>
            <h3 className="font-display font-extrabold text-xl text-white">
              {step === 1 && 'Creative Brief & Service Scope'}
              {step === 2 && 'Review Price & Checkout'}
              {step === 3 && 'Order Confirmed!'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                  step === s 
                    ? 'bg-[#B8F500] text-[#140124]' 
                    : step > s 
                    ? 'bg-[#5E189B] text-white' 
                    : 'bg-[#140124] text-[#9E88BD] border border-[#450F73]'
                }`}
              >
                {step > s ? '✓' : s}
              </div>
            ))}
          </div>
        </div>

        {/* STEP 1: CREATIVE BRIEF FORM */}
        {step === 1 && (
          <form onSubmit={handleProceedToPayment} className="space-y-4">
            {/* Service Chooser Pill */}
            <div className="p-3 rounded-2xl bg-[#140124] border border-[#450F73] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Selected Service</span>
                <span className="font-display font-bold text-white text-base">{serviceTitle}</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-mono font-extrabold text-[#B8F500]">₹{basePrice}</span>
                <span className="text-[10px] text-[#D4C3EC] block">
                  {serviceId === 'social-media-manager' ? 'One-time Lifetime' : 'Base Price'}
                </span>
              </div>
            </div>

            {/* Creator Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Email (For Delivery) *</label>
                <input
                  type="email"
                  required
                  value={creatorEmail}
                  onChange={(e) => setCreatorEmail(e.target.value)}
                  placeholder="creator@gmail.com"
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Instagram/YouTube Handle</label>
                <input
                  type="text"
                  value={creatorHandle}
                  onChange={(e) => setCreatorHandle(e.target.value)}
                  placeholder="@yourhandle"
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Channel or Profile Link</label>
                <input
                  type="url"
                  value={socialLink}
                  onChange={(e) => setSocialLink(e.target.value)}
                  placeholder="https://instagram.com/..."
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
              </div>
            </div>

            {/* Reel Editing: Delivery Timing & Drive Link */}
            {isReelEditing && (
              <div className="p-4 rounded-2xl bg-[#140124] border border-[#B8F500]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#B8F500] uppercase">
                    Select Reel Delivery Timing (Up to 1 Min Reel)
                  </span>
                  <span className="text-xs font-mono font-bold text-white">₹{effectiveBasePrice}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryTiming('24h')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      deliveryTiming === '24h'
                        ? 'bg-[#B8F500]/15 border-[#B8F500] text-white'
                        : 'bg-[#1D0233] border-[#450F73] text-[#D4C3EC]'
                    }`}
                  >
                    <div className="font-mono font-bold text-sm text-[#B8F500]">24 Hours — ₹500</div>
                    <div className="text-[11px] text-[#9E88BD] mt-0.5">Standard 1-day turnaround</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryTiming('12h')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      deliveryTiming === '12h'
                        ? 'bg-[#B8F500]/15 border-[#B8F500] text-white'
                        : 'bg-[#1D0233] border-[#450F73] text-[#D4C3EC]'
                    }`}
                  >
                    <div className="font-mono font-bold text-sm text-[#B8F500]">12 Hours — ₹600</div>
                    <div className="text-[11px] text-[#9E88BD] mt-0.5">Express priority edit</div>
                  </button>
                </div>
              </div>
            )}

            {/* Videographer: Delhi NCR Only + Shoot Date */}
            {isVideographer && (
              <div className="p-4 rounded-2xl bg-[#140124] border border-[#B8F500]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#B8F500] uppercase">
                    Delhi NCR 1-Day Shoot (₹3,000 / Day)
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#B8F500]/15 text-[#B8F500]">
                    DELHI NCR ONLY
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Delhi NCR Location</label>
                    <select
                      value={shootLocation}
                      onChange={(e) => setShootLocation(e.target.value)}
                      className="w-full bg-[#1D0233] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3 py-2 text-sm text-white outline-none"
                    >
                      <option value="New Delhi">New Delhi</option>
                      <option value="Gurugram">Gurugram</option>
                      <option value="Noida">Noida</option>
                      <option value="Faridabad">Faridabad</option>
                      <option value="Ghaziabad">Ghaziabad</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Preferred Shoot Date</label>
                    <input
                      type="date"
                      value={shootDate}
                      onChange={(e) => setShootDate(e.target.value)}
                      className="w-full bg-[#1D0233] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3 py-2 text-sm text-white outline-none"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-[#9E88BD]">
                  Currently our videographer team is available only in Delhi NCR.
                </p>
              </div>
            )}

            {/* Footage or Assets Link Input */}
            {!isFreeSmm && (
              <div>
                <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1 flex items-center justify-between">
                  <span>{isReelEditing ? 'Google Drive Link (Raw Footage)' : 'Raw Footage or Assets Link (Drive / Dropbox)'}</span>
                  <span className="text-[10px] text-[#B8F500]">{isReelEditing ? 'Required for Reel Edit' : 'Recommended'}</span>
                </label>
                <input
                  type="url"
                  required={isReelEditing}
                  value={footageUrl}
                  onChange={(e) => setFootageUrl(e.target.value)}
                  placeholder="https://drive.google.com/drive/folders/..."
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
                <span className="text-[10px] text-[#9E88BD] block mt-1">
                  Tip: Set Google Drive link permission to "Anyone with the link can view".
                </span>
              </div>
            )}

            {/* Video Concept / Goal */}
            <div>
              <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Video Goal or Concept</label>
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. 45s reel explaining 3 AI productivity tools with punchy hooks"
                className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none"
              />
            </div>

            {/* Instructions */}
            <div>
              <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Creative References & Style Instructions</label>
              <textarea
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Cut pauses, use kinetic captions with lime accent, fast upbeat music..."
                className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white placeholder-[#9E88BD] outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full btn-primary py-3 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
              >
                <span>Continue to Price Summary & Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: PRICING SUMMARY & CHECKOUT */}
        {step === 2 && (
          <div className="space-y-5">
            {/* Price Breakdown Card */}
            <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#D4C3EC]">
                  {serviceTitle}
                  {isReelEditing && ` (${deliveryTiming === '12h' ? '12 hrs Express' : '24 hrs Standard'})`}
                  {isVideographer && ` (${shootLocation}, Delhi NCR)`}
                </span>
                <span className="font-mono font-bold text-white">
                  {isFreeSmm ? 'FREE (₹0)' : `₹${effectiveBasePrice}`}
                </span>
              </div>

              {/* Optional Addons (only for non-reel, non-videographer, paid services) */}
              {!isReelEditing && !isVideographer && !isFreeSmm && (
              <div className="border-t border-[#450F73]/50 pt-3 space-y-2">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block font-semibold">
                  Optional Add-Ons:
                </span>
                <label className="flex items-center justify-between text-xs text-[#D4C3EC] cursor-pointer hover:text-white">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={expressDelivery}
                      onChange={(e) => setExpressDelivery(e.target.checked)}
                      className="accent-[#B8F500] rounded"
                    />
                    <span>⚡ 24-Hour Express Priority Delivery</span>
                  </span>
                  <span className="font-mono text-[#B8F500] font-semibold">+₹200</span>
                </label>

                <label className="flex items-center justify-between text-xs text-[#D4C3EC] cursor-pointer hover:text-white">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={fourKRender}
                      onChange={(e) => setFourKRender(e.target.checked)}
                      className="accent-[#B8F500] rounded"
                    />
                    <span>🎬 4K Master ProRes/High-Bitrate Render</span>
                  </span>
                  <span className="font-mono text-[#B8F500] font-semibold">+₹100</span>
                </label>
              </div>
              )}

              {/* Coupon Field */}
              {!isFreeSmm && (
              <div className="border-t border-[#450F73]/50 pt-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter Coupon (e.g. PULAAOO50)"
                    className="flex-1 bg-[#260542] border border-[#5E189B] rounded-xl px-3 py-1.5 text-xs text-white uppercase placeholder-[#9E88BD] outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-3 py-1.5 rounded-xl bg-[#5E189B] hover:bg-[#B8F500] text-white hover:text-[#140124] text-xs font-mono font-bold transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <div className="text-[11px] text-[#B8F500] font-mono mt-1 flex items-center justify-between">
                    <span>Discount Applied ({couponCode}):</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
              </div>
              )}

              {/* Total Row */}
              <div className="border-t border-[#450F73] pt-3 flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-mono uppercase text-[#9E88BD] block">Total Amount Due</span>
                  <span className="text-[10px] text-[#D4C3EC]">{isFreeSmm ? 'Zero cost • 100% Free for Creators' : 'All taxes included'}</span>
                </div>
                <span className="text-3xl font-mono font-extrabold text-[#B8F500]">
                  {isFreeSmm ? 'FREE (₹0)' : `₹${totalAmount}`}
                </span>
              </div>
            </div>

            {/* Razorpay Live Checkout Info (hidden for ₹0 Free SMM) */}
            {!isFreeSmm && (
            <div className="p-3.5 rounded-2xl bg-[#140124] border border-[#450F73] flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono text-[#B8F500] uppercase block font-bold">
                  Secured by Razorpay Live Checkout
                </span>
                <span className="text-[11px] text-[#D4C3EC]">
                  Pay via UPI (GPay, PhonePe, Paytm), Debit/Credit Card, or NetBanking
                </span>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#B8F500] shrink-0" />
            </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded-xl bg-[#140124] hover:bg-[#260542] border border-[#450F73] text-xs font-semibold text-[#D4C3EC] flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleConfirmPayment}
                className="flex-1 btn-primary py-3 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span>{isFreeSmm ? 'Assigning Free Manager...' : `Processing ₹${totalAmount}...`}</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isFreeSmm ? 'Confirm Free Social Media Manager (₹0)' : `Pay ₹${totalAmount} & Confirm Booking`}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: ORDER CONFIRMED */}
        {step === 3 && createdOrder && (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#B8F500]/20 border-2 border-[#B8F500] flex items-center justify-center mx-auto text-[#B8F500] animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase text-[#B8F500] font-bold block">
                Booking Successful
              </span>
              <h3 className="font-display font-extrabold text-2xl text-white mt-1">
                Your Order Is Confirmed!
              </h3>
              <p className="text-xs text-[#D4C3EC] mt-1 max-w-md mx-auto">
                We have assigned your project to our production lead. You can track progress and chat with the editor in real-time.
              </p>
            </div>

            {/* Order Details Pill */}
            <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] max-w-md mx-auto text-left space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-[#9E88BD]">Order ID:</span>
                <span className="font-bold text-[#B8F500]">{createdOrder.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9E88BD]">Service:</span>
                <span className="text-white">{createdOrder.serviceTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9E88BD]">Amount Paid:</span>
                <span className="text-[#B8F500] font-bold">₹{createdOrder.pricing?.totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9E88BD]">Initial Status:</span>
                <span className="text-[#B8F500] uppercase font-bold">Order Confirmed</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={resetAndClose}
                className="btn-primary py-2.5 px-6 font-bold text-xs"
              >
                Go to Creator Dashboard
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
