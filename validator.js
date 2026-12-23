/* =========================================================
   MODULE 3: INPUT VALIDATOR
   ========================================================= */
const Validator = {
  clear(ids) {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.textContent = ''; el.classList.add('hidden'); }
    });
  },
  showError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; el.classList.remove('hidden'); }
  },
  normalizeBdPhone(raw) {
    const bnDigits = '০১২৩৪৫৬৭৮৯';
    let s = String(raw || '').trim().replace(/[০-৯]/g, d => bnDigits.indexOf(d));
    s = s.replace(/[\s\-()]/g, '');
    if (s.startsWith('+88')) s = s.slice(3);
    else if (s.startsWith('88') && s.length === 13) s = s.slice(2);
    return s;
  },
  isValidBdPhone(phone) {
    return /^01[3-9]\d{8}$/.test(this.normalizeBdPhone(phone));
  },
  isValidEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(str || '').trim());
  },
  phoneToAuthEmail(phone) {
    return `${this.normalizeBdPhone(phone)}@nagorikbondhu.app`;
  }
};
