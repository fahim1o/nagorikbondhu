/* =========================================================
   MODULE 5: APP ROUTER & UI CONTROLLER
   ========================================================= */
const App = {
  _isSigningUp: false,
  _viewingUserId: null,
  complaintFilter: 'mine',

  getAuthErrorMsg(err) {
    const code = err?.code || '';
    if (code === 'auth/email-already-in-use') return 'এই মোবাইল নম্বর দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা আছে। লগইন করুন।';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') return 'মোবাইল নম্বর বা পাসওয়ার্ড ভুল হয়েছে।';
    if (code === 'auth/weak-password') return 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।';
    if (code === 'auth/operation-not-allowed') return 'Firebase Console-এ Authentication (Email/Password) চালু করুন।';
    if (code === 'auth/unauthorized-domain') return 'Firebase-এর Authorized domains-এ আপনার ওয়েবসাইটের লিংক যোগ করুন।';
    if (code === 'auth/too-many-requests') return 'অনেকবার ভুল চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    return err?.message || 'অথেনটিকেশন ব্যর্থ হয়েছে।';
  },

  extractPhoneFromAuthEmail(email) {
    if (!email) return '';
    return email.endsWith('@nagorikbondhu.app') ? email.replace('@nagorikbondhu.app', '') : '';
  },

  init() {
    Store.load();
    this.applyTheme(Store.state.theme === 'dark');
    this.setFontScale(Store.state.fontScale, false);
    this.setLanguage(Store.state.lang, false);
    this.initUI();

    // Connect Firestore real-time sync
    Store.initFirebaseSync(() => {
      this.initUI();
      const profTab = document.getElementById('tab-profile');
      if (profTab && !profTab.classList.contains('hidden') && (this._viewingUserId || Store.state.currentUserId)) {
        this.renderProfile(this._viewingUserId || Store.state.currentUserId);
      }
    });

    // Listen to Firebase Auth state
    if (window.IS_FIREBASE_CONFIGURED && window.fbAuth) {
      window.fbAuth.onAuthStateChanged(async (fbUser) => {
        if (this._isSigningUp) return;
        if (fbUser) {
          const phone = this.extractPhoneFromAuthEmail(fbUser.email);
          let existing = Store.state.users.find(u => u.id === fbUser.uid);
          if (!existing) {
            existing = {
              id: fbUser.uid,
              name: fbUser.displayName || phone || 'নাগরিক',
              phone: phone || '',
              district: 'ঢাকা',
              bloodGroup: 'O+',
              activeDonor: false,
              points: 10,
              monthlyPoints: 10,
              complaints: 0,
              pins: 0,
              blood: 0,
              kudos: 0,
              streak: 1
            };
            Store.state.users.push(existing);
            Store.save();
          } else if (fbUser.displayName && existing.name !== fbUser.displayName) {
            existing.name = fbUser.displayName;
          }
          Store.state.currentUserId = existing.id;
          Store._saveLocalOnly();
          await Store.seedFirestoreIfEmpty();
          this.updateHeaderUserUI();
          Services.renderLeaderboard();
          const profTab = document.getElementById('tab-profile');
          if (profTab && !profTab.classList.contains('hidden')) {
            this.renderProfile(this._viewingUserId || existing.id);
          }
        } else {
          Store.state.currentUserId = null;
          Store._saveLocalOnly();
          this.updateHeaderUserUI();
          Services.renderLeaderboard();
        }
      });
    }
  },

  setAuthMode(mode) {
    const isLogin = mode === 'login';
    document.getElementById('authLoginForm').classList.toggle('hidden', !isLogin);
    document.getElementById('authSignupForm').classList.toggle('hidden', isLogin);
    document.getElementById('authTabLogin').className = isLogin
      ? 'px-3 py-1.5 rounded bg-[#047857] text-white'
      : 'px-3 py-1.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    document.getElementById('authTabSignup').className = !isLogin
      ? 'px-3 py-1.5 rounded bg-[#047857] text-white'
      : 'px-3 py-1.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
  },

  initUI() {
    this.updateHeaderUserUI();
    this.renderDashboardKPIs();
    Services.renderCityHub();
    Services.renderBloodDonors();
    Services.renderGovtFees();
    Services.convertLand();
    Services.calcBrtaFare();
    Services.renderLeaderboard();
  },

  setFontScale(scale, notify = true) {
    Store.state.fontScale = scale;
    Store.save();
    const root = document.documentElement;
    root.classList.remove('font-scale-100', 'font-scale-112', 'font-scale-125');
    root.classList.add(`font-scale-${scale}`);

    ['100', '112', '125'].forEach(s => {
      const btn = document.getElementById(`fontBtn${s}`);
      if (btn) {
        btn.className = s === scale
          ? 'px-2.5 py-1 text-xs font-bold bg-white text-[#065f46]'
          : 'px-2.5 py-1 text-xs font-bold text-emerald-100 hover:bg-white/10';
      }
    });
    if (notify) this.toast(Store.state.lang === 'bn' ? `ফন্ট সাইজ ${scale}% সেট করা হয়েছে।` : `Font size set to ${scale}%.`);
  },

  setLanguage(lang, notify = true) {
    Store.state.lang = lang;
    Store.save();
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.placeholder = dict[key];
    });

    document.getElementById('langBtnBn').className = lang === 'bn'
      ? 'px-3 py-1 text-xs font-bold bg-white text-[#065f46]'
      : 'px-3 py-1 text-xs font-bold text-emerald-100 hover:bg-white/10';
    document.getElementById('langBtnEn').className = lang === 'en'
      ? 'px-3 py-1 text-xs font-bold bg-white text-[#065f46]'
      : 'px-3 py-1 text-xs font-bold text-emerald-100 hover:bg-white/10';

    document.getElementById('themeText').textContent = document.documentElement.classList.contains('dark') ? dict.themeLight : dict.themeDark;
    this.updateHeaderUserUI();
    Services.calcBrtaFare();
    Services.renderCityHub();
    Services.renderLeaderboard();
    if (notify) this.toast(lang === 'bn' ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে।' : 'Language switched to English.');
  },

  applyTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    document.getElementById('iconSun').classList.toggle('hidden', !isDark);
    document.getElementById('iconMoon').classList.toggle('hidden', isDark);
    const dict = I18N[Store.state.lang || 'bn'];
    document.getElementById('themeText').textContent = isDark ? dict.themeLight : dict.themeDark;
  },

  toggleTheme() {
    const isDark = !document.documentElement.classList.contains('dark');
    Store.state.theme = isDark ? 'dark' : 'light';
    Store.save();
    this.applyTheme(isDark);
  },

  toggleMobileMenu() {
    document.getElementById('mobileDrawer').classList.toggle('hidden');
  },

  switchTab(tabId) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('nav-tab-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    document.getElementById('mobileDrawer').classList.add('hidden');
    if (tabId === 'map') Services.initMap();
    if (tabId === 'cityhub') Services.renderCityHub();
    if (tabId === 'leaderboard') Services.renderLeaderboard();
  },

  updateHeaderUserUI() {
    const u = Store.getCurrentUser();
    const badge = document.getElementById('headerPointsBadge');
    if (u) {
      document.getElementById('headerUserLabel').textContent = (u.name || 'প্রোফাইল').split(' ')[0];
      badge.textContent = `${u.points} pts`;
      badge.classList.remove('hidden');
    } else {
      document.getElementById('headerUserLabel').textContent = Store.state.lang === 'bn' ? 'লগইন' : 'Login';
      badge.classList.add('hidden');
    }
  },

  handleHeaderAuthClick() {
    if (Store.getCurrentUser()) this.openOwnProfile();
    else document.getElementById('authModal').classList.remove('hidden');
  },

  async login() {
    Validator.clear(['errLogin']);
    const rawId = document.getElementById('loginIdentifier').value.trim();
    const pw = document.getElementById('loginPassword').value;

    let authEmail = '';
    let normalizedPhone = '';
    if (Validator.isValidEmail(rawId)) {
      authEmail = rawId.toLowerCase();
    } else if (Validator.isValidBdPhone(rawId)) {
      normalizedPhone = Validator.normalizeBdPhone(rawId);
      authEmail = Validator.phoneToAuthEmail(normalizedPhone);
    } else {
      return Validator.showError('errLogin', 'সঠিক ১১ ডিজিটের মোবাইল নম্বর (01XXXXXXXXX) অথবা ইমেইল দিন।');
    }
    if (!pw) return Validator.showError('errLogin', 'পাসওয়ার্ড লিখুন।');

    if (window.IS_FIREBASE_CONFIGURED && window.fbAuth) {
      try {
        const cred = await window.fbAuth.signInWithEmailAndPassword(authEmail, pw);
        let user = Store.state.users.find(u => u.id === cred.user.uid);
        if (!user) {
          user = {
            id: cred.user.uid,
            name: cred.user.displayName || normalizedPhone || rawId.split('@')[0],
            phone: normalizedPhone,
            district: 'ঢাকা',
            bloodGroup: 'O+',
            activeDonor: false,
            points: 10,
            monthlyPoints: 10,
            complaints: 0,
            pins: 0,
            blood: 0,
            kudos: 0,
            streak: 1
          };
          Store.state.users.push(user);
        }
        Store.state.currentUserId = user.id;
        Store.save();
        document.getElementById('loginPassword').value = '';
        document.getElementById('authModal').classList.add('hidden');
        this.updateHeaderUserUI();
        Services.renderLeaderboard();
        this.openOwnProfile();
        this.toast(Store.state.lang === 'bn' ? `স্বাগতম, ${user.name}!` : `Welcome, ${user.name}!`);
      } catch (err) {
        Validator.showError('errLogin', this.getAuthErrorMsg(err));
      }
      return;
    }

    // Fallback when Firebase is not configured
    const user = Store.state.users.find(u => u.phone && Validator.normalizeBdPhone(u.phone) === normalizedPhone);
    if (!user) return Validator.showError('errLogin', 'এই নম্বরে কোনো অ্যাকাউন্ট পাওয়া যায়নি। নতুন অ্যাকাউন্ট খুলুন।');
    Store.state.currentUserId = user.id;
    Store._saveLocalOnly();
    document.getElementById('authModal').classList.add('hidden');
    this.updateHeaderUserUI();
    Services.renderLeaderboard();
    this.openOwnProfile();
  },

  async signup() {
    Validator.clear(['errSignup']);
    const name = document.getElementById('signupName').value.trim();
    const rawPhone = document.getElementById('signupPhone').value.trim();
    const phone = Validator.normalizeBdPhone(rawPhone);
    const district = document.getElementById('signupDistrict').value;
    const bloodGroup = document.getElementById('signupBlood').value;
    const isDonor = Boolean(document.getElementById('signupDonor')?.checked);
    const pw = document.getElementById('signupPassword').value;

    if (name.length < 2) return Validator.showError('errSignup', 'আপনার পূর্ণ নাম লিখুন।');
    if (!Validator.isValidBdPhone(phone)) return Validator.showError('errSignup', 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
    if (pw.length < 6) return Validator.showError('errSignup', 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');

    const authEmail = Validator.phoneToAuthEmail(phone);

    if (window.IS_FIREBASE_CONFIGURED && window.fbAuth) {
      this._isSigningUp = true;
      try {
        const cred = await window.fbAuth.createUserWithEmailAndPassword(authEmail, pw);
        await cred.user.updateProfile({ displayName: name });
        const bonusPts = isDonor ? 120 : 20;
        const newUser = {
          id: cred.user.uid,
          name,
          phone,
          district,
          bloodGroup,
          activeDonor: isDonor,
          points: bonusPts,
          monthlyPoints: bonusPts,
          complaints: 0,
          pins: 0,
          blood: isDonor ? 1 : 0,
          kudos: 0,
          streak: 1
        };
        Store.state.users = Store.state.users.filter(u => u.id !== newUser.id);
        Store.state.users.push(newUser);
        if (isDonor) {
          Store.state.donors.unshift({ id: Date.now(), name, group: bloodGroup, district, phone });
        }
        Store.state.currentUserId = newUser.id;
        Store.addActivity(`${name} নাগরিক বন্ধুতে যুক্ত হয়েছেন।`, `${name} joined NagorikBondhu.`);
        Store.save();
        document.getElementById('signupPassword').value = '';
        document.getElementById('authModal').classList.add('hidden');
        this.updateHeaderUserUI();
        Services.renderBloodDonors();
        Services.renderLeaderboard();
        this.openOwnProfile();
        this.toast(`স্বাগতম, ${name}! নতুন অ্যাকাউন্ট তৈরি হয়েছে (+${bonusPts} পয়েন্ট)।`);
      } catch (err) {
        Validator.showError('errSignup', this.getAuthErrorMsg(err));
      } finally {
        this._isSigningUp = false;
      }
      return;
    }

    // Local fallback
    const bonusPts = isDonor ? 120 : 20;
    const newUser = {
      id: 'u_' + Date.now(),
      name, phone, district, bloodGroup,
      activeDonor: isDonor, points: bonusPts, monthlyPoints: bonusPts,
      complaints: 0, pins: 0, blood: isDonor ? 1 : 0, kudos: 0, streak: 1
    };
    Store.state.users.push(newUser);
    if (isDonor) Store.state.donors.unshift({ id: Date.now(), name, group: bloodGroup, district, phone });
    Store.state.currentUserId = newUser.id;
    Store.save();
    document.getElementById('authModal').classList.add('hidden');
    this.updateHeaderUserUI();
    Services.renderBloodDonors();
    Services.renderLeaderboard();
    this.openOwnProfile();
    this.toast(`স্বাগতম, ${name}! নতুন অ্যাকাউন্ট তৈরি হয়েছে (+${bonusPts} পয়েন্ট)।`);
  },

  async logout() {
    if (window.IS_FIREBASE_CONFIGURED && window.fbAuth) {
      try { await window.fbAuth.signOut(); } catch (e) {}
    }
    Store.state.currentUserId = null;
    this._viewingUserId = null;
    Store._saveLocalOnly();
    this.updateHeaderUserUI();
    Services.renderLeaderboard();
    this.switchTab('home');
    this.toast(Store.state.lang === 'bn' ? 'লগআউট সম্পন্ন হয়েছে।' : 'Logged out.');
  },

  openOwnProfile() {
    const u = Store.getCurrentUser();
    if (!u) return document.getElementById('authModal').classList.remove('hidden');
    this._viewingUserId = u.id;
    this.complaintFilter = 'mine';
    this.renderProfile(u.id);
    this.switchTab('profile');
  },

  openPublicProfile(userId) {
    this._viewingUserId = userId;
    this.complaintFilter = 'mine';
    this.renderProfile(userId);
    this.switchTab('profile');
  },

  setComplaintFilter(mode) {
    this.complaintFilter = mode;
    if (this._viewingUserId) this.renderProfile(this._viewingUserId);
  },

  renderProfile(userId) {
    const u = Store.state.users.find(x => x.id === userId);
    if (!u) return document.getElementById('authModal').classList.remove('hidden');

    const isOwn = Store.state.currentUserId === u.id;
    const tier = Services.getTierInfo(u.points);
    const isBn = Store.state.lang === 'bn';

    document.getElementById('publicProfileNotice').classList.toggle('hidden', isOwn);
    document.getElementById('profEditBox').classList.toggle('hidden', !isOwn);
    document.getElementById('profLogoutBtn').classList.toggle('hidden', !isOwn);

    document.getElementById('profAvatar').textContent = (u.name || '?').charAt(0);
    document.getElementById('profName').textContent = u.name;
    const phonePart = isOwn && u.phone ? ` · ${u.phone}` : '';
    document.getElementById('profMeta').textContent = `${tier.name} · ${u.district} · ${u.bloodGroup}${phonePart}${u.activeDonor ? ' · Active Donor' : ''}`;
    document.getElementById('profPoints').textContent = u.points;

    const badges = [tier.name];
    if (u.blood >= 1) badges.push('Blood Donor');
    if (u.pins >= 2) badges.push('Map Guardian');
    if (u.kudos >= 5) badges.push('Community Appreciated');
    document.getElementById('profBadges').innerHTML = badges.map(b =>
      `<span class="px-2.5 py-1 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-[#047857]/40 text-[#047857] dark:text-emerald-400 text-xs font-bold">${b}</span>`
    ).join('');

    if (isOwn) {
      document.getElementById('editProfName').value = u.name;
      document.getElementById('editProfDistrict').value = u.district;
      document.getElementById('editProfBlood').value = u.bloodGroup;
      document.getElementById('editProfDonor').checked = u.activeDonor;
    }

    const mineBtn = document.getElementById('profTabMine');
    const allBtn = document.getElementById('profTabAll');
    if (mineBtn && allBtn) {
      mineBtn.className = this.complaintFilter === 'mine'
        ? 'px-3 py-1.5 bg-[#047857] text-white'
        : 'px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
      allBtn.className = this.complaintFilter === 'all'
        ? 'px-3 py-1.5 bg-[#047857] text-white'
        : 'px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    }

    const rows = this.complaintFilter === 'mine'
      ? Store.state.complaints.filter(c => c.userId === u.id)
      : Store.state.complaints;

    document.getElementById('trackerTableBody').innerHTML = rows.length
      ? rows.map(c => `
          <tr>
            <td class="p-3.5 font-mono font-bold text-[#047857] dark:text-emerald-400">${c.id}</td>
            <td class="p-3.5">${c.date}</td>
            <td class="p-3.5"><strong>${c.category}</strong><br><span class="text-slate-500 text-sm">${c.department} (${c.area})</span></td>
            <td class="p-3.5"><span class="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 font-bold text-xs">${c.status}</span></td>
            <td class="p-3.5">
              <select onchange="Services.updateComplaintStatus('${c.id}', this.value)" class="p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm">
                <option ${c.status === 'Submitted' ? 'selected' : ''}>Submitted</option>
                <option ${c.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                <option ${c.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
              </select>
            </td>
          </tr>
        `).join('')
      : `<tr><td colspan="5" class="p-5 text-center text-sm text-slate-500">${isBn ? 'এখনো কোনো অভিযোগ দাখিল করা হয়নি।' : 'No complaints filed yet.'}</td></tr>`;
  },

  renderDashboardKPIs() {
    const list = Store.state.complaints;
    document.getElementById('kpiTotalVal').textContent = list.length;
    document.getElementById('kpiPendingVal').textContent = list.filter(c => c.status === 'Submitted').length;
    document.getElementById('kpiProgressVal').textContent = list.filter(c => c.status === 'In Progress').length;
    document.getElementById('kpiResolvedVal').textContent = list.filter(c => c.status === 'Resolved').length;

    document.getElementById('homeRecentList').innerHTML = list.slice(0, 4).map(c => `
      <div class="py-3 flex items-center justify-between gap-2 text-sm">
        <div>
          <span class="font-mono font-bold text-[#047857] dark:text-emerald-400">${c.id}</span>
          <p class="font-semibold">${c.department} — ${c.area}</p>
        </div>
        <span class="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 font-semibold text-xs shrink-0">${c.status}</span>
      </div>
    `).join('');
  },

  toast(msg, type = 'success') {
    const box = document.getElementById('toastContainer');
    const el = document.createElement('div');
    const bg = type === 'warn' ? 'bg-amber-600' : type === 'error' ? 'bg-[#b91c1c]' : 'bg-[#047857]';
    el.className = `${bg} text-white text-sm font-semibold px-4 py-3 rounded-md shadow-lg pointer-events-auto`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
