/**
 * PULAA∞ - Interactive Application Engine
 * Marketing Partner for Creators & Influencers
 * Color Theme: Purple (#1D0233) + Lime (#B8F500) + White (#FFFFFF)
 */

document.addEventListener('DOMContentLoaded', () => {
  initBeforeAfterSlider();
  initShootConfigurator();
  initScopeCalculator();
  initTalentFilter();
  initVideoMockup();
  initFaqAccordion();
  initModals();
  initMobileMenu();
});

/* ==========================================================================
   1. BEFORE / AFTER COMPARISON SLIDER
   ========================================================================== */
function initBeforeAfterSlider() {
  const container = document.getElementById('baSliderContainer');
  const afterLayer = document.getElementById('baAfterLayer');
  const handle = document.getElementById('baHandle');
  if (!container || !afterLayer || !handle) return;

  let isDragging = false;

  const updateSlider = (clientX) => {
    const rect = container.getBoundingClientRect();
    let x = clientX - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    const percentage = (x / rect.width) * 100;

    afterLayer.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    handle.style.left = `${percentage}%`;
  };

  const onStart = (e) => {
    isDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    updateSlider(clientX);
  };

  const onMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    updateSlider(clientX);
  };

  const onEnd = () => {
    isDragging = false;
  };

  container.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);

  container.addEventListener('touchstart', onStart, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onEnd);
}

/* ==========================================================================
   2. VIDEO REEL RETENTION & TIMELINE SIMULATOR
   ========================================================================== */
function initVideoMockup() {
  const playBtn = document.getElementById('videoPlayBtn');
  const playIcon = document.getElementById('videoPlayIcon');
  const statusBadge = document.getElementById('videoStatusBadge');
  const retentionNodes = document.querySelectorAll('.retention-node');
  const hookDetailText = document.getElementById('hookDetailText');

  let isPlaying = false;
  let animTimer = null;
  let progress = 12;

  const timelineNotes = {
    '0': '⚡ 0:00 - 0:03s Hook: Visual pattern interrupt + 3-frame punch-in cut keeps 82% past first swipe.',
    '1': '🎵 0:08s Sound Design Drop: Custom bass whoosh + kinetic typography accentuating the core punchline.',
    '2': '🔥 0:17s Retention Spike: Dynamic B-roll overlay + zoom transition eliminates audience drop-off.',
    '3': '🔄 0:28s Seamless Loop: Ending sentence connects directly back into opening hook sentence for 130% replay rate.'
  };

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        playIcon.setAttribute('data-lucide', 'pause');
        statusBadge.textContent = '● LIVE SIMULATION PLAYING';
        statusBadge.className = 'badge-lime text-[11px] font-mono tracking-wider';
        showToast('▶ Video preview playing: High-retention pacing active');
        startSimLoop();
      } else {
        playIcon.setAttribute('data-lucide', 'play');
        statusBadge.textContent = '⏸ PAUSED';
        statusBadge.className = 'badge-purple text-[11px] font-mono tracking-wider';
        clearInterval(animTimer);
      }
      lucide.createIcons();
    });
  }

  function startSimLoop() {
    clearInterval(animTimer);
    animTimer = setInterval(() => {
      progress = (progress + 1) % 100;
      const progressBar = document.getElementById('videoProgressBar');
      if (progressBar) progressBar.style.width = `${progress}%`;
    }, 120);
  }

  retentionNodes.forEach(node => {
    node.addEventListener('click', () => {
      retentionNodes.forEach(n => n.classList.remove('active-node', 'border-lime', 'bg-[#3A0A64]'));
      node.classList.add('active-node', 'border-lime', 'bg-[#3A0A64]');
      const point = node.getAttribute('data-point');
      if (hookDetailText && timelineNotes[point]) {
        hookDetailText.innerHTML = timelineNotes[point];
      }
    });
  });
}

/* ==========================================================================
   3. SHOOT CONFIGURATOR (Book A Shoot)
   ========================================================================== */
