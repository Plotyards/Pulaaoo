import { memoryStore } from '../store/memoryStore.js';
import { predictWithTrainedModel } from '../ai_model/inference.js';

const SYSTEM_PROMPT = `You are PULAAOO AI Mode, a helpful, friendly Hinglish/English AI Companion for PULAAOO (India's creator services marketplace) and everyday life.
CAPABILITIES:
- Answer questions about Pulaaoo (Login/Logout, Dashboard, Order tracking, Coupons PULAAOO50 & ZERO100), creator growth, video editing (₹500/reel), Social Media Manager (₹999 one-time lifetime access, NOT a monthly subscription), Content Scripting (₹699), SEO (₹799), Marketing (₹1,499), and Videographer shoots (from ₹3,499).
- Also answer normal life and general questions (motivation, stress, daily routine, study/career, health/fitness, personal finance, relationships, social media account settings like Instagram/YouTube, jokes, tech, and general advice) warmly and practically.
- Never refuse normal life or general questions; keep answers concise, structured with bullet points, and encouraging.`;

const NICHE_IDEAS = {
  tech: {
    label: 'Tech & AI',
    ideas: [
      '1. "3 Free AI Tools jo aapka 5 ghante ka kaam 5 minute me kar denge" (Screen recording + punch-in zoom)',
      '2. "Ye 1 Phone Setting abhi off karo warna battery jaldi khatam hogi" (Fast-paced hook)',
      '3. "₹500 vs ₹5000 Mic Test — Kisme audio best hai?" (Comparison reel)'
    ]
  },
  fitness: {
    label: 'Fitness & Health',
    ideas: [
      '1. "Subah uthkar ye 1 galti mat karna agar fat loss karna hai" (Myth-buster hook)',
      '2. "Hostel / Ghar ke khane se 60g Protein kaise poora karein" (Practical Indian diet)',
      '3. "30-Day Transformation: Day 1 vs Day 30" (Trending beat-sync reel)'
    ]
  },
  education: {
    label: 'Education & Study',
    ideas: [
      '1. "Exam se 10 din pehle syllabus kaise khatam karein (3-Step Rule)"',
      '2. "90% students notes banane me ye galti karte hain"',
      '3. "Free Websites jo har college student ko pata honi chahiye"'
    ]
  },
  lifestyle: {
    label: 'Fashion & Lifestyle',
    ideas: [
      '1. "3 Budget Outfits under ₹999 jo aapko rich look denge"',
      '2. "A Day in My Life as a Creator in India" (Aesthetic b-roll + lofi audio)',
      '3. "5 Styling Mistakes jo aapka look kharab karti hain"'
    ]
  },
  finance: {
    label: 'Finance & Business',
    ideas: [
      '1. "₹500/month SIP se 10 saal me kitna paisa banega?" (Visual numbers on screen)',
      '2. "College students ke liye 3 legit side-hustles"',
      '3. "Credit Card lene se pehle ye 3 hidden charges zaroor dekho"'
    ]
  },
  food: {
    label: 'Food & Cooking',
    ideas: [
      '1. "2-Minute Hostel Maggi Upgrade jo 5-star hotel jaisi lagegi"',
      '2. "Street Food Review under ₹100 in my city"',
      '3. "3 Cooking Hacks jo har beginner ko aane chahiye"'
    ]
  },
  vlog: {
    label: 'Vlogging & Travel',
    ideas: [
      '1. "Hidden Weekend Getaway near my city under ₹2,000"',
      '2. "Solo Travel karne se pehle ye 3 cheezein dhyan rakho"',
      '3. "60 Seconds me poori trip ka cinematic recap" (Beat-sync transitions)'
    ]
  }
};

const detectNiche = (text) => {
  const t = text.toLowerCase();
  if (/\b(tech|ai|coding|gadget|gadgets|app|apps)\b/.test(t)) return 'tech';
  if (/\b(fitness|gym|workout|health|diet)\b/.test(t)) return 'fitness';
  if (/\b(education|educational|study|student|students|exam|exams|teacher|coach)\b/.test(t)) return 'education';
  if (/\b(fashion|lifestyle|beauty|outfit|outfits|cloth|clothes)\b/.test(t)) return 'lifestyle';
  if (/\b(finance|business|invest|investing|startup)\b/.test(t)) return 'finance';
  if (/\b(food|cook|cooking|recipe|recipes)\b/.test(t)) return 'food';
  if (/\b(vlog|vlogging|travel|trip)\b/.test(t)) return 'vlog';
  return null;
};

