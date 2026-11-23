# PULAA∞ — Creator & Influencer Marketing Partner (MERN Stack)

**"ONE BRAND. EVERY INDUSTRY."**  
**Color System:** `PURPLE (#1D0233)` + `LIME (#B8F500)` + `WHITE (#FFFFFF)`  
**Philosophy:** Anti-AI Slop — Human Viral Strategists, Cinema 4K Crews, and Vetted Growth Leads.  
**Tech Stack:** MongoDB, Express.js, React.js, Node.js (MERN) + Tailwind CSS + Lucide Icons + Vite

---

## 🏗 Full-Stack Architecture

```
Pulaaoo/
├── backend/                  # Node.js + Express + Mongoose Backend API
│   ├── config/               # MongoDB connection (with automatic graceful fallback)
│   ├── controllers/          # Booking, Shoot, Talent, Scope, and Admin controllers
│   ├── models/               # Mongoose Schemas (Booking, ShootBooking, Talent, ScopeQuote, CaseStudy)
│   ├── routes/               # Express REST API routes
│   ├── seed/                 # Automatic data seeding for talents, case studies & demo leads
│   ├── store/                # Offline in-memory fallback store
│   ├── .env                  # Environment variables (PORT, MONGO_URI, CLIENT_URL)
│   ├── package.json
│   └── server.js             # Unified Express server (API + static SPA serving)
│
├── frontend/                 # React 18 + Vite + Tailwind CSS Single Page Application
│   ├── public/               # Public assets (Logo.jpeg, favicon)
│   ├── src/
│   │   ├── components/       # Modular React Components
│   │   │   ├── Navbar.jsx            # Sticky glass header, navigation, CRM toggle
│   │   │   ├── Hero.jsx              # High-voltage hero, anti-AI pill, pillar switchers, brand card
│   │   │   ├── MarqueeTicker.jsx     # Kinetic marquee ticker
│   │   │   ├── VideoEditingSuite.jsx # Interactive Before/After slider & Retention Curve simulator
│   │   │   ├── ShootConfigurator.jsx # Multi-city shoot cost estimator & slot booking
│   │   │   ├── TalentRoster.jsx      # Filterable SMM talent cards with verified metrics
│   │   │   ├── ScopeCalculator.jsx   # Live retainer calculator + 1-click WhatsApp lock
│   │   │   ├── CaseStudies.jsx       # Creator growth proof & verified stats
│   │   │   ├── FaqSection.jsx        # Smooth accordion FAQ
│   │   │   ├── CtaBanner.jsx         # Final conversion banner
│   │   │   ├── Footer.jsx            # Comprehensive footer & legal NDA guarantee
│   │   │   ├── BookingModal.jsx      # Fast 60s creator intake form with DB persistence
│   │   │   ├── AdminDashboard.jsx    # Real-time Creator CRM & Leads Portal
│   │   │   └── Toast.jsx             # Pulsing neon-lime toast notifications
│   │   ├── services/
│   │   │   └── api.js        # Centralized fetch API client
│   │   ├── App.jsx           # Main application state & view router
│   │   ├── index.css         # Tailwind directives & design system tokens
│   │   └── main.jsx          # React DOM entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── package.json              # Root orchestration scripts
└── README.md
```

---

## ⚡ Quick Start (How to Run)

### 1. Run Development Mode (Frontend + Backend concurrently)
```bash
npm run dev
```
- **Backend API**: Running at `http://localhost:5000`
- **Vite React Frontend**: Running at `http://localhost:5173`
- The Vite frontend automatically proxies `/api` requests to port `5000`.

### 2. Run Backend Server only
```bash
npm run server
```

### 3. Run Frontend only
```bash
npm run client
```

### 4. Build for Production & Run Unified Server
```bash
npm run build
npm start
```
The unified Express server will host the entire website and API at `http://localhost:5000`.

---

## 🛡 Database Configuration (MongoDB)

In `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pulaaoo
CLIENT_URL=http://localhost:5173
```
- **Local MongoDB**: Ensure your MongoDB service is running (e.g. via `mongod` or MongoDB Compass).
- **MongoDB Atlas**: Replace `MONGO_URI` with your MongoDB Atlas connection string (`mongodb+srv://<user>:<password>@cluster.mongodb.net/pulaaoo`).
- **Offline Fallback**: If MongoDB is not running or unreachable, the system automatically falls back to an in-memory store so that the app, booking forms, calculators, and API routes always function with 100% uptime!

---

## 🚀 Key Features

### 1. 🎬 Video Editing Suite ("Edit Karwa Sakta Hai")
- **Interactive Before / After Comparison Slider**: Interactive drag handle comparing flat unedited footage against the PULAA∞ 4K viral retention master (dynamic Rec.709 color grade, tactile sound design, kinetic captions).
- **Retention Curve Simulator**: Interactive timeline nodes (0–3s hook, 8s sound drop, 17s pattern break, 28s loop) with live playback simulation and animated progress bar.

### 2. 🎥 On-Demand Cinema Shoot Booking ("Video Shoot k Liye Contact")
- **Interactive Shoot Configurator**:
  - Cities: Mumbai, Delhi-NCR, Bengaluru, Hyderabad, Goa, and Dubai.
  - Formats: Talking Head Masterclasses, Multi-cam Podcast Studio, D2C Lifestyle, Run-and-Gun Cinematic Vlogs.
  - Gear Stacks: Dual Sony FX3 4K kits, Aputure Studio lighting, FPV 4K drone, 17" cinema teleprompter.
  - Instant live day-rate estimator with direct slot reservation.

### 3. 📈 Hire Dedicated Social Media Managers ("Hire Kar Sakta Hai SMM")
- Filterable talent roster by creator niche: **Tech & SaaS**, **Lifestyle & D2C**, **Finance & Podcasts**.
- Verifiable track records (4.2x follower growth, 18.5M views managed, ₹24L brand deals closed).
- Direct **"Interview [Name]"** scheduling flow.

### 4. 🧮 Custom Scope & Retainer Calculator
- Sliders: Reels/Shorts (0 to 30/mo), Long-Form YouTube/Podcasts (0 to 8/mo), Shoot Days (0 to 4/mo), and SMM tier.
- Live outputs in ₹ INR and ~ $ USD with SLA turnaround badge.
- **1-Click WhatsApp Retainer Lock** with pre-filled message URL!
- **Save Scope Quote**: Persists customized quote directly into MongoDB.

### 5. 💼 Built-In Creator CRM & Admin Operations Portal
- Click the **"Admin CRM"** button in the navbar to open the operations dashboard.
- Live pipeline stats: Total inbound leads, new leads, active pods, and monthly recurring pipeline value.
- Search and filter creator briefs by status (`new`, `contacted`, `in_progress`, `completed`) and service.
- Direct WhatsApp instant chat button for fast lead response (&lt; 12 minutes SLA).