function initShootConfigurator() {
  const citySelect = document.getElementById('shootCity');
  const typeSelect = document.getElementById('shootType');
  const gearChecks = document.querySelectorAll('.shoot-gear-check');
  const daysRange = document.getElementById('shootDays');
  const daysDisplay = document.getElementById('shootDaysVal');
  const costDisplay = document.getElementById('shootEstimatedCost');
  const crewBadge = document.getElementById('shootCrewBadge');
  const bookShootBtn = document.getElementById('bookShootBtn');

  function calculateShoot() {
    if (!citySelect || !typeSelect || !daysRange || !costDisplay) return;

    let baseDayRate = 22000; // Base rate for professional 4K shoot setup
    const shootType = typeSelect.value;
    if (shootType === 'podcast') baseDayRate = 28000;
    if (shootType === 'cinematic') baseDayRate = 35000;
    if (shootType === 'brand') baseDayRate = 45000;

    let gearAddon = 0;
    gearChecks.forEach(ch => {
      if (ch.checked) gearAddon += parseInt(ch.dataset.price || '0', 10);
    });

    const days = parseInt(daysRange.value, 10);
    if (daysDisplay) daysDisplay.textContent = `${days} ${days === 1 ? 'Day' : 'Days'}`;

    const totalCost = (baseDayRate + gearAddon) * days;
    costDisplay.textContent = `₹${totalCost.toLocaleString('en-IN')}`;

    if (crewBadge) {
      if (shootType === 'podcast') {
        crewBadge.textContent = '🎙 3-Person Crew: Multi-Cam DP + Audio Engineer + Light Tech';
      } else if (shootType === 'cinematic') {
        crewBadge.textContent = '🎥 4-Person Cinema Crew: Director of Photography + Gaffer + Sound + Assist';
      } else if (shootType === 'brand') {
        crewBadge.textContent = '⭐ 5-Person Elite Crew: Director + Lead DP + Gaffer + Sound + Stylist';
      } else {
        crewBadge.textContent = '🎬 2-Person Stealth Unit: Lead Shooter + Audio / Lighting Tech';
      }
    }
  }

  if (citySelect) citySelect.addEventListener('change', calculateShoot);
  if (typeSelect) typeSelect.addEventListener('change', calculateShoot);
  if (daysRange) daysRange.addEventListener('input', calculateShoot);
  gearChecks.forEach(ch => ch.addEventListener('change', calculateShoot));

  if (bookShootBtn) {
    bookShootBtn.addEventListener('click', () => {
      const city = citySelect ? citySelect.options[citySelect.selectedIndex].text : 'Mumbai';
      const type = typeSelect ? typeSelect.options[typeSelect.selectedIndex].text : 'Studio Shoot';
      const days = daysRange ? daysRange.value : '1';
      const cost = costDisplay ? costDisplay.textContent : '₹25,000';

      openBookingModal({
        service: 'shoot',
        prefillNotes: `Requesting ${type} in ${city} for ${days} Day(s). Estimated Scope: ${cost}.`
      });
    });
  }

  calculateShoot();
}

/* ==========================================================================
   4. SMM TALENT FILTER & ROSTER
   ========================================================================== */
function initTalentFilter() {
  const filterBtns = document.querySelectorAll('.talent-filter-btn');
  const talentCards = document.querySelectorAll('.talent-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-lime', 'text-[#140124]', 'active-filter');
        b.classList.add('bg-[#260542]', 'text-white');
      });
      btn.classList.add('bg-lime', 'text-[#140124]', 'active-filter');
      btn.classList.remove('bg-[#260542]', 'text-white');

      const filter = btn.getAttribute('data-filter');

      talentCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'block';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  // Schedule Interview buttons
  document.querySelectorAll('.interview-smm-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const smmName = btn.getAttribute('data-name') || 'Social Media Strategist';
      openBookingModal({
        service: 'smm',
        prefillNotes: `I want to interview ${smmName} for my creator channel.`
      });
    });
  });
}

/* ==========================================================================
   5. CUSTOM SCOPE & RETAINER CALCULATOR
   ========================================================================== */