/**
 * Optional Real LLM Call if GEMINI_API_KEY is configured in backend/.env
 */
const tryGeminiLLM = async (message, history, creator) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const contents = [
      { role: 'user', parts: [{ text: `${SYSTEM_PROMPT}\nCreator Profile: ${JSON.stringify(creator || {})}` }] },
      { role: 'model', parts: [{ text: 'Samajh gaya! Main sirf Pulaaoo aur Creator Growth ke baare me ChatGPT ki tarah helpful aur concise jawab dunga.' }] },
      ...(history || []).slice(-8).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      })),
      { role: 'user', parts: [{ text: message }] }
    ];

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
      }
    );
    const data = await resp.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || null;
  } catch {
    return null;
  }
};

const WEBSITE_KNOWLEDGE = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'hii', 'helo', 'namaste', 'namaskar', 'salam', 'good morning', 'good afternoon', 'good evening', 'kaise ho', 'kya haal', 'how are you', 'aur batao'],
    reply: (name) =>
      `Namaste ${name}! 👋 Main bilkul badhiya hoon. Main aapka **Pulaaoo AI Assistant** hoon — aap mujhse bilkul ChatGPT ki tarah baat kar sakte hain!\n\nBataiye aap kis tarah ka content banate hain (ya banana chahte hain), ya aapko **Video Editing (₹500)** / **Social Media Manager (₹999)** me se kis cheez me help chahiye?`,
    quickPrompts: ['Mera niche Tech hai, ideas do', 'Reel editing (₹500) kaise book karun?', '₹999 SMM plan kya hai?']
  },
  {
    id: 'identity',
    keywords: ['tum kaun ho', 'who are you', 'what is your name', 'tera naam', 'aapka naam', 'what can you do', 'kya kar sakte ho', 'limit'],
    reply: () =>
      `Main **Pulaaoo AI Mode** hoon! 🤖✨\n\nMeri expertise aur scope **Pulaaoo Creator Marketplace** aur **Creator Growth** tak limited hai:\n• Aapke niche ke hisaab se **Viral Reel Ideas & Hooks** dena\n• **₹500 Reel Editing** aur **₹999 One-Time Lifetime SMM** ke baare me guide karna\n• **SEO, Scripting, Marketing & Videographer Shoots** aur **Order Tracking** me madad karna!`,
    quickPrompts: ['Naya creator hoon, kahan se start karun?', 'Services & Prices dikhao', 'Active coupon codes?']
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank you', 'thankyou', 'shukriya', 'dhanyawad', 'thx', 'bahut badhiya', 'mast', 'awesome', 'nice', 'great', 'ok', 'okay', 'theek hai'],
    reply: (name) =>
      `Welcome ${name}! 😊 Koi aur sawal ho — jaise aapke niche ke liye script ideas, editing specs, ya booking process — toh pooch sakte hain!`,
    quickPrompts: ['Ek viral hook formula batao', 'Book Reel Editing (₹500)']
  },
  {
    id: 'bye',
    keywords: ['bye', 'goodbye', 'see you', 'tata', 'alvida', 'good night'],
    reply: (name) =>
      `Bye ${name}! 👋 Consistent raho aur create karte raho. Jab bhi help chahiye ho, AI Mode open kar lena! 🚀`,
    quickPrompts: ['Hi!']
  },
  {
    id: 'service_editing',
    keywords: ['edit', 'editing', 'reel', '500', 'footage', 'video cut', 'subtitle', 'caption', 'editor', 'revision'],
    reply: (name) =>
      `Hey ${name}! 🎬 Pulaaoo par **Reel Editing sirf ₹500 per reel** hai (Launch Offer).\n\n**Isme aapko kya milta hai:**\n• Raw footage (up to 5 mins) se 1 high-retention 9:16 vertical reel\n• Dynamic kinetic captions, beat-synced sound effects & color grading\n• **Delivery:** 24–48 Hours | **Revisions:** 2 Free Revisions\n\n**Kaise book karein:** Niche **"Book Now"** par click karein, apna Google Drive/Dropbox link paste karein, aur UPI se pay karein!`,
    suggestedServiceId: 'reel-editing',
    quickPrompts: ['Kya isme coupon code lagega?', 'Order track kaise hoga?', 'SMM plan bhi batao']
  },
  {
    id: 'service_smm',
    keywords: ['smm', 'social media manager', 'manager', 'hire', 'manage', '999', 'lifetime', 'subscription', 'monthly', 'roadmap', 'audit'],
    reply: (name) =>
      `Bilkul ${name}! 🚀 Pulaaoo ka **Social Media Manager (₹999)** plan naye creators ke liye sabse best hai.\n\n⚠️ **Important:** Ye **₹999 One-Time Lifetime Purchase** hai — **koi monthly subscription nahi hai!**\n**Isme kya milega:**\n• 360° Account & Bio Audit\n• Custom 30-Day Content Pillar & Posting Roadmap\n• 50+ Evergreen Viral Hooks & Monetization Checklist\n\n*Note: Agar aapko daily ongoing posting management chahiye, toh wo alag optional retainer me available hai.*`,
    suggestedServiceId: 'social-media-manager',
    quickPrompts: ['Iske saath Reel Editing bhi milegi?', '30-Day roadmap me kya hota hai?']
  },
  {
    id: 'service_scripting',
    keywords: ['script', 'scripting', 'hook', 'hooks', '699', 'dialogue', 'cta'],
    reply: () =>
      `Video me **70% success Hook aur Script par depend karti hai**! ✍️\n\nPulaaoo ke **Content Scripting & Hooks (₹699)** me aapko:\n• **5 Complete Viral Scripts** (30s–60s)\n• Har script ke liye **3 curiosity hook variations**\n• Visual B-roll cues & strong Call-To-Action (CTA) milte hain!`,
    suggestedServiceId: 'content-scripting',
    quickPrompts: ['Mera niche Tech hai, idea do', 'Reel Editing ₹500']
  },
  {
    id: 'service_seo',
    keywords: ['seo', '799', 'hashtag', 'hashtags', 'keyword', 'title', 'description', 'discoverability', 'search'],
    reply: () =>
      `YouTube aur Instagram Search se organic reach badhane ke liye **SEO & Discoverability Pack (₹799)** hai! 🔍\n\nIsme aapko high-search keywords, 5 high-CTR title ideas, algorithm-friendly description template, aur targeted hashtags **24 hours** me milte hain.`,
    suggestedServiceId: 'seo',
    quickPrompts: ['Posting ka best time kya hai?', 'Scripting ₹699 dekho']
  },
  {
    id: 'service_marketing',
    keywords: ['marketing', 'brand', 'sponsor', 'sponsorship', '1499', 'promote', 'promotion', 'pitch', 'monetize', 'paise'],
    reply: () =>
      `Brand deals aur sponsorship ke liye Pulaaoo ka **Marketing & Brand Promotion (₹1,499)** plan hai! 💼\n\nIsme aapko **Sponsor Pitch Deck**, **Media Kit structure**, **15+ Target Brands ki list**, aur **Email Outreach Scripts** milti hain.`,
    suggestedServiceId: 'marketing',
    quickPrompts: ['SMM ₹999 plan dekho', 'Reel editing ₹500']
  },
  {
    id: 'service_shoot',
    keywords: ['videographer', 'shoot', 'studio', 'camera', '3499', 'mumbai', 'delhi', 'bangalore', 'bengaluru', 'hyderabad', 'pune', 'chennai'],
    reply: () =>
      `On-location ya studio shoot ke liye aap **Videographer & Studio Shoot (Starting ₹3,499)** book kar sakte hain! 🎥\n\n• Sony FX3 / A7S III 4K cinema rig + lighting + wireless audio\n• Cities: **Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune & Chennai**.`,
    suggestedServiceId: 'videographer',
    quickPrompts: ['Shoot ke baad editing kaise hogi?', 'Reel editing ₹500']
  },
  {
    id: 'coupons_payment',
    keywords: ['coupon', 'discount', 'promo', 'offer', 'payment', 'upi', 'gpay', 'phonepe', 'paytm', 'card', 'invoice', 'refund', 'cancel'],
    reply: () =>
      `Payments, Coupons & Refund Details 💳:\n\n• **Payment Methods:** UPI (GPay, PhonePe, Paytm, BHIM), Debit/Credit Cards & Net Banking.\n• **Active Coupons:** Checkout par **PULAAOO50** (₹50 off) ya **ZERO100** (₹100 off) use karein.\n• **Invoice & Refund:** Har booking par downloadable Tax Invoice milta hai. Kaam start na hone par 100% refund rule hai.`,
    quickPrompts: ['Book Reel Editing (₹500)', 'Order track kaise karun?']
  },
  {
    id: 'order_tracking',
    keywords: ['track', 'order', 'status', 'dashboard', 'delivery', 'kab milega', 'download', 'message', 'chat'],
    reply: () =>
      `Apna order track karne ke liye top bar me **Dashboard** par click karein 📦:\n\nWahan aap **7-Stage Order Lifecycle** (*Confirmed ➔ Brief Received ➔ In Progress ➔ Review ➔ Delivered ➔ Completed*), editor ke saath **Live Messages**, **Final Deliverable Download**, aur **Tax Invoice** sab dekh sakte hain!`,
    quickPrompts: ['Naya service book karna hai', 'Help chahiye']
  },
  {
    id: 'posting_and_growth',
    keywords: ['best time', 'posting time', 'kab post', 'grow', 'growth', 'view', 'views', 'follower', 'followers', 'viral', 'new', 'naya', 'start', 'zero', 'algorithm', 'consistency', 'hook formula', 'motivation', 'demotivated'],
    reply: (name) =>
      `Great question ${name}! 🌟 Creator growth ke 3 sabse practical rules:\n\n1️⃣ **First 3 Seconds Hook:** Video ke shuru me bold claim ya sawal rakho taaki viewer ruke.\n2️⃣ **Best Posting Time (India):** Morning **8:30–10:30 AM** ya Evening **6:00–9:00 PM**.\n3️⃣ **Quality + Strategy:** Boring pauses cut karo (**₹500 Reel Editing**) aur random post karne ke bajaye 30-day calendar follow karo (**₹999 Lifetime SMM**).\n\nAap apna **Niche** (jaise Tech, Fitness, Education, Lifestyle, Finance) batayein — main aapko abhi 3 viral reel ideas de deta hoon!`,
    suggestedServiceId: 'social-media-manager',
    quickPrompts: ['Mera niche Tech hai', 'Mera niche Fitness hai', 'Mera niche Lifestyle hai']
  }
];

