import React from 'react';
import { X, Printer, Download, CheckCircle2 } from 'lucide-react';

export default function InvoiceModal({ order, isOpen, onClose }) {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const invoiceDate = new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white text-gray-900 rounded-3xl p-6 sm:p-8 relative shadow-2xl my-8 animate-fadeIn printable-invoice"
      >
        {/* Close Button (Hidden on Print) */}
        <button 
          onClick={onClose}
          className="print:hidden absolute top-6 right-6 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Invoice Header */}
        <div className="flex justify-between items-start border-b border-gray-200 pb-6 mb-6">
          <div>
            <div className="font-display font-extrabold text-2xl text-[#140124] tracking-tight">
              PULAAOO<span className="text-[#8ec200]">.IN</span>
            </div>
            <div className="text-xs text-gray-500 font-mono mt-0.5">
              ZERO TO CREATOR MARKETPLACE
            </div>
            <div className="text-xs text-gray-600 mt-2">
              Pulaaoo Digital Creator Services India Pvt Ltd<br />
              Bengaluru • Mumbai • Delhi NCR<br />
              support@pulaaoo.in
            </div>
          </div>

          <div className="text-right">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-green-100 text-green-800 mb-2">
              TAX INVOICE / RECEIPT
            </span>
            <div className="text-xs font-mono text-gray-500">Invoice / Order ID</div>
            <div className="text-base font-mono font-bold text-gray-900">{order.orderId}</div>
            <div className="text-xs text-gray-500 mt-1">Date: {invoiceDate}</div>
          </div>
        </div>

        {/* Billed To */}
        <div className="grid grid-cols-2 gap-4 text-xs mb-6 p-4 rounded-xl bg-gray-50 border border-gray-100">
          <div>
            <span className="text-gray-400 font-mono uppercase block text-[10px]">Billed To (Creator):</span>
            <div className="font-bold text-gray-900 text-sm mt-0.5">{order.creatorName}</div>
            <div className="text-gray-600">{order.creatorHandle}</div>
            <div className="text-gray-600">{order.creatorEmail}</div>
            {order.creatorPhone && <div className="text-gray-600">{order.creatorPhone}</div>}
          </div>

          <div className="text-right">
            <span className="text-gray-400 font-mono uppercase block text-[10px]">Payment Details:</span>
            <div className="font-bold text-green-700 mt-0.5">✓ PAID & VERIFIED</div>
            <div className="text-gray-600">{order.pricing?.paymentMethod || 'UPI Payment'}</div>
            <div className="text-gray-500 font-mono text-[10px]">Txn: {order.pricing?.transactionId || 'UPI-CONFIRMED'}</div>
          </div>
        </div>

        {/* Line Items Table */}
        <table className="w-full text-left text-xs mb-6">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 font-mono uppercase text-[10px]">
              <th className="py-2">Item & Description</th>
              <th className="py-2 text-right">Price (INR)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="py-3">
                <div className="font-bold text-gray-900">{order.serviceTitle}</div>
                <div className="text-gray-500 text-[11px]">
                  {order.pricing?.isLifetime 
                    ? 'One-Time Lifetime Access - Strategy, Roadmap & Audit' 
                    : 'Creator Single Service Fulfillment'}
                </div>
              </td>
              <td className="py-3 text-right font-mono font-bold text-gray-900">
                ₹{order.pricing?.baseAmount}
              </td>
            </tr>

            {order.pricing?.discountAmount > 0 && (
              <tr>
                <td className="py-2 text-green-700">
                  Promotional Coupon ({order.pricing?.couponCode || 'PROMO'})
                </td>
                <td className="py-2 text-right font-mono font-bold text-green-700">
                  -₹{order.pricing?.discountAmount}
                </td>
              </tr>
            )}

            <tr>
              <td className="py-2 text-gray-500">GST / Service Tax (18% inclusive / creator threshold)</td>
              <td className="py-2 text-right font-mono text-gray-600">₹0.00</td>
            </tr>
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-gray-900 font-bold text-sm">
              <td className="py-3 text-gray-900 font-mono uppercase">Total Paid</td>
              <td className="py-3 text-right font-mono text-base text-[#140124]">
                ₹{order.pricing?.totalAmount}
              </td>
            </tr>
          </tfoot>
        </table>

        {/* Footer Note */}
        <div className="text-[11px] text-gray-500 border-t border-gray-200 pt-4 text-center">
          This is an electronically generated invoice for professional digital creator services. 
          Thank you for choosing Pulaaoo!
        </div>

        {/* Print / Download Button (Hidden on Print) */}
        <div className="print:hidden mt-6 pt-4 flex justify-end gap-2 border-t border-gray-100">
          <button
            onClick={handlePrint}
            className="py-2 px-4 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold flex items-center gap-2 shadow"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
