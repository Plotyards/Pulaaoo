# PULAAOO — Zero to Creator (India's Creator Services Marketplace)

> **"One platform. Every creator. Every essential service. Free to join • Pay only for the services you book"**

**Primary Brand Colors:** Deep Purple (`#1D0233` / `#140124`) + High-Voltage Lime (`#B8F500`) + Pure White & Neutral Slate.  
**Tech Stack:** MongoDB, Express.js, React 18, Node.js (MERN) + Tailwind CSS + Lucide Icons + Vite

---

## 🚀 Key Features Built (According to Developer Brief)

### 1. 6 Essential Services Catalogue
1. **Reel Editing (₹500 per reel - Launch Special)**: Raw footage + references intake, 1 ready-to-publish vertical reel (9:16), animated kinetic captions, sound design & beat sync, 2 free revisions, 24-48h turnaround.
2. **Social Media Manager (₹999 One-Time Lifetime Access)**: Prominently labeled **NOT A MONTHLY SUBSCRIPTION**. Includes 360° profile audit, 30-day content pillar roadmap, 50+ viral hook templates, and practical growth guidance.
3. **SEO & Discoverability (₹799)**: High-search volume keywords, click-magnet title variations, algorithmic description templates, hashtag clusters.
4. **Marketing & Brand Promotion (₹1,499)**: Campaign launch blueprint, custom sponsor pitch deck, and brand outreach scripts.
5. **Content Scripting & Hooks (₹699)**: 5 viral word-for-word scripts (30s-60s) with 3 curiosity hooks each and audience retention cues.
6. **Videographer & Studio Shoot (Starting at ₹3,499)**: Sony FX3 / A7S III 4K cinema cameras, gaffer lighting, and wireless lav mics across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, and Chennai.

### 2. The 6-Step Creator Journey
- **01 Visit Pulaaoo**: Transparent catalogue and visible upfront pricing.
- **02 Register Free**: Email/phone registration, creator category, social links, city, and goals.
- **03 Choose Service**: Detailed deliverables, input requirements, turnaround, and revision terms.
- **04 Submit Brief**: Links to Google Drive/Dropbox raw footage, instructions, and target audience.
- **05 Pay & Confirm**: Simulated Indian payment gateway (UPI: GPay/PhonePe/Paytm, Cards, Net Banking) with discount coupons (`PULAAOO50`, `ZERO100`) and unique Order ID (`ORD-XXXX`).
- **06 Track & Receive**: Live status tracking, clarification chat with production lead, deliverable downloads, and tax invoice generation.

### 3. Order Management Lifecycle (Slide 8)
Every order follows a strict 7-stage status workflow:
```
Payment Pending ➔ Order Confirmed ➔ Brief Received ➔ Work In Progress ➔ Review / Clarification ➔ Delivered ➔ Completed
```

### 4. Creator Dashboard
- Profile card with category, handle, and city.
- Order metrics: Total Bookings, Active In Production, Completed, and Total Invested.
- Order Detail Modal:
  - Interactive 7-stage visual progress timeline.
  - Submitted creative brief & footage links.
  - In-order clarification messaging thread between creator and team.
  - Final deliverables file access and download.
  - 1-to-5 star rating and feedback review.
  - Printable / PDF Indian Tax Invoice & Receipt.

### 5. Admin Operations Panel (Slide 7 & 8)
- **Role Switcher**: Super Admin, Operations Manager, Service Provider.
- **Dynamic Service & Price Manager**: Edit prices, turnaround times, and card badges in real time without code changes.
- **Order Lifecycle Manager**: Update statuses along the 7 stages, assign specialists/freelancers, upload final deliverable URLs, and send clarifications.
- **Creators CRM**: Full directory of registered creators, social channels, and spending history.
- **Financials & Coupons**: Track gross revenue and coupon redemptions.

---

## ⚡ Quick Start (How to Run)

### 1. Run Development Mode (Frontend + Backend concurrently)
```bash
npm run dev
```
- **Backend API**: `http://localhost:5000`
- **Vite React Frontend**: `http://localhost:5173`

### 2. Run Unified Production Server
```bash
npm run build
npm start
```
Hosts both the React Single Page App and Express REST API on `http://localhost:5000`.

---

## 🛡 Database & Offline Fallback
- Local MongoDB or MongoDB Atlas URI configured in `backend/.env`.
- If MongoDB is offline, an automatic in-memory store keeps all 6 services, orders, creators, and calculators running with 100% uptime.
