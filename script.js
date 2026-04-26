
// ── HealthConnect Doctor Demo Website — script.js ──

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// Nav Scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  });
});

// App Screen Management
const docScreens = {
  language: document.getElementById('screen-language'),
  login: document.getElementById('screen-login'),
  home: document.getElementById('screen-home'),
  patient: document.getElementById('screen-patient'),
  call: document.getElementById('screen-call'),
  prescription: document.getElementById('screen-prescription')
};

function showDoctorScreen(name) {
  Object.values(docScreens).forEach(s => s && s.classList.remove('active'));
  if (docScreens[name]) docScreens[name].classList.add('active');
  
  // Highlight sidebar
  document.querySelectorAll('.screen-btn').forEach(b => {
    b.classList.toggle('active-btn', b.dataset.screen === name);
  });
}

// Side buttons
document.querySelectorAll('.screen-btn').forEach(btn => {
  btn.addEventListener('click', () => showDoctorScreen(btn.dataset.screen));
});

// Language card selection
document.querySelectorAll('.lang-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.lang-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    if (typeof applyLanguage === 'function') applyLanguage(card.dataset.code);
    showToast(`Language set to ${card.querySelector('.native').textContent}.`);
    setTimeout(() => showDoctorScreen('login'), 1200);
  });
});

// Login Flow
let otpSent = false;
const docLoginBtn = document.getElementById('doc-login-btn');
docLoginBtn && docLoginBtn.addEventListener('click', () => {
  if (!otpSent) {
    document.getElementById('doc-otp-row').classList.add('visible');
    docLoginBtn.textContent = 'Verify Login';
    otpSent = true;
    showToast('OTP sent to secured mobile');
  } else {
    docLoginBtn.textContent = 'Verifying...';
    setTimeout(() => {
      showToast('Login successful! Welcolme Dr. Mehta 👋');
      showDoctorScreen('home');
      otpSent = false;
      docLoginBtn.textContent = 'Send OTP';
      document.getElementById('doc-otp-row').classList.remove('visible');
    }, 1000);
  }
});

// Prescription Flow
function sendPrescription() {
  const btn = document.getElementById('rx-status-btn');
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Rx Sent Successfully!';
    btn.style.background = 'var(--safe)';
    showToast('Digital Prescription securely sent.');
    setTimeout(() => {
      showDoctorScreen('home');
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Rx to Patient';
      btn.style.background = 'var(--primary)';
    }, 2000);
  }, 1200);
}

// ── i18n Translation ──
const i18nDoc = {
  'en': {
    'docLogin': 'Doctor Login',
    'docTagline': 'Welcome back, securely access your dashboard',
    'phoneLbl': '📱 Registered Phone Number',
    'otpBtn': 'Send OTP',
    'ptQueue': '👨‍👩‍👧 Next in Queue'
  },
  'hi': {
    'docLogin': 'डॉक्टर लॉगिन',
    'docTagline': 'अपने डैशबोर्ड तक सुरक्षित पहुंच प्राप्त करें',
    'phoneLbl': '📱 पंजीकृत फ़ोन नंबर',
    'otpBtn': 'OTP भेजें',
    'ptQueue': '👨‍👩‍👧 कतार में अगला'
  },
  'ta': {
    'docLogin': 'மருத்துவர் உள்ளிடு',
    'docTagline': 'உங்கள் டாஷ்போர்டை அணுகவும்',
    'phoneLbl': '📱 பதிவு எண்',
    'otpBtn': 'OTP அனுப்பு',
    'ptQueue': '👨‍👩‍👧 வரிசையில் அடுத்து'
  },
  'te': {
    'docLogin': 'లాగిన్',
    'docTagline': 'మీ డ్యాష్‌బోర్డ్‌ను యాక్సెస్ చేయండి',
    'phoneLbl': '📱 నమోదైన ఫోన్ నంబర్',
    'otpBtn': 'OTP పంపండి',
    'ptQueue': '👨‍👩‍👧 క్యూలో తదుపరి'
  },
  'mr': {
    'docLogin': 'डॉक्टर लॉगिन',
    'docTagline': 'तुमच्या डॅशबोर्डवर सुरक्षितपणे प्रवेश करा',
    'phoneLbl': '📱 नोंदणीकृत फोन नंबर',
    'otpBtn': 'OTP पाठवा',
    'ptQueue': '👨‍👩‍👧 रांगेत पुढील'
  },
  'bn': {
    'docLogin': 'ডাক্তার লগইন',
    'docTagline': 'আপনার ড্যাশবোর্ড অ্যাক্সেস করুন',
    'phoneLbl': '📱 নথিভুক্ত ফোন নম্বর',
    'otpBtn': 'OTP পাঠান',
    'ptQueue': '👨‍👩‍👧 লাইনে পরবর্তী'
  },
  'kn': {
    'docLogin': 'ವೈದ್ಯರ ಲಾಗಿನ್',
    'docTagline': 'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶಿಸಿ',
    'phoneLbl': '📱 ನೋಂದಾಯಿತ ಫೋನ್ ಸಂಖ್ಯೆ',
    'otpBtn': 'OTP ಕಳುಹಿಸಿ',
    'ptQueue': '👨‍👩‍👧 ಸರದಿಯಲ್ಲಿ ಮುಂದಿನವರು'
  },
  'ml': {
    'docLogin': 'ഡോക്ടർ ലോഗിൻ',
    'docTagline': 'നിങ്ങളുടെ ഡാഷ്‌ബോർഡ് പ്രവേശിക്കുക',
    'phoneLbl': '📱 രജിസ്റ്റർ ചെയ്ത ഫോൺ നമ്പർ',
    'otpBtn': 'OTP അയയ്ക്കുക',
    'ptQueue': '👨‍👩‍👧 ക്യൂവിൽ അടുത്തത്'
  }
};

function applyLanguage(code) {
  const t = i18nDoc[code] || i18nDoc['en'];
  const eLogTitle = document.getElementById('trans-login-title');
  const eLogSub = document.getElementById('trans-login-sub');
  const ePh = document.getElementById('trans-ph-lbl');
  const eBtn = document.getElementById('doc-login-btn');
  const eQueue = document.getElementById('trans-queue');
  
  if(eLogTitle) eLogTitle.textContent = t.docLogin;
  if(eLogSub) eLogSub.textContent = t.docTagline;
  if(ePh) ePh.textContent = t.phoneLbl;
  if(eBtn && !otpSent) eBtn.textContent = t.otpBtn;
  if(eQueue) eQueue.textContent = t.ptQueue;
}

// Init
showDoctorScreen('language');