export const chatWithAICoach = async (req, res) => {
  try {
    const { message, history = [], creator = null } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const raw = message.trim();
    const q = raw.toLowerCase();
    const creatorName = creator?.name ? creator.name.split(' ')[0] : 'Creator';

    // 0a. Safe basic math expression evaluator (e.g., "2 + 2", "150 * 4", "500/2")
    const mathMatch = q.match(/(\d+(?:\.\d+)?)\s*([+\-*/x×])\s*(\d+(?:\.\d+)?)/i);
    if (mathMatch && q.length <= 45) {
      const a = parseFloat(mathMatch[1]);
      const op = mathMatch[2].toLowerCase();
      const b = parseFloat(mathMatch[3]);
      let result = null;
      if (op === '+') result = a + b;
      else if (op === '-') result = a - b;
      else if (op === '*' || op === 'x' || op === '×') result = a * b;
      else if (op === '/') result = b !== 0 ? a / b : 'Undefined (0 se divide nahi ho sakta)';

      if (result !== null) {
        const formatted = typeof result === 'number' && !Number.isInteger(result) ? result.toFixed(2) : result;
        return res.json({
          success: true,
          reply: `**Answer:** \`${a} ${mathMatch[2]} ${b} = ${formatted}\` 🧮\n\nKoi aur calculation ya sawal ho toh poochho ${creatorName}!`,
          suggestedService: null,
          quickPrompts: ['Ek joke sunao', 'Daily routine tips do', 'Saari services dikhao']
        });
      }
    }

    // 0b. Current Date / Time in IST
    if (
      (q.includes('date') || q.includes('tarikh') || q.includes('taarikh') || q.includes('kaun sa din') || q.includes('time kya')) &&
      q.split(' ').length <= 8
    ) {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      const timeStr = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit'
      });
      return res.json({
        success: true,
        reply: `Abhi India (IST) me:\n• **Date:** ${dateStr} 📅\n• **Time:** ${timeStr} ⏰`,
        suggestedService: null,
        quickPrompts: ['Daily routine tips do', 'Aaj ke liye motivation do']
      });
    }

    // Optional: If GEMINI_API_KEY is configured, use real Gemini LLM
    const llmReply = await tryGeminiLLM(raw, history, creator);
    if (llmReply) {
      return res.json({
        success: true,
        reply: llmReply,
        suggestedService: null,
        quickPrompts: ['Book Reel Editing (₹500)', 'Get SMM Plan (₹999)', 'Explore Services']
      });
    }

    // Check conversation history for context (last AI topic & detected niche)
    const fullContextText = [...history.map(h => h.text), raw].join(' ');
    const detectedNiche = detectNiche(raw) || detectNiche(fullContextText);
    const lastAiMessage = [...history].reverse().find(h => h.sender === 'ai')?.text?.toLowerCase() || '';

    // 1. If user explicitly specifies or asks for creator ideas in a Niche
    const directNiche = detectNiche(raw);
    if (directNiche && (q.includes('niche') || q.includes('idea') || q.includes('script') || q.includes('topic') || q.includes('reel') || q.includes('channel'))) {
      const nicheObj = NICHE_IDEAS[directNiche];
      return res.json({
        success: true,
        reply:
          `Awesome! **${nicheObj.label}** niche India me bahut tezi se grow kar raha hai! 🔥\n\n` +
          `Aapke liye **3 High-Retention Reel Ideas:**\n${nicheObj.ideas.join('\n')}\n\n` +
          `Inme se koi ek shoot karke bhejo, hum **₹500 me pro edit** kar denge — ya **₹699 me 5 complete word-for-word scripts** le sakte ho!`,
        suggestedService: memoryStore.services.find(s => s.serviceId === 'content-scripting') || null,
        quickPrompts: ['Reel Editing (₹500) book karni hai', 'Content Scripting (₹699) dekho', 'Iske liye SEO tips do']
      });
    }

    // 2. Conversational Follow-ups ("haan", "aur batao", "detail me", "kaise book karun")
    const isFollowUp =
      ['haan', 'yes', 'ok', 'batao', 'aur batao', 'detail', 'explain', 'kaise', 'how', 'example'].some(w => q === w || q.startsWith(w + ' ')) &&
      q.split(' ').length <= 5;

    if (isFollowUp && lastAiMessage) {
      if (lastAiMessage.includes('reel editing') || lastAiMessage.includes('₹500')) {
        return res.json({
          success: true,
          reply:
            `Reel Editing book karne ke 3 simple steps hain:\n1. Niche **"Book Now"** button par click karein.\n2. Apna **Google Drive / Dropbox** raw footage link aur thode instructions daalein.\n3. UPI/Card se ₹500 pay karein (**PULAAOO50** coupon se ₹50 off!).\n\n24–48 hours me aapka edited reel Dashboard me ready mil jayega!`,
          suggestedService: memoryStore.services.find(s => s.serviceId === 'reel-editing') || null,
          quickPrompts: ['SMM ₹999 plan kya hai?', 'Order track kaise hoga?']
        });
      }
      if (lastAiMessage.includes('social media manager') || lastAiMessage.includes('₹999')) {
        return res.json({
          success: true,
          reply:
            `₹999 SMM Plan me aapko ek dedicated strategist aapka profile analyze karke **30-Day Custom Roadmap PDF** deta hai — jisme exact content pillars, posting schedule, bio fixes, aur 50 viral hooks hote hain.\n\nSabse acchi baat: ye **One-Time Payment** hai, har mahine paise nahi katenge!`,
          suggestedService: memoryStore.services.find(s => s.serviceId === 'social-media-manager') || null,
          quickPrompts: ['Book SMM (₹999)', 'Reel Editing (₹500) bhi chahiye']
        });
      }
      if (detectedNiche) {
        const nicheObj = NICHE_IDEAS[detectedNiche];
        return res.json({
          success: true,
          reply: `Aapke **${nicheObj.label}** niche ke liye ek pro tip: Har video me pehle 3 second me problem batao, aur end me "Save kar lo" CTA do. Aap chahein toh humari team se 5 custom scripts (₹699) banwa sakte hain!`,
          suggestedService: memoryStore.services.find(s => s.serviceId === 'content-scripting') || null,
          quickPrompts: ['Book Scripting (₹699)', 'Reel Editing (₹500)']
        });
      }
    }

    // 3. Run Custom Trained Neural Network Model (Pulaaoo-Hinglish-MLP-v1)
    const prediction = predictWithTrainedModel(raw, creatorName);
    const suggestedService = prediction.suggestedServiceId
      ? memoryStore.services.find(s => s.serviceId === prediction.suggestedServiceId) || null
      : null;

    return res.json({
      success: true,
      reply: prediction.reply,
      suggestedService,
      quickPrompts: prediction.quickPrompts,
      modelInfo: {
        name: prediction.modelName,
        intent: prediction.intent,
        confidence: prediction.confidence
      }
    });
  } catch (err) {
    console.error('AI Coach Error:', err);
    return res.status(500).json({ success: false, message: 'AI Coach is taking a quick break. Please try again.' });
  }
};
