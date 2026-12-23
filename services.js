/* =========================================================
   MODULE 4: DOMAIN SERVICES (City Hub, Leaderboard, Map, etc.)
   ========================================================= */
const Services = {
  mapInstance: null,
  mapMarkers: [],

  CITY_CORPS: [
    { code: 'DNCC', nameBn: 'ঢাকা উত্তর (DNCC)', nameEn: 'Dhaka North (DNCC)', officeBn: 'গুলশান-২ নগর ভবন, জোন ১–১০ (সবার ঢাকা)', officeEn: 'Gulshan-2 Nagar Bhaban, Zones 1–10 (Shobar Dhaka)', helpline: '16106', portal: 'https://dncc.gov.bd', wards: '54 Wards' },
    { code: 'DSCC', nameBn: 'ঢাকা দক্ষিণ (DSCC)', nameEn: 'Dhaka South (DSCC)', officeBn: 'ফুলবাড়িয়া নগর ভবন, জোন ১–১০', officeEn: 'Fulbaria Nagar Bhaban, Zones 1–10', helpline: '09611000999', portal: 'https://dscc.gov.bd', wards: '75 Wards' },
    { code: 'CCC', nameBn: 'চট্টগ্রাম (CCC)', nameEn: 'Chattogram (CCC)', officeBn: 'টাইগারপাস নগর ভবন, চট্টগ্রাম', officeEn: 'Tigerpass Nagar Bhaban, Chattogram', helpline: '16104', portal: 'https://ccc.org.bd', wards: '41 Wards' },
    { code: 'KCC', nameBn: 'খুলনা (KCC)', nameEn: 'Khulna (KCC)', officeBn: 'নগর ভবন, খুলনা', officeEn: 'Nagar Bhaban, Khulna', helpline: '041-720171', portal: 'https://khulnacity.org', wards: '31 Wards' },
    { code: 'RCC', nameBn: 'রাজশাহী (RCC)', nameEn: 'Rajshahi (RCC)', officeBn: 'নগর ভবন, গ্রীনপ্লাজা, রাজশাহী', officeEn: 'Nagar Bhaban, Green Plaza, Rajshahi', helpline: '0721-772111', portal: 'https://erajshahi.portal.gov.bd', wards: '30 Wards' },
    { code: 'SCC', nameBn: 'সিলেট (SCC)', nameEn: 'Sylhet (SCC)', officeBn: 'নগর ভবন, বন্দরবাজার, সিলেট', officeEn: 'Nagar Bhaban, Bandarbazar, Sylhet', helpline: '0821-716011', portal: 'https://scc.gov.bd', wards: '42 Wards' },
    { code: 'BCC', nameBn: 'বরিশাল (BCC)', nameEn: 'Barishal (BCC)', officeBn: 'নগর ভবন, বরিশাল', officeEn: 'Nagar Bhaban, Barishal', helpline: '0431-2177500', portal: 'https://barisalcity.gov.bd', wards: '30 Wards' },
    { code: 'RpCC', nameBn: 'রংপুর (RpCC)', nameEn: 'Rangpur (RpCC)', officeBn: 'নগর ভবন, রংপুর', officeEn: 'Nagar Bhaban, Rangpur', helpline: '0521-63060', portal: 'https://rpcc.gov.bd', wards: '33 Wards' },
    { code: 'COCC', nameBn: 'কুমিল্লা (COCC)', nameEn: 'Cumilla (COCC)', officeBn: 'নগর ভবন, কান্দিরপাড়, কুমিল্লা', officeEn: 'Nagar Bhaban, Kandirpar, Cumilla', helpline: '081-76400', portal: 'https://cocc.gov.bd', wards: '27 Wards' },
    { code: 'NCC', nameBn: 'নারায়ণগঞ্জ (NCC)', nameEn: 'Narayanganj (NCC)', officeBn: 'নগর ভবন, নারায়ণগঞ্জ', officeEn: 'Nagar Bhaban, Narayanganj', helpline: '02-7648400', portal: 'https://ncc.gov.bd', wards: '27 Wards' },
    { code: 'GCC', nameBn: 'গাজীপুর (GCC)', nameEn: 'Gazipur (GCC)', officeBn: 'নগর ভবন, গাজীপুর', officeEn: 'Nagar Bhaban, Gazipur', helpline: '02-49270011', portal: 'https://gcc.gov.bd', wards: '57 Wards' },
    { code: 'MCC', nameBn: 'ময়মনসিংহ (MCC)', nameEn: 'Mymensingh (MCC)', officeBn: 'নগর ভবন, ময়মনসিংহ', officeEn: 'Nagar Bhaban, Mymensingh', helpline: '091-66400', portal: 'https://mcc.gov.bd', wards: '33 Wards' }
  ],

  DIVISIONS_DISTRICTS: {
    'ঢাকা / Dhaka': ['ঢাকা (সাভার/আশুলিয়া)', 'গাজীপুর', 'নারায়ণগঞ্জ', 'টাঙ্গাইল', 'নরসিংদী', 'মানিকগঞ্জ', 'মুন্সীগঞ্জ', 'কিশোরগঞ্জ', 'ফরিদপুর', 'গোপালগঞ্জ', 'মাদারীপুর', 'রাজবাড়ী', 'শরীয়তপুর'],
    'চট্টগ্রাম / Chattogram': ['চট্টগ্রাম', 'কক্সবাজার', 'কুমিল্লা', 'ব্রাহ্মণবাড়িয়া', 'চাঁদপুর', 'ফেনী', 'লক্ষ্মীপুর', 'নোয়াখালী', 'বান্দরবান', 'খাগড়াছড়ি', 'রাঙ্গামাটি'],
    'রাজশাহী / Rajshahi': ['রাজশাহী', 'বগুড়া', 'পাবনা', 'সিরাজগঞ্জ', 'নাটোর', 'নওগাঁ', 'চাঁপাইনবাবগঞ্জ', 'জয়পুরহাট'],
    'খুলনা / Khulna': ['খুলনা', 'যশোর', 'সাতক্ষীরা', 'বাগেরহাট', 'কুষ্টিয়া', 'চুয়াডাঙ্গা', 'ঝিনাইদহ', 'মাগুরা', 'মেহেরপুর', 'নড়াইল'],
    'সিলেট / Sylhet': ['সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ'],
    'বরিশাল / Barishal': ['বরিশাল', 'ভোলা', 'পটুয়াখালী', 'পিরোজপুর', 'বরগুনা', 'ঝালকাঠি'],
    'রংপুর / Rangpur': ['রংপুর', 'দিনাজপুর', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়', 'ঠাকুরগাঁও'],
    'ময়মনসিংহ / Mymensingh': ['ময়মনসিংহ', 'জামালপুর', 'নেত্রকোণা', 'শেরপুর']
  },

  // --- CIVIC TIER & LEADERBOARD ENGINE ---
  getTierInfo(pts) {
    const isBn = Store.state.lang === 'bn';
    if (pts >= 400) return { name: isBn ? 'নগর নায়ক' : 'Civic Hero', next: null, nextPts: 500, pct: 100 };
    if (pts >= 300) return { name: isBn ? 'জনদরদী' : 'Community Champion', next: isBn ? 'নগর নায়ক' : 'Civic Hero', nextPts: 400, pct: Math.round(((pts - 300) / 100) * 100) };
    if (pts >= 150) return { name: isBn ? 'সমাজসেবক' : 'Active Contributor', next: isBn ? 'জনদরদী' : 'Community Champion', nextPts: 300, pct: Math.round(((pts - 150) / 150) * 100) };
    return { name: isBn ? 'সচেতন নাগরিক' : 'Aware Citizen', next: isBn ? 'সমাজসেবক' : 'Active Contributor', nextPts: 150, pct: Math.round((pts / 150) * 100) };
  },

  renderLeaderboard() {
    const isBn = Store.state.lang === 'bn';
    const period = document.getElementById('lbPeriodFilter')?.value || 'monthly';
    const distFilter = document.getElementById('lbDistrictFilter')?.value || 'ALL';
    const scoreKey = period === 'monthly' ? 'monthlyPoints' : 'points';

    const allSorted = [...Store.state.users].sort((a, b) => b[scoreKey] - a[scoreKey]);
    const me = Store.getCurrentUser();
    const guestBtn = document.getElementById('lbGuestLoginBtn');

    // Personal Banner
    if (me) {
      const myRank = allSorted.findIndex(u => u.id === me.id) + 1;
      const myTier = this.getTierInfo(me.points);
      document.getElementById('lbUserAvatar').textContent = (me.name || '?').charAt(0);
      document.getElementById('lbUserName').textContent = me.name;
      document.getElementById('lbUserTierBadge').textContent = myTier.name;
      document.getElementById('lbUserRank').textContent = myRank > 0 ? `#${myRank}` : '—';
      document.getElementById('lbUserStreak').textContent = isBn ? `${me.streak} দিন সক্রিয়` : `${me.streak}-Day Streak`;
      document.getElementById('lbUserTotalPts').textContent = me.points;
      document.getElementById('lbTierCurrentLabel').textContent = myTier.name;
      document.getElementById('lbTierNextLabel').textContent = myTier.next
        ? (isBn ? `পরবর্তী ধাপ: ${myTier.next} (${myTier.nextPts} পয়েন্ট)` : `Next Tier: ${myTier.next} (${myTier.nextPts} pts)`)
        : (isBn ? 'সর্বোচ্চ ধাপ অর্জিত!' : 'Top Tier Achieved!');
      document.getElementById('lbTierProgressBar').style.width = `${Math.min(100, Math.max(8, myTier.pct))}%`;
      if (guestBtn) guestBtn.classList.add('hidden');
    } else {
      document.getElementById('lbUserAvatar').textContent = '?';
      document.getElementById('lbUserName').textContent = isBn ? 'অতিথি নাগরিক' : 'Guest Citizen';
      document.getElementById('lbUserTierBadge').textContent = isBn ? 'লগইন করুন' : 'Not Signed In';
      document.getElementById('lbUserRank').textContent = '—';
      document.getElementById('lbUserStreak').textContent = '—';
      document.getElementById('lbUserTotalPts').textContent = '0';
      document.getElementById('lbTierCurrentLabel').textContent = isBn ? 'অতিথি' : 'Guest';
      document.getElementById('lbTierNextLabel').textContent = isBn ? 'আপনার র‍্যাংক ও পয়েন্ট দেখতে লগইন করুন' : 'Sign in to view your rank & points';
      document.getElementById('lbTierProgressBar').style.width = '0%';
      if (guestBtn) guestBtn.classList.remove('hidden');
    }

    // Weekly Missions
    document.getElementById('weeklyMissionsList').innerHTML = Store.state.missions.map(m => {
      const done = m.progress >= m.target;
      return `
        <div class="p-3.5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-sm">
          <div>
            <p class="font-bold">${isBn ? m.titleBn : m.titleEn}</p>
            <p class="text-xs text-slate-500 mt-0.5">${m.progress}/${m.target} · +${m.reward} pts</p>
          </div>
          ${m.claimed
            ? `<span class="px-3 py-1 rounded bg-emerald-100 dark:bg-emerald-950/50 text-[#047857] dark:text-emerald-400 text-xs font-bold">${isBn ? 'সংগৃহীত ✓' : 'Claimed ✓'}</span>`
            : done
              ? `<button onclick="Services.claimMission('${m.id}')" class="px-3.5 py-1.5 rounded bg-[#047857] hover:bg-[#065f46] text-white text-xs font-bold">${isBn ? 'পয়েন্ট নিন' : 'Claim'}</button>`
              : `<span class="px-3 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold">${isBn ? 'চলমান' : 'In Progress'}</span>`}
        </div>`;
    }).join('');

    // Daily Quiz
    this.renderDailyQuiz();

    // District Battle
    const distTotals = {};
    Store.state.users.forEach(u => {
      distTotals[u.district] = (distTotals[u.district] || 0) + u[scoreKey];
    });
    const distSorted = Object.entries(distTotals).sort((a, b) => b[1] - a[1]);
    const maxDist = distSorted[0]?.[1] || 1;
    document.getElementById('topDistrictBadge').textContent = `#1 ${distSorted[0]?.[0] || 'ঢাকা'}`;
    document.getElementById('districtBattleList').innerHTML = distSorted.map(([d, pts], idx) => {
      const pct = Math.round((pts / maxDist) * 100);
      return `
        <div class="space-y-1.5 text-sm">
          <div class="flex justify-between font-bold">
            <span>#${idx + 1} ${d}</span>
            <span class="font-mono text-[#047857] dark:text-emerald-400">${pts} pts</span>
          </div>
          <div class="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full bg-[#047857] progress-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>`;
    }).join('');

    // Live Feed
    document.getElementById('liveActivityFeed').innerHTML = Store.state.activities.map(a => `
      <div class="p-3 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm">
        <p class="font-medium text-slate-800 dark:text-slate-200">${isBn ? a.bn : a.en}</p>
        <span class="text-xs text-slate-500">${a.time}</span>
      </div>`).join('');

    // Filtered Table & Podium
    const filtered = allSorted.filter(u => distFilter === 'ALL' || u.district === distFilter);
    const top3 = filtered.slice(0, 3);
    document.getElementById('lbPodium').innerHTML = top3.map((u, i) => `
      <div class="p-5 rounded-md bg-white dark:bg-slate-900 border ${i === 0 ? 'border-amber-400 border-t-4' : 'border-slate-200 dark:border-slate-800'} shadow-sm space-y-2 text-center">
        <span class="inline-block px-3 py-0.5 rounded font-mono text-xs font-bold ${i === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 dark:bg-slate-800'}">#${i + 1}</span>
        <h4 class="font-bold text-lg">${u.name}</h4>
        <p class="text-xs text-slate-500">${u.district} · ${this.getTierInfo(u.points).name}</p>
        <p class="text-2xl font-mono font-bold text-[#047857] dark:text-emerald-400">${u[scoreKey]} <span class="text-xs font-sans">pts</span></p>
        <button onclick="App.openPublicProfile('${u.id}')" class="text-xs font-bold text-[#047857] dark:text-emerald-400 hover:underline">${isBn ? 'প্রোফাইল দেখুন →' : 'View Profile →'}</button>
      </div>`).join('');

    document.getElementById('lbTableBody').innerHTML = filtered.map((u, idx) => {
      const given = Store.state.kudosGivenIds.includes(u.id) || u.id === Store.state.currentUserId;
      return `
        <tr class="${u.id === Store.state.currentUserId ? 'bg-emerald-50/50 dark:bg-emerald-950/20' : ''}">
          <td class="p-4 font-mono font-bold">#${idx + 1}</td>
          <td class="p-4">
            <p class="font-bold">${u.name}</p>
            <span class="text-xs text-slate-500">${this.getTierInfo(u.points).name}</span>
          </td>
          <td class="p-4">${u.district}</td>
          <td class="p-4 text-xs text-slate-600 dark:text-slate-400">${u.complaints} comp · ${u.pins} pins · ${u.kudos} kudos</td>
          <td class="p-4 font-mono font-bold text-[#047857] dark:text-emerald-400">${u[scoreKey]}</td>
          <td class="p-4 flex flex-wrap gap-2">
            <button ${given ? 'disabled' : ''} onclick="Services.sendKudos('${u.id}')" class="px-3 py-1.5 rounded text-xs font-bold ${given ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-200'}">
              ${isBn ? 'ধন্যবাদ (+২)' : 'Kudos (+2)'}
            </button>
            <button onclick="App.openPublicProfile('${u.id}')" class="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 text-xs font-bold">${isBn ? 'প্রোফাইল' : 'Profile'}</button>
          </td>
        </tr>`;
    }).join('');
  },

  // --- NATIONWIDE CITY CORP & 64 DISTRICTS HUB ---
  setHubMode(mode) {
    Store.state.hubMode = mode;
    Store.save();
    this.renderCityHub();
  },

  selectCityCorp(code) {
    Store.state.selectedCityCode = code;
    Store.save();
    this.renderCityHub();
  },

  onDivisionChange() {
    const div = document.getElementById('hubDivisionSelect').value;
    Store.state.selectedDivision = div;
    Store.state.selectedDistrict = this.DIVISIONS_DISTRICTS[div][0];
    Store.save();
    this.renderCityHub();
  },

  onDistrictChange() {
    Store.state.selectedDistrict = document.getElementById('hubDistrictSelect').value;
    Store.save();
    this.renderCityHub();
  },

  draftComplaintToSelectedAuthority() {
    const isCity = Store.state.hubMode === 'city';
    const areaName = isCity
      ? (this.CITY_CORPS.find(c => c.code === Store.state.selectedCityCode)?.nameBn || Store.state.selectedCityCode)
      : Store.state.selectedDistrict;
    document.getElementById('compArea').value = areaName;
    App.switchTab('complaints');
    App.toast(Store.state.lang === 'bn' ? `${areaName}-এর জন্য অভিযোগপত্র ফর্ম প্রস্তুত।` : `Complaint form pre-filled for ${areaName}.`);
  },

  renderProjects() {
    const isBn = Store.state.lang === 'bn';
    const mode = document.getElementById('hubProjectFilter')?.value || 'SELECTED';
    const target = Store.state.hubMode === 'city' ? Store.state.selectedCityCode : 'DISTRICT';
    let list = mode === 'ALL' ? Store.state.projects : Store.state.projects.filter(p => p.area === target);
    if (!list.length) list = Store.state.projects.slice(0, 3);

    document.getElementById('hubProjectsGrid').innerHTML = list.map(p => {
      const avg = (p.ratingSum / p.ratingCount).toFixed(1);
      return `
        <div class="p-5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-sm">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400">${p.area} · ${p.budget}</span>
              <h4 class="font-bold text-base mt-0.5">${isBn ? p.titleBn : p.titleEn}</h4>
              <p class="text-xs text-slate-500 mt-0.5">${p.contractor}</p>
            </div>
            <span class="px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-mono font-bold text-xs shrink-0">★ ${avg} (${p.ratingCount})</span>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-bold"><span>${isBn ? 'অগ্রগতি' : 'Progress'}</span><span>${p.progress}%</span></div>
            <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-[#047857]" style="width:${p.progress}%"></div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div class="flex items-center gap-1">
              ${[1, 2, 3, 4, 5].map(st => `<button onclick="Services.rateProject('${p.id}', ${st})" class="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-amber-400">${st}★</button>`).join('')}
            </div>
            <button onclick="Services.reportProjectDefect('${p.id}')" class="px-3 py-1.5 rounded bg-[#b91c1c] hover:bg-red-800 text-white text-xs font-bold">${isBn ? 'ত্রুটি রিপোর্ট (+১৫)' : 'Report Defect (+15)'}</button>
          </div>
        </div>`;
    }).join('');
  },

  rateProject(id, stars) {
    const p = Store.state.projects.find(x => x.id === id);
    if (!p) return;
    p.ratingSum += stars;
    p.ratingCount += 1;
    Store.addActivity(`"${p.titleBn}" প্রকল্পে ${stars}★ নাগরিক রেটিং দেওয়া হয়েছে (+১০)।`, `Rated "${p.titleEn}" ${stars}★ (+10 pts).`);
    Store.awardPoints(10);
    this.renderProjects();
    App.toast(Store.state.lang === 'bn' ? `প্রকল্পে ${stars}★ রেটিং যুক্ত হয়েছে (+১০ পয়েন্ট)।` : `Rated project ${stars}★ (+10 pts).`);
  },

  reportProjectDefect(id) {
    const p = Store.state.projects.find(x => x.id === id);
    if (!p) return;
    Store.addActivity(`"${p.titleBn}" প্রকল্পের মানগত ত্রুটি রিপোর্ট করা হয়েছে (+১৫)।`, `Reported quality defect on "${p.titleEn}" (+15 pts).`);
    Store.awardPoints(15);
    App.toast(Store.state.lang === 'bn' ? 'প্রকল্পের ত্রুটি রিপোর্ট সংরক্ষিত হয়েছে (+১৫ পয়েন্ট)।' : 'Project defect report submitted (+15 pts).');
  },

  renderSanitationMonitor() {
    const isBn = Store.state.lang === 'bn';
    document.getElementById('hubSanitationList').innerHTML = Store.state.sanitation.map(s => `
      <div class="p-4 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-sm">
        <span class="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400">${s.area}</span>
        <h4 class="font-bold text-base">${isBn ? s.wardBn : s.wardEn}</h4>
        <p class="text-slate-600 dark:text-slate-400 text-xs">${isBn ? 'ফগিং সময়' : 'Fogging'}: <strong>${s.fogging}</strong></p>
        <p class="text-slate-600 dark:text-slate-400 text-xs">${isBn ? 'বর্জ্য সংগ্রহ (STS)' : 'Waste (STS)'}: <strong>${s.stsStatus}</strong></p>
      </div>`).join('');
  },

  dispatchSanitationReport() {
    const area = Store.state.hubMode === 'city' ? Store.state.selectedCityCode : Store.state.selectedDistrict;
    Store.addActivity(`${area}-এ ডেঙ্গু মশক নিধন / বর্জ্য ব্যবস্থাপনা অভিযোগ দাখিল (+১৫)।`, `Filed dengue fogging / waste report in ${area} (+15 pts).`);
    Store.awardPoints(15);
    App.toast(Store.state.lang === 'bn' ? `${area}-এর মশক নিধন/বর্জ্য অভিযোগ যুক্ত হয়েছে (+১৫ পয়েন্ট)।` : `Sanitation report submitted for ${area} (+15 pts).`);
  },

  renderCityHub() {
    const isBn = Store.state.lang === 'bn';
    const isCity = Store.state.hubMode === 'city';

    document.getElementById('hubModeCityBtn').className = isCity
      ? 'px-4 py-2 bg-[#047857] text-white'
      : 'px-4 py-2 text-slate-700 dark:text-slate-300';
    document.getElementById('hubModeDistBtn').className = !isCity
      ? 'px-4 py-2 bg-[#047857] text-white'
      : 'px-4 py-2 text-slate-700 dark:text-slate-300';

    document.getElementById('hubCitySelectorBox').classList.toggle('hidden', !isCity);
    document.getElementById('hubDistrictSelectorBox').classList.toggle('hidden', isCity);

    // Render 12 City Corp buttons
    document.getElementById('hubCitySelectorBox').innerHTML = this.CITY_CORPS.map(c => {
      const sel = c.code === Store.state.selectedCityCode;
      return `<button onclick="Services.selectCityCorp('${c.code}')" class="p-3 rounded-md border text-left font-bold transition ${sel ? 'bg-[#047857] text-white border-[#047857]' : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-[#047857]'}">${isBn ? c.nameBn : c.nameEn}</button>`;
    }).join('');

    // Populate Division & District dropdowns
    const divSel = document.getElementById('hubDivisionSelect');
    const distSel = document.getElementById('hubDistrictSelect');
    const divs = Object.keys(this.DIVISIONS_DISTRICTS);
    divSel.innerHTML = divs.map(d => `<option value="${d}" ${d === Store.state.selectedDivision ? 'selected' : ''}>${d}</option>`).join('');
    const dists = this.DIVISIONS_DISTRICTS[Store.state.selectedDivision] || this.DIVISIONS_DISTRICTS[divs[0]];
    distSel.innerHTML = dists.map(d => `<option value="${d}" ${d === Store.state.selectedDistrict ? 'selected' : ''}>${d}</option>`).join('');

    // Update Authority Card
    if (isCity) {
      const c = this.CITY_CORPS.find(x => x.code === Store.state.selectedCityCode) || this.CITY_CORPS[0];
      document.getElementById('hubAuthBadge').textContent = `CITY CORPORATION · ${c.code}`;
      document.getElementById('hubAuthTitle').textContent = isBn ? c.nameBn : c.nameEn;
      document.getElementById('hubAuthOffice').textContent = isBn ? c.officeBn : c.officeEn;
      document.getElementById('hubAuthMeta').textContent = `${c.wards} · Helpline: ${c.helpline}`;
      document.getElementById('hubAuthCall').href = `tel:${c.helpline}`;
      document.getElementById('hubAuthCallText').textContent = c.helpline;
      document.getElementById('hubAuthPortal').href = c.portal;
    } else {
      document.getElementById('hubAuthBadge').textContent = `DISTRICT & UPAZILA · ${Store.state.selectedDivision}`;
      document.getElementById('hubAuthTitle').textContent = Store.state.selectedDistrict;
      document.getElementById('hubAuthOffice').textContent = isBn
        ? 'জেলা প্রশাসকের কার্যালয় (DC Office), পৌরসভা ও উপজেলা প্রকৌশল (LGED)'
        : 'Deputy Commissioner (DC) Office, Pourashava & Upazila Engineering (LGED)';
      document.getElementById('hubAuthMeta').textContent = 'National Portal: bangladesh.gov.bd · Helpline: 333';
      document.getElementById('hubAuthCall').href = 'tel:333';
      document.getElementById('hubAuthCallText').textContent = '333';
      document.getElementById('hubAuthPortal').href = 'https://bangladesh.gov.bd';
    }

    this.renderProjects();
    this.renderSanitationMonitor();
    this.setCitySubTab(Store.state.activeCitySubTab || 'projects', false);
    this.renderDiggingTracker();
    this.calcCityFees();
    this.renderCityTickets();
    this.renderWardBudgetPoll();
  },

  setCitySubTab(subTab, save = true) {
    if (save) {
      Store.state.activeCitySubTab = subTab;
      Store.save();
    }
    document.querySelectorAll('.city-sub-panel').forEach(p => p.classList.add('hidden'));
    const panel = document.getElementById(`citySubPanel-${subTab}`);
    if (panel) panel.classList.remove('hidden');

    document.querySelectorAll('.city-sub-btn').forEach(btn => {
      const active = btn.id === `citySubBtn-${subTab}`;
      btn.className = active
        ? 'city-sub-btn px-4 py-2.5 rounded-md bg-[#047857] text-white font-bold shadow-sm transition'
        : 'city-sub-btn px-4 py-2.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition';
    });
  },

  renderDiggingTracker() {
    const isBn = Store.state.lang === 'bn';
    const target = Store.state.hubMode === 'city' ? Store.state.selectedCityCode : 'DISTRICT';
    let list = Store.state.diggingPermits.filter(d => d.area === target);
    if (!list.length) list = Store.state.diggingPermits;

    document.getElementById('diggingPermitsList').innerHTML = list.map(d => `
      <div class="p-5 rounded-md bg-slate-50 dark:bg-slate-950 border ${d.expired ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'} space-y-3 text-sm">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-xs font-mono font-bold text-slate-500">${d.area} · ${d.agency}</span>
            <h4 class="font-bold text-base mt-0.5">${isBn ? d.roadBn : d.roadEn}</h4>
          </div>
          <span class="px-2.5 py-1 rounded text-xs font-bold shrink-0 ${d.expired ? 'bg-red-100 dark:bg-red-950/50 text-[#b91c1c] dark:text-red-400' : 'bg-emerald-100 dark:bg-emerald-950/50 text-[#047857] dark:text-emerald-400'}">
            ${d.expired ? (isBn ? 'মেয়াদোত্তীর্ণ' : 'Expired') : (isBn ? 'বৈধ পারমিট' : 'Valid Permit')}
          </span>
        </div>
        <p class="text-slate-600 dark:text-slate-400">${isBn ? 'পারমিটের মেয়াদ' : 'Permit Expiry'}: <strong class="font-mono">${d.expiry}</strong></p>
        <button onclick="Services.reportIllegalDigging('${d.id}')" class="w-full py-2.5 rounded-md ${d.expired ? 'bg-[#b91c1c] hover:bg-red-800 text-white' : 'bg-slate-800 hover:bg-slate-900 text-white'} font-bold text-xs transition">
          ${isBn ? 'মেয়াদোত্তীর্ণ / অবৈধ খোঁড়াখুঁড়ি রিপোর্ট (+২০ পয়েন্ট)' : 'Report Expired / Illegal Digging (+20 pts)'}
        </button>
      </div>
    `).join('');
  },

  reportIllegalDigging(id) {
    const d = Store.state.diggingPermits.find(x => x.id === id);
    if (!d) return;
    Store.addActivity(`"${d.roadBn}"-এ অবৈধ/মেয়াদোত্তীর্ণ রাস্তা খোঁড়াখুঁড়ির রিপোর্ট করা হয়েছে (+২০)।`, `Reported expired/illegal road digging at "${d.roadEn}" (+20 pts).`);
    Store.awardPoints(20);
    App.toast(Store.state.lang === 'bn' ? 'অবৈধ খোঁড়াখুঁড়ির রিপোর্ট সংশ্লিষ্ট দপ্তরে যুক্ত হয়েছে (+২০ পয়েন্ট)।' : 'Illegal digging report logged (+20 pts).');
  },

  calcCityFees() {
    const isBn = Store.state.lang === 'bn';
    const type = document.getElementById('taxCalcType')?.value || 'holding_res';
    const sqft = parseFloat(document.getElementById('taxCalcSqft')?.value) || 0;
    const signSqft = parseFloat(document.getElementById('taxCalcSignboard')?.value) || 0;
    const rebate = document.getElementById('taxCalcRebate')?.checked;

    let baseFee = 0;
    let signFee = 0;
    if (type === 'holding_res') baseFee = Math.round(sqft * 3.5);
    else if (type === 'holding_com') baseFee = Math.round(sqft * 7.5);
    else if (type === 'trade_small') { baseFee = 1500; signFee = signSqft * 80; }
    else if (type === 'trade_med') { baseFee = 3500; signFee = signSqft * 100; }
    else if (type === 'trade_ltd') { baseFee = 8000; signFee = signSqft * 120; }

    const isTrade = type.startsWith('trade_');
    const vat = isTrade ? Math.round((baseFee + signFee) * 0.15) : 0;
    const rebateAmt = (!isTrade && rebate) ? Math.round(baseFee * 0.10) : 0;
    const total = Math.max(0, baseFee + signFee + vat - rebateAmt);

    const out = document.getElementById('taxCalcOutput');
    if (!out) return;
    out.innerHTML = `
      <p class="text-xs font-mono font-bold uppercase text-[#047857] dark:text-emerald-400">${isBn ? 'আনুমানিক সরকারি হিসাব' : 'ESTIMATED OFFICIAL FEE'}</p>
      <div class="space-y-1.5 text-sm">
        <div class="flex justify-between"><span>${isBn ? 'মূল সরকারি ফি' : 'Base Official Fee'}:</span><strong class="font-mono">৳${baseFee}</strong></div>
        ${signFee > 0 ? `<div class="flex justify-between"><span>${isBn ? 'সাইনবোর্ড কর' : 'Signboard Tax'}:</span><strong class="font-mono">৳${signFee}</strong></div>` : ''}
        ${vat > 0 ? `<div class="flex justify-between"><span>${isBn ? '১৫% ভ্যাট (VAT)' : '15% VAT'}:</span><strong class="font-mono">৳${vat}</strong></div>` : ''}
        ${rebateAmt > 0 ? `<div class="flex justify-between text-[#047857] dark:text-emerald-400"><span>${isBn ? '১০% অগ্রিম রেয়াত' : '10% Early Rebate'}:</span><strong class="font-mono">-৳${rebateAmt}</strong></div>` : ''}
      </div>
      <div class="pt-3 border-t border-[#047857]/30 flex justify-between items-center text-lg font-bold">
        <span>${isBn ? 'সর্বমোট প্রদেয়' : 'Total Payable'}:</span>
        <span class="font-mono text-[#047857] dark:text-emerald-400">৳${total}</span>
      </div>
    `;
  },

  submitCityTicket() {
    const isBn = Store.state.lang === 'bn';
    const type = document.getElementById('ccTicketType').value;
    const location = document.getElementById('ccTicketLocation').value.trim();
    if (!location) return App.toast(isBn ? 'ওয়ার্ড নম্বর ও রাস্তার ঠিকানা লিখুন।' : 'Please enter ward number & road address.', 'warn');

    const area = Store.state.hubMode === 'city' ? Store.state.selectedCityCode : Store.state.selectedDistrict;
    const tid = `NB-CC-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const sla = type.includes('ফুটপাত') ? '48h' : '24h';

    Store.state.cityTickets.unshift({
      id: tid, area, type, location, sla, step: 1, date: new Date().toISOString().split('T')[0]
    });
    document.getElementById('ccTicketLocation').value = '';
    Store.addActivity(`${area}-এ তাৎক্ষণিক টিকিট (${tid}) খোলা হয়েছে (+২৫)।`, `Opened quick-ticket (${tid}) in ${area} (+25 pts).`);
    Store.awardPoints(25);
    this.renderCityTickets();
    App.toast(isBn ? `টিকিট তৈরি হয়েছে (${tid}) · SLA: ${sla} · +২৫ পয়েন্ট` : `Ticket created (${tid}) · SLA: ${sla} · +25 pts`);
  },

  advanceTicketStep(id) {
    const t = Store.state.cityTickets.find(x => x.id === id);
    if (t && t.step < 4) {
      t.step += 1;
      Store.save();
      this.renderCityTickets();
      App.toast(Store.state.lang === 'bn' ? `টিকিট ${id}-এর ধাপ হালনাগাদ হয়েছে।` : `Ticket ${id} status updated.`);
    }
  },

  renderCityTickets() {
    const isBn = Store.state.lang === 'bn';
    const steps = isBn ? ['দাখিল', 'যাচাই', 'টিম প্রেরণ', 'সমাধান'] : ['Filed', 'Verified', 'Dispatched', 'Resolved'];
    document.getElementById('ccTicketsList').innerHTML = Store.state.cityTickets.map(t => `
      <div class="p-4 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-mono font-bold text-[#047857] dark:text-emerald-400">${t.id}</span>
            <span class="ml-2 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs font-mono font-bold">SLA: ${t.sla}</span>
            <p class="font-bold text-base mt-0.5">${t.type}</p>
            <p class="text-slate-500 text-xs">${t.area} · ${t.location} · ${t.date}</p>
          </div>
          ${t.step < 4 ? `<button onclick="Services.advanceTicketStep('${t.id}')" class="px-3 py-1.5 rounded border border-[#047857] text-[#047857] dark:text-emerald-400 text-xs font-bold">${isBn ? 'পরবর্তী ধাপ →' : 'Next Step →'}</button>` : `<span class="px-3 py-1 rounded bg-[#047857] text-white text-xs font-bold">${isBn ? 'সমাধানকৃত ✓' : 'Resolved ✓'}</span>`}
        </div>
        <div class="grid grid-cols-4 gap-2 pt-1">
          ${steps.map((s, idx) => `
            <div class="text-center">
              <div class="h-2 rounded-full ${idx < t.step ? 'bg-[#047857]' : 'bg-slate-200 dark:bg-slate-800'}"></div>
              <span class="text-[11px] font-bold mt-1 block ${idx < t.step ? 'text-[#047857] dark:text-emerald-400' : 'text-slate-400'}">${s}</span>
            </div>`).join('')}
        </div>
      </div>
    `).join('');
  },

  voteWardBudget(pollId) {
    const area = Store.state.hubMode === 'city' ? Store.state.selectedCityCode : Store.state.selectedDistrict;
    const isBn = Store.state.lang === 'bn';
    if (Store.state.budgetVotedAreas.includes(area)) {
      return App.toast(isBn ? 'আপনি এই এলাকার বাজেটে ইতিমধ্যে ভোট দিয়েছেন।' : 'You already voted for this area.', 'warn');
    }
    const item = Store.state.budgetPoll.find(x => x.id === pollId);
    if (!item) return;
    item.votes += 1;
    Store.state.budgetVotedAreas.push(area);
    Store.addActivity(`${area}-এর ওয়ার্ড বাজেট অগ্রাধিকারে ভোট দেওয়া হয়েছে (+১০)।`, `Voted on Ward Budget priority for ${area} (+10 pts).`);
    Store.awardPoints(10);
    this.renderWardBudgetPoll();
    App.toast(isBn ? 'আপনার বাজেট ভোট সংরক্ষিত হয়েছে (+১০ পয়েন্ট)!' : 'Budget vote recorded (+10 pts)!');
  },

  renderWardBudgetPoll() {
    const isBn = Store.state.lang === 'bn';
    const area = Store.state.hubMode === 'city' ? Store.state.selectedCityCode : Store.state.selectedDistrict;
    const voted = Store.state.budgetVotedAreas.includes(area);
    const total = Store.state.budgetPoll.reduce((sum, x) => sum + x.votes, 0) || 1;

    document.getElementById('wardBudgetPollBox').innerHTML = Store.state.budgetPoll.map(item => {
      const pct = Math.round((item.votes / total) * 100);
      return `
        <div class="p-4 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-base">${isBn ? item.labelBn : item.labelEn}</span>
            <div class="flex items-center gap-3">
              <span class="font-mono font-bold text-[#047857] dark:text-emerald-400">${pct}% (${item.votes})</span>
              <button ${voted ? 'disabled' : ''} onclick="Services.voteWardBudget('${item.id}')" class="px-4 py-1.5 rounded text-xs font-bold ${voted ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-[#047857] hover:bg-[#065f46] text-white'}">
                ${voted ? (isBn ? 'ভোট সম্পন্ন' : 'Voted') : (isBn ? 'ভোট দিন (+১০)' : 'Vote (+10)')}
              </button>
            </div>
          </div>
          <div class="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full bg-[#047857] progress-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>`;
    }).join('');
  },

  claimMission(missionId) {
    const m = Store.state.missions.find(x => x.id === missionId);
    if (!m || m.claimed || m.progress < m.target) return;
    m.claimed = true;
    Store.addActivity(`সাপ্তাহিক মিশন সম্পন্ন করে +${m.reward} পয়েন্ট অর্জন করা হয়েছে।`, `Completed a weekly civic mission (+${m.reward} pts).`);
    Store.awardPoints(m.reward);
    App.toast(Store.state.lang === 'bn' ? `মিশন পুরস্কার +${m.reward} পয়েন্ট যুক্ত হয়েছে!` : `Mission reward +${m.reward} pts claimed!`);
  },

  renderDailyQuiz() {
    const isBn = Store.state.lang === 'bn';
    const qText = isBn
      ? 'ভোক্তা অধিকার লঙ্ঘনের (অতিরিক্ত দাম) অভিযোগ প্রমাণিত হলে জরিমানার কত শতাংশ অভিযোগকারী পুরস্কার হিসেবে পান?'
      : 'When a consumer rights complaint (overcharging) is proven with DNCRP (16121), what percentage of the fine is awarded to the complainant?';
    const options = isBn
      ? [{ k: 'a', t: '১০ শতাংশ' }, { k: 'b', t: '২৫ শতাংশ (সঠিক)' }, { k: 'c', t: '৫০ শতাংশ' }]
      : [{ k: 'a', t: '10 Percent' }, { k: 'b', t: '25 Percent' }, { k: 'c', t: '50 Percent' }];

    document.getElementById('quizQuestionText').textContent = qText;
    document.getElementById('quizOptionsBox').innerHTML = options.map(o => `
      <button ${Store.state.quizDone ? 'disabled' : ''} onclick="Services.answerQuiz('${o.k}')" class="w-full text-left px-4 py-3 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-[#047857] text-sm font-semibold transition ${Store.state.quizDone ? 'opacity-60 cursor-not-allowed' : ''}">
        ${o.t.replace(' (সঠিক)', '')}
      </button>
    `).join('');

    const fb = document.getElementById('quizFeedbackBox');
    if (Store.state.quizDone) {
      fb.className = 'p-3.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-[#047857] dark:text-emerald-400 text-sm font-bold';
      fb.textContent = isBn ? 'আজকের কুইজ সম্পন্ন হয়েছে (+১৫ পয়েন্ট অর্জিত)!' : 'Daily quiz completed (+15 pts earned)!';
      fb.classList.remove('hidden');
    } else {
      fb.classList.add('hidden');
    }
  },

  answerQuiz(choice) {
    if (Store.state.quizDone) return;
    const isBn = Store.state.lang === 'bn';
    const fb = document.getElementById('quizFeedbackBox');
    if (choice === 'b') {
      Store.state.quizDone = true;
      Store.addActivity('দৈনিক নাগরিক কুইজে সঠিক উত্তর দিয়ে +১৫ পয়েন্ট অর্জন করেছেন।', 'Answered the Daily Civic Quiz correctly (+15 pts).');
      Store.awardPoints(15);
      App.toast(isBn ? 'সঠিক উত্তর! +১৫ পয়েন্ট যুক্ত হয়েছে।' : 'Correct! +15 points awarded.');
    } else {
      fb.className = 'p-3.5 rounded-md bg-red-50 dark:bg-red-950/30 text-[#b91c1c] dark:text-red-400 text-sm font-bold';
      fb.textContent = isBn ? 'ভুল উত্তর! আবার চেষ্টা করুন (ইঙ্গিত: ভোক্তা অধিকার আইন, ২০০৯)।' : 'Incorrect! Try again (Hint: Consumers Right Protection Act, 2009).';
      fb.classList.remove('hidden');
    }
  },

  sendKudos(targetUserId) {
    if (!Store.getCurrentUser()) {
      App.toast(Store.state.lang === 'bn' ? 'ধন্যবাদ জানাতে আগে লগইন করুন।' : 'Please log in to send Kudos.', 'warn');
      return App.handleHeaderAuthClick();
    }
    if (Store.state.kudosGivenIds.includes(targetUserId)) return;
    const target = Store.state.users.find(u => u.id === targetUserId);
    if (!target) return;
    target.kudos += 1;
    target.points += 2;
    target.monthlyPoints += 2;
    Store.state.kudosGivenIds.push(targetUserId);
    Store.addActivity(`${target.name}-কে ধন্যবাদ (Kudos) জানানো হয়েছে (+২)।`, `Sent Kudos to ${target.name} (+2 pts).`);
    Store.awardPoints(2, null, 'm_kudos');
    App.toast(Store.state.lang === 'bn' ? `${target.name}-কে ধন্যবাদ জানানো হয়েছে (+২ পয়েন্ট)!` : `Sent Kudos to ${target.name} (+2 pts)!`);
  },

  // --- EMERGENCY DISPATCH ---
  dispatchEmergency(preset) {
    const input = document.getElementById('emergencyQueryInput');
    const q = (preset || input.value || '').toLowerCase().trim();
    if (!q) return App.toast(Store.state.lang === 'bn' ? 'অনুগ্রহ করে ঘটনার ধরন লিখুন।' : 'Please enter an emergency description.', 'warn');
    if (preset) input.value = preset;

    const isBn = Store.state.lang === 'bn';
    let unit = {
      badge: 'NATIONAL EMERGENCY',
      name: isBn ? 'জাতীয় জরুরি সেবা (পুলিশ / অ্যাম্বুলেন্স / ফায়ার)' : 'National Emergency Service (999)',
      desc: isBn ? 'যেকোনো জরুরি অপরাধ, দুর্ঘটনা বা জীবনরক্ষাকারী সহায়তা।' : 'Immediate police, fire, or medical dispatch across Bangladesh.',
      num: '999',
      steps: isBn
        ? ['নিরাপদ স্থানে অবস্থান করুন এবং শান্ত থাকুন।', 'অপারেটরকে আপনার সঠিক ঠিকানা ও ল্যান্ডমার্ক বলুন।']
        : ['Move to a safe location and stay calm.', 'Provide your exact address and nearby landmark to the operator.']
    };

    if (q.includes('fire') || q.includes('আগুন') || q.includes('agun')) {
      unit = {
        badge: 'FIRE SERVICE & CIVIL DEFENCE',
        name: isBn ? 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স' : 'Fire Service & Civil Defence',
        desc: isBn ? 'অগ্নিকাণ্ড ও উদ্ধার অভিযানের জন্য সরাসরি কল করুন।' : 'Direct dispatch for fire and rescue emergencies.',
        num: '16163',
        steps: isBn
          ? ['লিফট ব্যবহার করবেন না; সিঁড়ি দিয়ে দ্রুত নিচে নামুন।', 'ভবনের মেইন বিদ্যুৎ ও গ্যাস সুইচ বন্ধ করুন।', 'ধোঁয়া থাকলে নাক-মুখ ভেজা কাপড় দিয়ে ঢেকে রাখুন।']
          : ['Do not use elevators; evacuate via stairs immediately.', 'Turn off main electricity and gas valves if safe.', 'Cover nose and mouth with a wet cloth if smoke is present.']
      };
    } else if (q.includes('ambulance') || q.includes('অ্যাম্বুলেন্স') || q.includes('hospital')) {
      unit = {
        badge: 'HEALTH BATAYON',
        name: isBn ? 'স্বাস্থ্য বাতায়ন ও জরুরি অ্যাম্বুলেন্স' : 'Shastho Batayon & Ambulance',
        desc: isBn ? '২৪/৭ সরকারি চিকিৎসক পরামর্শ ও অ্যাম্বুলেন্স সহায়তা।' : '24/7 government medical advice and ambulance coordination.',
        num: '16263',
        steps: isBn
          ? ['রোগীর শ্বাস-প্রশ্বাস ও জ্ঞান আছে কিনা পরীক্ষা করুন।', 'রোগীর পূর্বের প্রেসক্রিপশন ও NID সাথে রাখুন।']
          : ['Check patient breathing and responsiveness.', 'Keep previous prescriptions and NID ready.']
      };
    } else if (q.includes('bribe') || q.includes('ঘুষ') || q.includes('দুর্নীতি') || q.includes('acc')) {
      unit = {
        badge: 'ANTI-CORRUPTION COMMISSION',
        name: isBn ? 'দুর্নীতি দমন কমিশন (দুদক)' : 'Anti-Corruption Commission (ACC)',
        desc: isBn ? 'ঘুষ দাবি বা সরকারি অর্থ আত্মসাতের অভিযোগ জানান।' : 'Report bribery demands or public corruption.',
        num: '106',
        steps: isBn
          ? ['ঘটনার তারিখ, দপ্তরের নাম ও কর্মকর্তার পদবি লিখে রাখুন।', 'কোনো রসিদ বা প্রমাণ থাকলে সংরক্ষণ করুন।']
          : ['Note the date, office name, and official designation.', 'Preserve any receipts or written evidence.']
      };
    } else if (q.includes('gas') || q.includes('গ্যাস')) {
      unit = {
        badge: 'TITAS GAS EMERGENCY',
        name: isBn ? 'তিতাস গ্যাস জরুরি কন্ট্রোল রুম' : 'Titas Gas Emergency Control',
        desc: isBn ? 'গ্যাস লিকেজ বা পাইপলাইন দুর্ঘটনায় কল করুন।' : 'Call immediately for gas pipeline leaks.',
        num: '16496',
        steps: isBn
          ? ['দেশলাই, লাইটার বা কোনো ইলেকট্রিক সুইচ অন/অফ করবেন না।', 'দরজা-জানালা খুলে দিয়ে গ্যাস বের হতে দিন এবং রাইজার বন্ধ করুন।']
          : ['Do NOT use matches, lighters, or electrical switches.', 'Open windows/doors for ventilation and shut off the main riser valve.']
      };
    }

    document.getElementById('dispUnitBadge').textContent = unit.badge;
    document.getElementById('dispUnitName').textContent = unit.name;
    document.getElementById('dispUnitDesc').textContent = unit.desc;
    document.getElementById('dispCallNumber').textContent = unit.num;
    document.getElementById('dispCallLink').href = `tel:${unit.num}`;
    document.getElementById('dispSmsLink').href = `sms:${unit.num}?body=${encodeURIComponent(`EMERGENCY (${unit.badge}): Need urgent help.`)}`;
    document.getElementById('dispChecklist').innerHTML = unit.steps.map(s => `<li>${s}</li>`).join('');
    document.getElementById('dispatchResultPanel').classList.remove('hidden');
  },

  // --- COMPLAINTS & HELPDESK ---
  generateComplaintDraft() {
    Validator.clear(['errCompArea', 'errCompDesc']);
    const district = document.getElementById('compDistrict').value;
    const area = document.getElementById('compArea').value.trim();
    const cat = document.getElementById('compCategory').value;
    const desc = document.getElementById('compDesc').value.trim();
    const isBn = Store.state.lang === 'bn';

    if (!area) return Validator.showError('errCompArea', isBn ? 'এলাকার নাম লিখুন।' : 'Area name is required.');
    if (desc.length < 10) return Validator.showError('errCompDesc', isBn ? 'অন্তত ১০ অক্ষরে বিবরণ লিখুন।' : 'Please write at least 10 characters.');

    const map = {
      road: { dept: 'City Corporation / LGED', law: 'Local Government Act, 2009' },
      water: { dept: 'WASA / City Corporation', law: 'WASA & Municipal Drainage Act' },
      waste: { dept: 'City Corporation Waste Mgmt', law: 'Solid Waste Management Rules, 2021' },
      consumer: { dept: 'DNCRP (16121)', law: 'Consumers Right Protection Act, 2009' },
      corruption: { dept: 'ACC / দুদক (106)', law: 'Prevention of Corruption Act, 1947' }
    }[cat];

    const draft = isBn
      ? `বরাবর,\nদায়িত্বপ্রাপ্ত কর্মকর্তা,\n${map.dept}\nজেলা: ${district}, এলাকা: ${area}\n\nবিষয়: নাগরিক সমস্যা নিরসনে আনুষ্ঠানিক অভিযোগ।\n\nজনাব,\nবিনীত নিবেদন এই যে, আমি ${district} জেলার ${area} এলাকার একজন সচেতন নাগরিক। আমাদের এলাকায় নিচের সমস্যাটি জনদুর্ভোগ সৃষ্টি করছে:\n"${desc}"\n\nপ্রযোজ্য আইন (${map.law}) অনুযায়ী দ্রুত তদন্তপূর্বক প্রয়োজনীয় ব্যবস্থা গ্রহণের অনুরোধ জানাচ্ছি।\n\nবিনীত নিবেদক,\n${Store.getCurrentUser()?.name || 'একজন সচেতন নাগরিক'}`
      : `To,\nThe Concerned Officer,\n${map.dept}\nDistrict: ${district}, Area: ${area}\n\nSubject: Formal Civic Complaint Regarding Public Issue.\n\nSir/Madam,\nI am a resident of ${area}, ${district}. I would like to formally report the following issue causing public inconvenience:\n"${desc}"\n\nUnder the relevant provision (${map.law}), I kindly request prompt inspection and remedial action.\n\nSincerely,\n${Store.getCurrentUser()?.name || 'Concerned Citizen'}`;

    document.getElementById('compMetaBadge').textContent = `${map.dept} · ${map.law}`;
    document.getElementById('compDraftText').value = draft;
    document.getElementById('compDraftContainer').classList.remove('hidden');
  },

  saveComplaint() {
    const me = Store.getCurrentUser();
    if (!me) {
      App.toast(Store.state.lang === 'bn' ? 'অভিযোগ সংরক্ষণ করতে আগে লগইন করুন।' : 'Please log in to save and track your complaint.', 'warn');
      return App.handleHeaderAuthClick();
    }
    const draft = document.getElementById('compDraftText').value.trim();
    if (!draft) return;
    const tid = `NB-2026-${Math.floor(5000 + Math.random() * 4999)}`;
    const area = document.getElementById('compArea').value.trim();
    Store.state.complaints.unshift({
      id: tid,
      userId: me.id,
      authorName: me.name,
      date: new Date().toISOString().split('T')[0],
      category: document.getElementById('compCategory').value,
      department: document.getElementById('compMetaBadge').textContent.split('·')[0].trim(),
      district: document.getElementById('compDistrict').value,
      area,
      status: 'Submitted',
      draft
    });
    Store.addActivity(`${me.name} ${area} এলাকায় নতুন অভিযোগ দাখিল করেছেন (+৩০)।`, `${me.name} filed a complaint in ${area} (+30 pts).`);
    Store.awardPoints(30, 'complaints', 'm_comp');
    App.renderDashboardKPIs();
    App.toast(Store.state.lang === 'bn' ? `অভিযোগ সংরক্ষিত হয়েছে (${tid}) · +৩০ পয়েন্ট` : `Complaint saved (${tid}) · +30 pts`);
    App.openOwnProfile();
  },

  answerHelpdesk(topic) {
    const isBn = Store.state.lang === 'bn';
    const answers = {
      birth: isBn
        ? 'জন্ম নিবন্ধন সংশোধনের জন্য অনলাইনে bdris.gov.bd পোর্টালে আবেদন করুন। সাথে SSC সনদ/টিকা কার্ড ও অভিভাবকের NID কপি সংযুক্ত করে ইউনিয়ন পরিষদ বা সিটি কর্পোরেশনে জমা দিন।'
        : 'Apply online at bdris.gov.bd for birth registration correction. Attach SSC certificate/vaccination card and parents\' NID copies, then submit to your local Union Parishad or City Corporation.',
      road: isBn
        ? 'ভাঙা রাস্তা বা ড্রেনেজ সমস্যার জন্য সিটি কর্পোরেশন, পৌরসভা বা LGED বরাবর আবেদন করুন অথবা কেন্দ্রীয় অভিযোগ পোর্টাল grs.gov.bd ব্যবহার করুন।'
        : 'Report broken roads or drainage issues to your City Corporation, Municipality, LGED, or via the central portal grs.gov.bd.',
      passport: isBn
        ? 'ই-পাসপোর্টের জন্য epassport.gov.bd-এ অনলাইনে ফর্ম পূরণ করে নির্ধারিত সরকারি ফি (৪৮ পৃষ্ঠা ৫ বছর: ৳৪,০২৫) ব্যাংকে জমা দিন এবং বায়োমেট্রিক অ্যাপয়েন্টমেন্ট নিন।'
        : 'Apply online at epassport.gov.bd, pay the official fee (48-page 5-year regular: BDT 4,025) via bank/online, and attend your biometric appointment.',
      docs: isBn
        ? 'বেশিরভাগ সরকারি সেবার জন্য প্রয়োজন: (১) NID বা জন্ম নিবন্ধন, (২) সদ্য তোলা পাসপোর্ট ছবি, (৩) নাগরিকত্ব/ঠিকানার প্রমাণপত্র এবং (৪) সক্রিয় মোবাইল নম্বর।'
        : 'Most public services require: (1) NID or Birth Certificate, (2) Recent passport-size photo, (3) Proof of address/citizenship, and (4) Active mobile number.'
    };
    document.getElementById('helpdeskOutput').textContent = answers[topic];
  },

  // --- ISSUE MAP ---
  initMap() {
    if (!this.mapInstance) {
      this.mapInstance = L.map('issueMap').setView([23.8103, 90.4125], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(this.mapInstance);
      this.mapInstance.on('click', (e) => {
        document.getElementById('hazLat').value = e.latlng.lat.toFixed(6);
        document.getElementById('hazLng').value = e.latlng.lng.toFixed(6);
        App.toast(Store.state.lang === 'bn' ? 'অবস্থান নির্বাচিত হয়েছে।' : 'Map coordinates selected.');
      });
    }
    setTimeout(() => this.mapInstance.invalidateSize(), 150);
    this.renderMapHazards();
  },

  haversine(lat1, lon1, lat2, lon2) {
    const R = 6371000, rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad, dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  },

  renderMapHazards() {
    const cat = document.getElementById('mapFilterCat').value;
    const st = document.getElementById('mapFilterStatus').value;
    const list = Store.state.hazards.filter(h => (cat === 'ALL' || h.category === cat) && (st === 'ALL' || h.status === st));

    if (this.mapInstance) {
      this.mapMarkers.forEach(m => this.mapInstance.removeLayer(m));
      this.mapMarkers = list.map(h =>
        L.marker([h.lat, h.lng]).addTo(this.mapInstance).bindPopup(`<strong>${h.title}</strong><br>${h.category} (${h.status}) · ▲ ${h.upvotes}`)
      );
    }

    document.getElementById('hazardList').innerHTML = list.map(h => `
      <div class="p-3.5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-sm">
        <div class="min-w-0">
          <p class="font-bold truncate">${h.title}</p>
          <p class="text-xs text-slate-500">${h.category} · ${h.status}</p>
        </div>
        <button onclick="Services.upvoteHazard(${h.id})" class="px-3 py-1.5 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-[#047857]/40 text-[#047857] dark:text-emerald-400 font-bold shrink-0">▲ ${h.upvotes}</button>
      </div>
    `).join('');
  },

  pinHazard(force) {
    Validator.clear(['errHazTitle']);
    const title = document.getElementById('hazTitle').value.trim();
    const category = document.getElementById('hazCat').value;
    const lat = parseFloat(document.getElementById('hazLat').value);
    const lng = parseFloat(document.getElementById('hazLng').value);
    const isBn = Store.state.lang === 'bn';

    if (!title) return Validator.showError('errHazTitle', isBn ? 'শিরোনাম লিখুন।' : 'Title is required.');

    if (!force) {
      const dup = Store.state.hazards.find(h => this.haversine(lat, lng, h.lat, h.lng) <= 100);
      if (dup) {
        document.getElementById('dupHazardInfo').textContent = `${dup.title} (${dup.category})`;
        document.getElementById('dupUpvoteBtn').onclick = () => {
          this.upvoteHazard(dup.id);
          document.getElementById('dupHazardWarning').classList.add('hidden');
        };
        document.getElementById('dupHazardWarning').classList.remove('hidden');
        return;
      }
    }

    document.getElementById('dupHazardWarning').classList.add('hidden');
    Store.state.hazards.unshift({ id: Date.now(), title, category, lat, lng, status: 'Open', upvotes: 1 });
    document.getElementById('hazTitle').value = '';
    Store.addActivity(`মানচিত্রে "${title}" সমস্যাটি পিন করা হয়েছে (+২০)।`, `Pinned "${title}" on the issue map (+20 pts).`);
    Store.awardPoints(20, 'pins', 'm_pin');
    this.renderMapHazards();
    App.toast(isBn ? 'মানচিত্রে সমস্যা পিন করা হয়েছে (+২০ পয়েন্ট)।' : 'Issue pinned on map (+20 pts).');
  },

  upvoteHazard(id) {
    const h = Store.state.hazards.find(x => x.id === id);
    if (h) {
      h.upvotes += 1;
      Store.awardPoints(5);
      this.renderMapHazards();
      App.toast(Store.state.lang === 'bn' ? 'সমর্থন যুক্ত হয়েছে (+৫ পয়েন্ট)।' : 'Upvoted (+5 pts).');
    }
  },

  // --- HEALTH & BLOOD ---
  renderBloodDonors() {
    const g = document.getElementById('bloodFilterGroup').value;
    const d = document.getElementById('bloodFilterDistrict').value;
    const list = Store.state.donors.filter(x => (g === 'ALL' || x.group === g) && (d === 'ALL' || x.district === d));
    document.getElementById('bloodDonorList').innerHTML = list.length
      ? list.map(x => `
        <div class="p-4 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-sm">
          <div class="flex items-center gap-3.5">
            <span class="w-11 h-11 rounded-md bg-[#b91c1c] text-white font-mono font-bold flex items-center justify-center text-base">${x.group}</span>
            <div>
              <p class="font-bold text-base">${x.name}</p>
              <p class="text-slate-500">${x.district} · ${x.phone}</p>
            </div>
          </div>
          <a href="tel:${x.phone}" class="px-4 py-2 rounded-md bg-[#047857] hover:bg-[#065f46] text-white font-bold">Call</a>
        </div>`).join('')
      : `<p class="text-sm text-slate-500 p-3">No donors found for this filter.</p>`;
  },

  registerDonor() {
    Validator.clear(['errDonorName', 'errDonorPhone']);
    const name = document.getElementById('donorName').value.trim();
    const group = document.getElementById('donorGroup').value;
    const district = document.getElementById('donorDistrict').value;
    const phone = document.getElementById('donorPhone').value.trim();
    const isBn = Store.state.lang === 'bn';

    if (!name) return Validator.showError('errDonorName', isBn ? 'নাম লিখুন।' : 'Name is required.');
    if (!Validator.isValidBdPhone(phone)) return Validator.showError('errDonorPhone', isBn ? 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।' : 'Enter a valid 11-digit BD mobile number.');

    Store.state.donors.unshift({ id: Date.now(), name, group, district, phone });
    document.getElementById('donorName').value = '';
    document.getElementById('donorPhone').value = '';
    Store.addActivity(`${name} (${group}) রক্তদাতা হিসেবে নিবন্ধিত হয়েছেন (+১০০)।`, `${name} (${group}) registered as a blood donor (+100 pts).`);
    Store.awardPoints(100, 'blood');
    this.renderBloodDonors();
    App.toast(isBn ? 'রক্তদাতা হিসেবে নিবন্ধন সফল (+১০০ পয়েন্ট)।' : 'Registered as blood donor (+100 pts).');
  },

  // --- GOVT FEES ---
  renderGovtFees() {
    const items = [
      { title: 'e-Passport (48p, 5yr Regular)', fee: '৳৪,০২৫', docs: ['NID / Birth Certificate', 'Online Application Summary', 'Bank Payment Slip'] },
      { title: 'Driving License (Smart Card)', fee: '৳২,৫৪২ (Non-Prof)', docs: ['NID Copy', 'Medical Certificate', 'Learner License & Utility Bill'] },
      { title: 'Birth Registration (BDRIS)', fee: '৳৫০ – ৳১০০', docs: ['EPI Vaccination Card / Hospital Slip', 'Parents NID Copies', 'Holding Tax Receipt'] },
      { title: 'Land Mutation (e-Mutation)', fee: '৳১,১৭০ (Total Govt Fee)', docs: ['Registered Deed Copy', 'Khatian / CS-SA-RS Record', 'NID & Passport Photo'] },
      { title: 'Trade License (City Corp)', fee: '৳১,৫০০ – ৳৫,০০০+', docs: ['NID Copy', 'Shop Rent Agreement / Holding Tax', 'Passport Photo'] }
    ];
    document.getElementById('govtFeesGrid').innerHTML = items.map(it => `
      <div class="p-5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-sm">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-bold text-base">${it.title}</h3>
          <span class="px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950/50 text-[#047857] dark:text-emerald-400 font-mono font-bold shrink-0">${it.fee}</span>
        </div>
        <div class="space-y-2 pt-1">
          ${it.docs.map(d => `<label class="flex items-center gap-2.5 cursor-pointer text-slate-600 dark:text-slate-300"><input type="checkbox" class="accent-[#047857] w-4 h-4" /><span>${d}</span></label>`).join('')}
        </div>
      </div>
    `).join('');
  },

  // --- GD & LAND & BRTA ---
  generateGd() {
    const type = document.getElementById('gdType').value;
    const thana = document.getElementById('gdThana').value.trim() || 'মডেল থানা';
    const name = document.getElementById('gdName').value.trim() || Store.getCurrentUser()?.name || 'নাগরিক';
    const details = document.getElementById('gdDetails').value.trim() || 'বিস্তারিত বিবরণ';
    const isBn = Store.state.lang === 'bn';

    const subjectMap = {
      phone: isBn ? 'মোবাইল ফোন হারানো সংক্রান্ত সাধারণ ডায়েরি (জিডি)' : 'General Diary (GD) Regarding Lost Mobile Phone',
      nid: isBn ? 'গুরুত্বপূর্ণ কাগজপত্র (NID/সনদ) হারানো সংক্রান্ত জিডি' : 'General Diary (GD) Regarding Lost NID/Documents',
      threat: isBn ? 'নিরাপত্তা ও হুমকি সংক্রান্ত সাধারণ ডায়েরি (জিডি)' : 'General Diary (GD) Regarding Personal Safety Threat'
    };

    document.getElementById('gdDraftArea').value = isBn
      ? `বরাবর,\nঅফিসার ইনচার্জ (ওসি),\n${thana}\n\nবিষয়: ${subjectMap[type]}।\n\nমহোদয়,\nবিনীত নিবেদন এই যে, আমি ${name}। নিম্নবর্ণিত ঘটনাটি আপনার থানায় সাধারণ ডায়েরি (জিডি) হিসেবে লিপিবদ্ধ করার অনুরোধ করছি:\n"${details}"\n\nঅতএব, বিষয়টি ভবিষ্যৎ নিরাপত্তার স্বার্থে জিডিভুক্ত করে প্রয়োজনীয় ব্যবস্থা গ্রহণের অনুরোধ জানাচ্ছি।\n\nবিনীত,\n${name}`
      : `To,\nOfficer-in-Charge (OC),\n${thana}\n\nSubject: ${subjectMap[type]}.\n\nSir,\nI, ${name}, respectfully request you to record the following incident as a General Diary (GD) at your police station:\n"${details}"\n\nKindly register this GD for future legal reference and necessary action.\n\nSincerely,\n${name}`;
    document.getElementById('gdOutputBox').classList.remove('hidden');
  },

  convertLand() {
    const val = parseFloat(document.getElementById('landVal').value) || 0;
    const unit = document.getElementById('landUnit').value;
    let sqft = val;
    if (unit === 'shotok') sqft = val * 435.6;
    if (unit === 'katha') sqft = val * 720;
    if (unit === 'bigha') sqft = val * 14400;

    document.getElementById('resShotok').textContent = (sqft / 435.6).toFixed(2);
    document.getElementById('resKatha').textContent = (sqft / 720).toFixed(2);
    document.getElementById('resBigha').textContent = (sqft / 14400).toFixed(3);
    document.getElementById('resSqft').textContent = sqft.toFixed(2);
  },

  generateRentAgreement() {
    const l = document.getElementById('rentLandlord').value.trim() || 'বাড়িওয়ালা';
    const t = document.getElementById('rentTenant').value.trim() || 'ভাড়াটিয়া';
    const r = document.getElementById('rentAmount').value || '15000';
    const a = document.getElementById('rentAdvance').value || '30000';
    const isBn = Store.state.lang === 'bn';

    document.getElementById('rentDraftArea').value = isBn
      ? `বাড়িভাড়া চুক্তিপত্র\n\nপ্রথম পক্ষ (বাড়িওয়ালা): ${l}\nদ্বিতীয় পক্ষ (ভাড়াটিয়া): ${t}\n\nশর্তাবলী:\n১. মাসিক বাড়িভাড়া ৳${r} নির্ধারিত হলো, যা প্রতি মাসের ১০ তারিখের মধ্যে পরিশোধযোগ্য।\n২. অগ্রিম জামানত বাবদ ৳${a} জমা রাখা হলো, যা বাসা ছাড়ার সময় সমন্বয়যোগ্য।\n৩. বাসা ছাড়ার অন্তত ২ মাস পূর্বে উভয় পক্ষকে লিখিত নোটিশ দিতে হবে।\n\nস্বাক্ষর (বাড়িওয়ালা): __________   স্বাক্ষর (ভাড়াটিয়া): __________`
      : `HOUSE RENT AGREEMENT\n\nLandlord (1st Party): ${l}\nTenant (2nd Party): ${t}\n\nTerms:\n1. Monthly rent is fixed at BDT ${r}, payable by the 10th of each month.\n2. Security advance of BDT ${a} is refundable/adjustable upon vacating.\n3. Both parties agree to provide 2 months' prior written notice before termination.\n\nLandlord Signature: __________   Tenant Signature: __________`;
    document.getElementById('rentOutputBox').classList.remove('hidden');
  },

  calcBrtaFare() {
    const rate = parseFloat(document.getElementById('brtaCity').value);
    const km = parseFloat(document.getElementById('brtaKm').value) || 0;
    const charged = parseFloat(document.getElementById('brtaCharged').value) || 0;
    const official = Math.max(10, Math.round(km * rate));
    const diff = charged - official;
    const isBn = Store.state.lang === 'bn';

    document.getElementById('brtaResultBox').innerHTML = `
      <p class="font-bold">${isBn ? 'BRTA নির্ধারিত আনুষ্ঠানিক ভাড়া' : 'BRTA Official Fare'}: <span class="font-mono text-[#047857] dark:text-emerald-400">৳${official}</span></p>
      <p class="${diff > 0 ? 'text-[#b91c1c] font-bold' : 'text-[#047857] font-semibold'}">
        ${diff > 0
          ? (isBn ? `অতিরিক্ত আদায়: ৳${diff} — ভোক্তা অধিকার (১৬১২১) বা BRTA-তে অভিযোগ করুন।` : `Overcharged by BDT ${diff} — Report to DNCRP (16121) or BRTA.`)
          : (isBn ? 'ভাড়া নির্ধারিত সীমার মধ্যে আছে।' : 'Fare is within the official BRTA limit.')}
      </p>`;
  },

  sendSosLocation() {
    const num = document.getElementById('sosContact').value.trim() || '999';
    const triggerSms = (locStr) => {
      window.location.href = `sms:${num}?body=${encodeURIComponent(`SOS EMERGENCY! I need immediate help. My location: ${locStr}`)}`;
    };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => triggerSms(`https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`),
        () => triggerSms('Dhaka, Bangladesh (GPS unavailable)')
      );
    } else {
      triggerSms('Dhaka, Bangladesh');
    }
  },

  saveProfileSettings() {
    const u = Store.getCurrentUser();
    if (!u) return;
    u.name = document.getElementById('editProfName').value.trim() || u.name;
    u.district = document.getElementById('editProfDistrict').value;
    u.bloodGroup = document.getElementById('editProfBlood').value;
    u.activeDonor = document.getElementById('editProfDonor').checked;
    if (window.IS_FIREBASE_CONFIGURED && window.fbAuth?.currentUser) {
      window.fbAuth.currentUser.updateProfile({ displayName: u.name }).catch(() => {});
    }
    Store.save();
    App.updateHeaderUserUI();
    App.renderProfile(u.id);
    Services.renderLeaderboard();
    App.toast(Store.state.lang === 'bn' ? 'প্রোফাইল হালনাগাদ হয়েছে।' : 'Profile updated.');
  },

  updateComplaintStatus(id, status) {
    const c = Store.state.complaints.find(x => x.id === id);
    if (c) {
      c.status = status;
      Store.save();
      App.renderDashboardKPIs();
      App.toast(Store.state.lang === 'bn' ? `অবস্থা '${status}' হালনাগাদ হয়েছে।` : `Status updated to '${status}'.`);
    }
  },

  downloadText(filename, content) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    a.download = filename;
    a.click();
  },

  printText(content) {
    const w = window.open('', '_blank');
    w.document.write(`<pre style="font-family:sans-serif;white-space:pre-wrap;padding:24px;line-height:1.7;font-size:16px">${content}</pre>`);
    w.document.close();
    w.print();
  }
};