function initScopeCalculator() {
  const reelsSlider = document.getElementById('calcReels');
  const longFormSlider = document.getElementById('calcLongForm');
  const shootsSlider = document.getElementById('calcShoots');
  const smmSelect = document.getElementById('calcSmm');

  const reelsVal = document.getElementById('calcReelsVal');
  const longFormVal = document.getElementById('calcLongFormVal');
  const shootsVal = document.getElementById('calcShootsVal');

  const monthlyPriceEl = document.getElementById('calcMonthlyTotal');
  const monthlyPriceUsdEl = document.getElementById('calcMonthlyUsd');
  const viewsCapacityEl = document.getElementById('calcViewsCapacity');
  const slaEl = document.getElementById('calcSlaBadge');
  const whatsappLockBtn = document.getElementById('calcWhatsappBtn');

  function updateCalculator() {
    if (!reelsSlider || !longFormSlider || !shootsSlider || !smmSelect) return;

    const reels = parseInt(reelsSlider.value, 10);
    const longForm = parseInt(longFormSlider.value, 10);
    const shoots = parseInt(shootsSlider.value, 10);
    const smmTier = smmSelect.value;

    if (reelsVal) reelsVal.textContent = `${reels} Reels / Shorts`;
    if (longFormVal) longFormVal.textContent = `${longForm} Videos`;
    if (shootsVal) shootsVal.textContent = `${shoots} Production Day${shoots === 1 ? '' : 's'}`;

    // Pricing Matrix (Human-crafted premium influencer pricing)
    let totalInr = 0;
    totalInr += reels * 2800;          // ₹2,800 per high-retention reel cut
    totalInr += longForm * 8500;       // ₹8,500 per full YouTube/podcast cinema edit
    totalInr += shoots * 25000;        // ₹25,000 per full crew production day

    if (smmTier === 'half') {
      totalInr += 22000;
    } else if (smmTier === 'dedicated') {
      totalInr += 45000;
    } else if (smmTier === 'growth-lead') {
      totalInr += 75000;
    }

    // Capacity & SLA logic
    const baseViewsMin = (reels * 85000) + (longForm * 40000);
    const baseViewsMax = (reels * 350000) + (longForm * 180000);
    const formattedViews = `${(baseViewsMin / 1000000).toFixed(1)}M - ${(baseViewsMax / 1000000).toFixed(1)}M Views`;

    if (viewsCapacityEl) viewsCapacityEl.textContent = formattedViews;
    if (monthlyPriceEl) monthlyPriceEl.textContent = `₹${totalInr.toLocaleString('en-IN')}`;

    // USD approximate
    const usdEquiv = Math.round(totalInr / 86);
    if (monthlyPriceUsdEl) monthlyPriceUsdEl.textContent = `~ $${usdEquiv.toLocaleString('en-US')} USD / mo`;

    if (slaEl) {
      if (reels > 16 || longForm > 4) {
        slaEl.textContent = '⚡ Dedicated 24H Turnaround Pod (2 Editors + 1 Lead)';
      } else {
        slaEl.textContent = '⚡ Guaranteed 48H First Cut Turnaround';
      }
    }

    if (whatsappLockBtn) {
      const waText = encodeURIComponent(
        `Hi PULAA∞ team! I just built a custom Creator Scope on your website:\n` +
        `• ${reels} Viral Reels/Shorts\n` +
        `• ${longForm} Long-form Videos\n` +
        `• ${shoots} Production Shoot Days\n` +
        `• SMM Level: ${smmSelect.options[smmSelect.selectedIndex].text}\n` +
        `Estimated Retainer: ₹${totalInr.toLocaleString('en-IN')} / mo.\n` +
        `Can we jump on a discovery call?`
      );
      whatsappLockBtn.href = `https://wa.me/919876543210?text=${waText}`;
    }
  }

  if (reelsSlider) reelsSlider.addEventListener('input', updateCalculator);
  if (longFormSlider) longFormSlider.addEventListener('input', updateCalculator);
  if (shootsSlider) shootsSlider.addEventListener('input', updateCalculator);
  if (smmSelect) smmSelect.addEventListener('change', updateCalculator);

  updateCalculator();
}

/* ==========================================================================
   6. MODAL & INTAKE SYSTEM
   ========================================================================== */
function initModals() {
  const modalBackdrop = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const modalForm = document.getElementById('creatorIntakeForm');

  // Trigger buttons with [data-open-modal]
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || 'all';
      openBookingModal({ service });
    });
  });

  if (closeBtn && modalBackdrop) {
    closeBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
    });

    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        modalBackdrop.classList.remove('active');
      }
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('intakeName').value;
      const handle = document.getElementById('intakeHandle').value;
      const service = document.getElementById('intakeService').value;
      const message = document.getElementById('intakeMessage').value;

      // Simulate instantaneous creator dispatch
      if (modalBackdrop) modalBackdrop.classList.remove('active');
      modalForm.reset();

      showToast(`🔥 Brief received for ${handle}! Our creative director will ping you on WhatsApp.`);

      // Optional redirect to WhatsApp with pre-composed query
      setTimeout(() => {
        const waMsg = encodeURIComponent(
          `Hi PULAA∞! I am ${name} (${handle}). I want to discuss: ${service}.\nNotes: ${message}`
        );
        window.open(`https://wa.me/919876543210?text=${waMsg}`, '_blank');
      }, 900);
    });
  }
}

function openBookingModal(options = {}) {
  const modalBackdrop = document.getElementById('bookingModal');
  const serviceSelect = document.getElementById('intakeService');
  const messageInput = document.getElementById('intakeMessage');

  if (options.service && serviceSelect) {
    serviceSelect.value = options.service;
  }
  if (options.prefillNotes && messageInput) {
    messageInput.value = options.prefillNotes;
  }

  if (modalBackdrop) {
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

window.closeBookingModal = function() {
  const modalBackdrop = document.getElementById('bookingModal');
  if (modalBackdrop) {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
};

/* ==========================================================================
   7. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (question && answer) {
      question.addEventListener('click', () => {
        const isOpen = !answer.classList.contains('hidden');

        // Close all
        document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
        document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');

        if (!isOpen) {
          answer.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });
}

/* ==========================================================================
   8. MOBILE NAVIGATION & TOAST
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileNavMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

function showToast(message) {
  let toast = document.getElementById('pulaaToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'pulaaToast';
    toast.className = 'pulaa-toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div class="w-2.5 h-2.5 rounded-full bg-[#B8F500] animate-ping"></div>
    <span class="text-sm font-semibold">${message}</span>
  `;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4200);
}

// Global helper for free sample trial
window.requestFreeSample = function() {
  openBookingModal({
    service: 'editing',
    prefillNotes: 'Claiming 1 Free 15-Second Retention Hook Cut for my channel/handle.'
  });
};
