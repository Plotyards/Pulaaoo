import React, { useState, useEffect } from 'react';
import { Video, Calendar, ShieldCheck, Check } from 'lucide-react';
import { calculateShootAPI } from '../services/api';

const GEAR_OPTIONS = [
  { id: 'fx3', name: 'Dual Sony FX3 4K Kit', pricePerDay: 4000, defaultChecked: true },
  { id: 'aputure', name: 'Aputure Studio Lighting Kit', pricePerDay: 3000, defaultChecked: true },
  { id: 'drone', name: 'FPV 4K Drone Operator', pricePerDay: 5000, defaultChecked: false },
  { id: 'prompter', name: '17" Cinema Teleprompter & Tech', pricePerDay: 3500, defaultChecked: false }
];

export default function ShootConfigurator({ onOpenModal }) {
  const [city, setCity] = useState('mumbai');
  const [shootType, setShootType] = useState('cinematic');
  const [selectedGear, setSelectedGear] = useState(['fx3', 'aputure']);
  const [days, setDays] = useState(1);
  const [estimatedCost, setEstimatedCost] = useState(42000);
  const [crewBadge, setCrewBadge] = useState('🎥 4-Person Cinema Crew: Director of Photography + Gaffer + Sound + Assist');

  useEffect(() => {
    // Calculate via API or client calculation
    let baseDayRate = 35000;
    if (shootType === 'podcast') baseDayRate = 28000;
    if (shootType === 'brand') baseDayRate = 45000;
    if (shootType === 'vlog') baseDayRate = 22000;

    let gearAddonTotal = 0;
    const gearPayload = [];
    GEAR_OPTIONS.forEach(g => {
      if (selectedGear.includes(g.id)) {
        gearAddonTotal += g.pricePerDay;
        gearPayload.push(g);
      }
    });

    const total = (baseDayRate + gearAddonTotal) * days;
    setEstimatedCost(total);

    if (shootType === 'podcast') {
      setCrewBadge('🎙 3-Person Crew: Multi-Cam DP + Audio Engineer + Light Tech');
    } else if (shootType === 'brand') {
      setCrewBadge('⭐ 5-Person Elite Crew: Director + Lead DP + Gaffer + Sound + Stylist');
    } else if (shootType === 'vlog') {
      setCrewBadge('🎬 2-Person Stealth Unit: Lead Shooter + Audio / Lighting Tech');
    } else {
      setCrewBadge('🎥 4-Person Cinema Crew: Director of Photography + Gaffer + Sound + Assist');
    }

    // Try API calculation in background
    calculateShootAPI({ shootType, days, gearAddons: gearPayload }).then(res => {
      if (res && res.data) {
        setEstimatedCost(res.data.estimatedCost);
        setCrewBadge(res.data.crewDetails);
      }
    });
  }, [city, shootType, selectedGear, days]);

  const toggleGear = (id) => {
    setSelectedGear(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleBookClick = () => {
    const cityLabels = {
      mumbai: 'Mumbai Hub',
      delhi: 'Delhi - NCR Hub',
      bangalore: 'Bengaluru Hub',
      hyderabad: 'Hyderabad Hub',
      goa: 'Goa Villa Hub',
      dubai: 'Dubai Unit'
    };

    const typeLabels = {
      cinematic: 'Creator Masterclass / Talking Head',
      podcast: 'Multi-Cam Podcast Studio',
      brand: 'D2C Commercial / Brand Campaign',
      vlog: 'Cinematic Lifestyle Vlog'
    };

    onOpenModal({
      service: 'shoot',
      prefillNotes: `Requesting ${typeLabels[shootType] || shootType} in ${cityLabels[city] || city} for ${days} Day(s). Estimated Scope: ₹${estimatedCost.toLocaleString('en-IN')}.`
    });
  };

  return (
    <section id="video-shoots" className="py-24 bg-[#170129] border-y border-[#450F73]/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold uppercase mb-3">
            <Video className="w-3.5 h-3.5" /> Service 02 • Production & On-Location Shoots
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Don't Just Record On An iPhone. <br />
            <span className="text-gradient-lime">We Bring The Cinema Crew To Your Door.</span>
          </h2>
          <p className="mt-4 text-[#D4C3EC] text-base leading-relaxed">
            Need to record a high-end podcast in Mumbai? A luxury brand campaign in Delhi? Or a multi-day YouTube vlog in Bangalore or Dubai? 
            PULAA∞ provides seasoned Directors of Photography, cinema 4K cameras, lighting gaffers, and wireless multi-track audio.
          </p>
        </div>

        {/* Two-Column Grid: Interactive Configurator + Inventory Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Shoot Configurator Card (7 Cols) */}
          <div className="lg:col-span-7 pulaa-card p-6 sm:p-8 border-[#5E189B]">
            
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#450F73]">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Book A Production Shoot</h3>
                <p className="text-xs font-mono text-[#9E88BD]">Customized on-location crew deployment</p>
              </div>
              <span className="badge-lime text-[11px] font-mono">
                INSTANT ESTIMATOR
              </span>
            </div>

            <div className="space-y-6">
              
              {/* Step 1: City Selection */}
              <div>
                <label className="block text-xs font-mono text-[#D4C3EC] font-semibold mb-2 uppercase tracking-wider">
                  1. Select Shoot Location / City:
                </label>
                <select 
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#260542] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white font-semibold focus:outline-none focus:border-[#B8F500]"
                >
                  <option value="mumbai">📍 Mumbai (Andheri Studio / On-Location)</option>
                  <option value="delhi">📍 Delhi - NCR (Gurgaon / Noida Hub)</option>
                  <option value="bangalore">📍 Bengaluru (Koramangala / Indiranagar)</option>
                  <option value="hyderabad">📍 Hyderabad (Jubilee Hills / Hitec City)</option>
                  <option value="goa">📍 Goa (Creator Villa / Beach Productions)</option>
                  <option value="dubai">📍 Dubai, UAE (Downtown / Marina On-Location)</option>
                </select>
              </div>

              {/* Step 2: Shoot Type */}
              <div>
                <label className="block text-xs font-mono text-[#D4C3EC] font-semibold mb-2 uppercase tracking-wider">
                  2. Select Production Format:
                </label>
                <select 
                  value={shootType}
                  onChange={(e) => setShootType(e.target.value)}
                  className="w-full bg-[#260542] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white font-semibold focus:outline-none focus:border-[#B8F500]"
                >
                  <option value="cinematic">🎥 Talking Head / Creator Masterclass (1-2 Cams + Pro Teleprompter)</option>
                  <option value="podcast">🎙 Multi-Cam Podcast Studio Setup (3x 4K Cams + Rode/Shure Mics)</option>
                  <option value="brand">⭐ D2C Commercial / High-Fashion Brand Shoot</option>
                  <option value="vlog">🏃 Run-and-Gun Cinematic Vlog / Lifestyle On-Location</option>
                </select>
              </div>

              {/* Step 3: Gear Package Add-ons */}
              <div>
                <label className="block text-xs font-mono text-[#D4C3EC] font-semibold mb-2 uppercase tracking-wider">
                  3. Choose Cinema Equipment Add-ons:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {GEAR_OPTIONS.map(gear => (
                    <label 
                      key={gear.id}
                      onClick={() => toggleGear(gear.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        selectedGear.includes(gear.id) 
                          ? 'bg-[#2F0752] border-[#B8F500]' 
                          : 'bg-[#260542] border-[#450F73] hover:border-[#B8F500]'
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={selectedGear.includes(gear.id)}
                        onChange={() => {}}
                        className="accent-[#B8F500] w-4 h-4 rounded cursor-pointer"
                      />
                      <span className="text-white font-medium">
                        {gear.name} 
                        <span className="text-[#B8F500] block text-[10px]">+₹{gear.pricePerDay.toLocaleString('en-IN')}/day</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 4: Duration Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-mono text-[#D4C3EC] font-semibold uppercase tracking-wider">
                    4. Number of Production Days:
                  </label>
                  <span className="text-sm font-mono font-bold text-[#B8F500]">
                    {days} {days === 1 ? 'Day' : 'Days'}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="7" 
                  value={days} 
                  step="1"
                  onChange={(e) => setDays(parseInt(e.target.value, 10))}
                />
                <div className="flex justify-between text-[10px] font-mono text-[#9E88BD] mt-1.5">
                  <span>1 Day (Sprint)</span>
                  <span>3 Days</span>
                  <span>7 Days (Series / Course)</span>
                </div>
              </div>

              {/* Calculated Quote Summary Box */}
              <div className="p-5 rounded-2xl bg-[#140124] border border-[#5E189B] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-mono text-[#9E88BD]">ESTIMATED COMPLETE SHOOT INVESTMENT</div>
                  <div className="font-display font-extrabold text-3xl text-[#B8F500]">
                    ₹{estimatedCost.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] font-mono text-[#D4C3EC] mt-0.5">
                    {crewBadge}
                  </div>
                </div>

                <button 
                  onClick={handleBookClick}
                  className="btn-primary w-full sm:w-auto text-sm py-3.5 px-6 font-bold whitespace-nowrap"
                >
                  Reserve Crew Slot <Calendar className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* Gear & Crew Standards Deck (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="pulaa-card p-6">
              <h4 className="font-display font-bold text-lg text-white mb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#B8F500]" /> Our Zero-Friction Shoot Promise
              </h4>
              <ul className="space-y-3 text-xs text-[#D4C3EC]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8F500] shrink-0 mt-0.5" />
                  <span><strong>Turnkey Crew:</strong> You don't manage cables or mic levels. We set up, test lighting, and hand you the mic.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8F500] shrink-0 mt-0.5" />
                  <span><strong>Instant Cloud Offload:</strong> Raw 4K footage synced same-night to secure high-speed drives or cloud vault.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8F500] shrink-0 mt-0.5" />
                  <span><strong>Pre-Shoot Script Briefing:</strong> We review your content calendar before arriving so framing matches editing hooks.</span>
                </li>
              </ul>
            </div>

            {/* Featured Camera Equipment Spec Cards */}
            <div className="pulaa-card p-6 bg-[#21043C]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[#B8F500]">STANDARD INVENTORY</span>
                <span className="text-[11px] font-mono text-[#9E88BD]">OWNED & MAINTAINED</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#140124] border border-[#450F73]">
                  <div className="font-bold text-white mb-0.5">Sony FX3 / FX6</div>
                  <div className="text-[10px] text-[#D4C3EC]">Full-Frame Cinema 4K 120p</div>
                </div>
                <div className="p-3 rounded-xl bg-[#140124] border border-[#450F73]">
                  <div className="font-bold text-white mb-0.5">Sony G Master</div>
                  <div className="text-[10px] text-[#D4C3EC]">24-70mm & 50mm f/1.2 primes</div>
                </div>
                <div className="p-3 rounded-xl bg-[#140124] border border-[#450F73]">
                  <div className="font-bold text-white mb-0.5">Aputure 600d Pro</div>
                  <div className="text-[10px] text-[#D4C3EC]">Cinema Diffusion Softboxes</div>
                </div>
                <div className="p-3 rounded-xl bg-[#140124] border border-[#450F73]">
                  <div className="font-bold text-white mb-0.5">Sennheiser MKH416</div>
                  <div className="text-[10px] text-[#D4C3EC]">Broadcast Studio Shotgun & Lavs</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#450F73] flex items-center justify-between">
                <span className="text-xs text-[#D4C3EC]">Have a custom shoot requirement?</span>
                <button 
                  onClick={() => onOpenModal({ service: 'shoot', prefillNotes: 'Custom production inquiry: multi-city or studio space required.' })}
                  className="btn-outline-lime text-xs py-1.5 px-3"
                >
                  Talk to Producer
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
