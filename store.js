/* =========================================================
   MODULE 2: CENTRALIZED STORE (LocalStorage Persistence)
   ========================================================= */
const Store = {
  STORAGE_KEY: 'nb_sdlc_state_v46',
  state: null,

  getDefaultState() {
    return {
      lang: 'bn',
      theme: 'light',
      fontScale: '112',
      currentUserId: null,
      hubMode: 'city',
      activeCitySubTab: 'projects',
      selectedCityCode: 'DNCC',
      selectedDivision: 'ঢাকা / Dhaka',
      selectedDistrict: 'ঢাকা (সাভার/আশুলিয়া)',
      kudosGivenIds: [],
      quizDone: false,
      budgetVotedAreas: [],
      diggingPermits: [
        { id: 'dg1', area: 'DNCC', roadBn: 'মিরপুর ১১ – কালশী সংযোগ সড়ক', roadEn: 'Mirpur 11 – Kalshi Link Road', agency: 'Dhaka WASA', expiry: '2026-12-18', expired: true },
        { id: 'dg2', area: 'DNCC', roadBn: 'উত্তরা সেক্টর ৭ – রবীন্দ্র সরণি', roadEn: 'Uttara Sector 7 – Rabindra Sarani', agency: 'DESCO', expiry: '2027-01-05', expired: false },
        { id: 'dg3', area: 'DSCC', roadBn: 'ধানমন্ডি ৯/এ – সাতমসজিদ রোড', roadEn: 'Dhanmondi 9/A – Satmasjid Road', agency: 'Titas Gas', expiry: '2026-12-15', expired: true },
        { id: 'dg4', area: 'CCC', roadBn: 'আগ্রাবাদ সিডিএ অ্যাভিনিউ', roadEn: 'Agrabad CDA Avenue', agency: 'Chattogram WASA', expiry: '2027-01-12', expired: false },
        { id: 'dg5', area: 'DISTRICT', roadBn: 'সাভার বাজার বাসস্ট্যান্ড – আশুলিয়া সড়ক', roadEn: 'Savar Bazar – Ashulia Road', agency: 'LGED / Palli Bidyut', expiry: '2026-12-20', expired: true }
      ],
      cityTickets: [
        { id: 'NB-CC-2026-8412', area: 'DNCC', type: 'নষ্ট সড়কবাতি (LED Streetlight)', location: 'ওয়ার্ড ১৪, রোড ৫, মিরপুর', sla: '24h', step: 2, date: '2026-12-22' },
        { id: 'NB-CC-2026-8390', area: 'DSCC', type: 'বন্ধ ড্রেন ও জলাবদ্ধতা (Blocked Drain)', location: 'ওয়ার্ড ১৯, ধানমন্ডি', sla: '24h', step: 3, date: '2026-12-21' }
      ],
      budgetPoll: [
        { id: 'bp1', labelBn: 'ড্রেনেজ ও জলাবদ্ধতা নিরসন', labelEn: 'Drainage & Waterlogging Relief', votes: 142 },
        { id: 'bp2', labelBn: 'এলইডি সড়কবাতি ও নিরাপত্তা', labelEn: 'LED Streetlights & Safety', votes: 98 },
        { id: 'bp3', labelBn: 'পার্ক, ওয়াকওয়ে ও খেলার মাঠ', labelEn: 'Parks, Walkways & Playgrounds', votes: 76 },
        { id: 'bp4', labelBn: 'মশক নিধন ও আধুনিক বর্জ্য ব্যবস্থাপনা', labelEn: 'Dengue Fogging & Modern Waste (STS)', votes: 118 }
      ],
      projects: [
        { id: 'p1', area: 'DNCC', titleBn: 'মিরপুর ১০ – কালশী ড্রেনেজ ও ফুটপাত উন্নয়ন', titleEn: 'Mirpur 10 – Kalshi Drainage & Footpath Upgrade', contractor: 'Max Infrastructure Ltd.', budget: '৳১২.৫ কোটি', progress: 78, ratingSum: 42, ratingCount: 10 },
        { id: 'p2', area: 'DSCC', titleBn: 'ধানমন্ডি লেক ওয়াকওয়ে ও খাল উদ্ধার প্রকল্প', titleEn: 'Dhanmondi Lake Walkway & Canal Recovery', contractor: 'Spectra Engineers', budget: '৳৯.৮ কোটি', progress: 65, ratingSum: 38, ratingCount: 9 },
        { id: 'p3', area: 'CCC', titleBn: 'চট্টগ্রাম জলাবদ্ধতা নিরসন ও বক্স কালভার্ট', titleEn: 'Chattogram Waterlogging & Box Culvert Project', contractor: 'NDE Engineering', budget: '৳১৮.২ কোটি', progress: 54, ratingSum: 29, ratingCount: 8 },
        { id: 'p4', area: 'KCC', titleBn: 'খুলনা শিববাড়ি – সোনাডাঙ্গা সড়ক প্রশস্তকরণ', titleEn: 'Khulna Shibbari – Sonadanga Road Widening', contractor: 'Toma Construction', budget: '৳৭.৪ কোটি', progress: 82, ratingSum: 36, ratingCount: 8 },
        { id: 'p5', area: 'RCC', titleBn: 'রাজশাহী পদ্মা গার্ডেন ও স্মার্ট সড়কবাতি', titleEn: 'Rajshahi Padma Garden & Smart LED Lighting', contractor: 'Padma Builders', budget: '৳৬.১ কোটি', progress: 91, ratingSum: 47, ratingCount: 10 },
        { id: 'p6', area: 'DISTRICT', titleBn: 'সাভার – আশুলিয়া উপজেলা সড়ক সংস্কার (LGED)', titleEn: 'Savar – Ashulia Upazila Road Rehab (LGED)', contractor: 'RFL Infra Works', budget: '৳৫.৩ কোটি', progress: 60, ratingSum: 24, ratingCount: 7 }
      ],
      sanitation: [
        { id: 's1', area: 'DNCC', wardBn: 'ওয়ার্ড ১৪ (মিরপুর)', wardEn: 'Ward 14 (Mirpur)', fogging: 'সকাল ৭:০০ ও বিকাল ৪:৩০', stsStatus: 'নিয়মিত (সকাল ৮টা)' },
        { id: 's2', area: 'DSCC', wardBn: 'ওয়ার্ড ১৯ (ধানমন্ডি)', wardEn: 'Ward 19 (Dhanmondi)', fogging: 'বিকাল ৪:০০ – ৬:০০', stsStatus: 'নিয়মিত (সকাল ৭:৩০)' },
        { id: 's3', area: 'CCC', wardBn: 'ওয়ার্ড ২৪ (আগ্রাবাদ)', wardEn: 'Ward 24 (Agrabad)', fogging: 'বিকাল ৪:৩০ – ৬:৩০', stsStatus: 'সন্ধ্যা ৬:০০ (ভ্যান সার্ভিস)' }
      ],
      missions: [
        { id: 'm_comp', titleBn: '১টি আনুষ্ঠানিক অভিযোগপত্র দাখিল করুন', titleEn: 'File 1 formal civic complaint', progress: 0, target: 1, reward: 25, claimed: false },
        { id: 'm_pin', titleBn: 'মানচিত্রে ১টি এলাকার সমস্যা পিন করুন', titleEn: 'Pin 1 local hazard on the map', progress: 1, target: 1, reward: 25, claimed: false },
        { id: 'm_kudos', titleBn: '১ জন নাগরিককে ধন্যবাদ (Kudos) জানান', titleEn: 'Send Kudos to 1 active citizen', progress: 0, target: 1, reward: 25, claimed: false }
      ],
      activities: [
        { bn: 'রাফি আহমেদ মিরপুর ১০-এ সড়কবাতির সমস্যা পিন করেছেন (+২০)।', en: 'Rafi Ahmed pinned a streetlight issue in Mirpur 10 (+20 pts).', time: '৫ মি. আগে' },
        { bn: 'নুসরাত জাহান O- রক্তদাতা হিসেবে নিবন্ধিত হয়েছেন (+১০০)।', en: 'Nusrat Jahan registered as an O- blood donor (+100 pts).', time: '১৮ মি. আগে' }
      ],
      users: [
        { id: 'u_rafi', name: 'রাফি আহমেদ', district: 'ঢাকা', bloodGroup: 'O+', activeDonor: true, points: 420, monthlyPoints: 195, complaints: 6, pins: 5, blood: 1, kudos: 14, streak: 9 },
        { id: 'u_nusrat', name: 'নুসরাত জাহান', district: 'চট্টগ্রাম', bloodGroup: 'O-', activeDonor: true, points: 365, monthlyPoints: 170, complaints: 5, pins: 3, blood: 2, kudos: 11, streak: 7 },
        { id: 'u_karim', name: 'কামরুল ইসলাম', district: 'সিলেট', bloodGroup: 'A+', activeDonor: false, points: 310, monthlyPoints: 140, complaints: 4, pins: 4, blood: 0, kudos: 8, streak: 6 },
        { id: 'u_mim', name: 'সাদিয়া আফরিন মিম', district: 'রাজশাহী', bloodGroup: 'AB+', activeDonor: false, points: 190, monthlyPoints: 95, complaints: 2, pins: 3, blood: 0, kudos: 4, streak: 3 }
      ],
      complaints: [
        { id: 'NB-2026-4102', userId: 'u_rafi', date: '2026-12-20', category: 'road', department: 'DNCC (Zone 4)', district: 'ঢাকা', area: 'মিরপুর ১০', status: 'In Progress', draft: 'মিরপুর ১০ নম্বর গোলচত্বরের পার্শ্ববর্তী সড়কে বড় গর্ত সৃষ্টি হয়েছে।' },
        { id: 'NB-2026-4088', userId: 'u_nusrat', date: '2026-12-18', category: 'water', department: 'DSCC / WASA', district: 'ঢাকা', area: 'ধানমন্ডি ৯/এ', status: 'Submitted', draft: 'সামান্য বৃষ্টিতেই সড়কে জলাবদ্ধতা তৈরি হচ্ছে।' },
        { id: 'NB-2026-4015', userId: 'u_karim', date: '2026-12-12', category: 'waste', department: 'CCC Waste Mgmt', district: 'চট্টগ্রাম', area: 'আগ্রাবাদ', status: 'Resolved', draft: 'নিয়মিত বর্জ্য অপসারণের আবেদন।' }
      ],
      hazards: [
        { id: 101, title: 'মিরপুর ১০ ভাঙা সড়ক ও ম্যানহোল খোলা', category: 'Road', lat: 23.8069, lng: 90.3687, status: 'Open', upvotes: 18 },
        { id: 102, title: 'ধানমন্ডি ২৭ জলাবদ্ধতা', category: 'Waterlogging', lat: 23.7561, lng: 90.3752, status: 'In Progress', upvotes: 12 },
        { id: 103, title: 'উত্তরা সেক্টর ৭ নষ্ট সড়কবাতি', category: 'Streetlight', lat: 23.8679, lng: 90.4001, status: 'Resolved', upvotes: 9 }
      ],
      donors: [
        { id: 1, name: 'রাফি আহমেদ', group: 'O+', district: 'ঢাকা', phone: '01711223344' },
        { id: 2, name: 'নুসরাত জাহান', group: 'O-', district: 'চট্টগ্রাম', phone: '01819445566' },
        { id: 4, name: 'কামরুল ইসলাম', group: 'A+', district: 'সিলেট', phone: '01612889900' }
      ]
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      const defaults = this.getDefaultState();
      this.state = raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
    } catch (e) {
      this.state = this.getDefaultState();
    }
  },


  // --- FIRESTORE REAL-TIME SYNC ---
  SHARED_KEYS: [
    'diggingPermits', 'cityTickets', 'budgetPoll', 'projects',
    'sanitation', 'activities', 'users', 'complaints', 'hazards', 'donors'
  ],
  _unsubFirestore: null,
  _isRemoteUpdate: false,

  async seedFirestoreIfEmpty() {
    if (!window.IS_FIREBASE_CONFIGURED || !window.fbDb || !window.fbAuth?.currentUser) return;
    const docRef = window.fbDb.collection('nagorikbondhu').doc('shared_state');
    try {
      const snap = await docRef.get();
      if (!snap.exists) {
        const initialShared = {};
        this.SHARED_KEYS.forEach(k => { initialShared[k] = this.state[k]; });
        await docRef.set(initialShared);
      }
    } catch (err) {
      console.error('Firestore seed error:', err);
    }
  },

  async initFirebaseSync(onUpdateCallback) {
    if (!window.IS_FIREBASE_CONFIGURED || !window.fbDb) return;
    const docRef = window.fbDb.collection('nagorikbondhu').doc('shared_state');

    try {
      const snap = await docRef.get();
      if (snap.exists) {
        const remote = snap.data();
        this.SHARED_KEYS.forEach(k => {
          if (remote[k] !== undefined) this.state[k] = remote[k];
        });
        this._saveLocalOnly();
        if (onUpdateCallback) onUpdateCallback();
      } else if (window.fbAuth?.currentUser) {
        await this.seedFirestoreIfEmpty();
      }
    } catch (err) {
      console.error('Firestore initial read error:', err);
    }

    // Always attach real-time listener regardless of initial doc existence
    try {
      if (this._unsubFirestore) this._unsubFirestore();
      this._unsubFirestore = docRef.onSnapshot((docSnap) => {
        if (!docSnap.exists) return;
        const remote = docSnap.data();
        this._isRemoteUpdate = true;
        this.SHARED_KEYS.forEach(k => {
          if (remote[k] !== undefined) this.state[k] = remote[k];
        });
        this._saveLocalOnly();
        if (onUpdateCallback) onUpdateCallback();
        this._isRemoteUpdate = false;
      }, (err) => {
        console.error('Firestore listener error:', err);
      });
    } catch (err) {
      console.error('Firestore sync error:', err);
    }
  },

  _saveLocalOnly() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {}
  },

  save() {
    this._saveLocalOnly();
    if (window.IS_FIREBASE_CONFIGURED && window.fbDb && window.fbAuth?.currentUser && !this._isRemoteUpdate) {
      const payload = {};
      this.SHARED_KEYS.forEach(k => { payload[k] = this.state[k]; });
      window.fbDb.collection('nagorikbondhu').doc('shared_state')
        .set(payload, { merge: true })
        .catch(err => console.error('Firestore write error:', err));
    }
  },

  resetDemoData() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.state = this.getDefaultState();
    this.save();
    document.getElementById('sdlcModal').classList.add('hidden');
    App.init();
    App.toast(this.state.lang === 'bn' ? 'ডেমো ডেটা রিসেট করা হয়েছে।' : 'Demo data reset.');
  },

  getCurrentUser() {
    return this.state.users.find(u => u.id === this.state.currentUserId) || null;
  },

  awardPoints(pts, statKey = null, missionId = null) {
    const u = this.getCurrentUser();
    if (u) {
      u.points += pts;
      u.monthlyPoints += pts;
      if (statKey && typeof u[statKey] === 'number') u[statKey] += 1;
    }
    if (missionId) {
      const m = this.state.missions.find(x => x.id === missionId);
      if (m && m.progress < m.target) m.progress += 1;
    }
    this.save();
    App.updateHeaderUserUI();
    Services.renderLeaderboard();
  },

  addActivity(bn, en) {
    this.state.activities.unshift({ bn, en, time: this.state.lang === 'bn' ? 'এইমাত্র' : 'Just now' });
    if (this.state.activities.length > 15) this.state.activities.pop();
    this.save();
  }
};


