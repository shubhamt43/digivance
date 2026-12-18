/**
 * Digivance Computer Academy — Interactive Vanilla JS Controller
 * Handles course filtering, live search, syllabus modal, scroll-spy capsule nav,
 * mobile navigation drawer, and validated demo booking persistence.
 */

const COURSES = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Engineering',
    category: 'web',
    categoryLabel: 'Web & Software',
    duration: '16 Weeks',
    level: 'Career Track',
    fee: '₹24,500',
    nextBatch: 'Jan 12, 2027',
    mentor: 'Vikramaditya Joshi',
    image: './src/assets/images/course_fullstack_web_1797596439932.jpg',
    imageAlt: 'Ultrawide monitor displaying clean source code on a software engineering desk',
    summary:
      'Build responsive web interfaces, RESTful backend APIs, relational databases, and automated GitHub Pages and cloud deployments from scratch.',
    tools: ['HTML5', 'CSS3', 'JavaScript ES2024', 'React', 'Node.js', 'PostgreSQL', 'Git & GitHub'],
    modules: [
      'Weeks 01–04: Semantic HTML5, Modern CSS Grid, Flexbox & Responsive Architecture',
      'Weeks 05–08: Vanilla JavaScript DOM Engineering, Async Fetch & State Patterns',
      'Weeks 09–12: Component UI Architecture, Node.js Express APIs & SQL Modeling',
      'Weeks 13–16: Authentication, Testing, CI/CD & Client Capstone Deployment',
    ],
  },
  {
    id: 'python-data-science',
    title: 'Python Programming & Data Science',
    category: 'data',
    categoryLabel: 'Data & Python',
    duration: '14 Weeks',
    level: 'Intermediate',
    fee: '₹22,000',
    nextBatch: 'Jan 18, 2027',
    mentor: 'Dr. Meera Krishnan',
    image: './src/assets/images/course_data_ai_1797596441042.jpg',
    imageAlt: 'Student inspecting machine learning curves and neural network visualizations',
    summary:
      'Master Python scripting, data cleaning with Pandas, SQL querying, statistical modeling, and visual reporting dashboards using real datasets.',
    tools: ['Python 3', 'NumPy', 'Pandas', 'SQL', 'Matplotlib', 'Scikit-Learn', 'JupyterLab'],
    modules: [
      'Weeks 01–03: Python Core Syntax, Data Structures & Automation Scripts',
      'Weeks 04–07: Data Wrangling with Pandas, NumPy & Relational SQL Queries',
      'Weeks 08–10: Exploratory Visualization, Probability & Regression Models',
      'Weeks 11–14: Predictive Analytics Capstone & Executive Dashboard Presentation',
    ],
  },
  {
    id: 'ui-ux-prototyping',
    title: 'UI/UX Design & Interactive Prototyping',
    category: 'design',
    categoryLabel: 'UI/UX & Design',
    duration: '10 Weeks',
    level: 'Beginner',
    fee: '₹16,500',
    nextBatch: 'Jan 25, 2027',
    mentor: 'Siddharth Kulkarni',
    svgType: 'design',
    summary:
      'Design clear digital products with typographic hierarchy, scalable component systems, glassmorphism surfaces, and developer-ready Figma specs.',
    tools: ['Figma', 'Auto Layout', 'Design Tokens', 'WCAG Accessibility', 'Prototyping', 'HTML/CSS Handoff'],
    modules: [
      'Weeks 01–02: Visual Hierarchy, Grid Math, Color Contrast & Typography',
      'Weeks 03–05: User Flows, Wireframing & Responsive Component Libraries',
      'Weeks 06–08: Interactive Prototyping, Micro-Animations & Usability Testing',
      'Weeks 09–10: Real Client Case Study & Portfolio Presentation',
    ],
  },
  {
    id: 'core-computing-office',
    title: 'Foundations of Computing & Office Automation',
    category: 'core',
    categoryLabel: 'Core Computing',
    duration: '8 Weeks',
    level: 'Beginner',
    fee: '₹9,500',
    nextBatch: 'Jan 15, 2027',
    mentor: 'Neha Patwardhan',
    svgType: 'core',
    summary:
      'Develop workplace fluency across operating systems, Advanced Excel formulas and pivot tables, professional documentation, and cloud collaboration.',
    tools: ['Windows & Linux Basics', 'Microsoft Excel', 'Pivot Tables', 'Word & Docs', 'Google Workspace', 'Cyber Hygiene'],
    modules: [
      'Weeks 01–02: Computer Architecture, File Systems, Typing Speed & Cloud Drives',
      'Weeks 03–05: Excel Formulas, XLOOKUP, Pivot Dashboards & Data Validation',
      'Weeks 06–07: Business Documents, Slide Storytelling & Mail Merge Workflows',
      'Weeks 08: Practical Office Productivity Assessment & Certification',
    ],
  },
  {
    id: 'cpp-dsa-intensive',
    title: 'C, C++ & Data Structures Intensive',
    category: 'web',
    categoryLabel: 'Web & Software',
    duration: '12 Weeks',
    level: 'Intermediate',
    fee: '₹15,000',
    nextBatch: 'Feb 01, 2027',
    mentor: 'Raghavendra Rao',
    svgType: 'dsa',
    summary:
      'Strengthen core computer science fundamentals with memory pointers, object-oriented C++, trees, graphs, and timed algorithmic problem solving.',
    tools: ['C11', 'Modern C++17', 'STL', 'GDB Debugger', 'Complexity Analysis', 'Git'],
    modules: [
      'Weeks 01–03: Pointers, Memory Allocation, Recursion & Bit Manipulation',
      'Weeks 04–06: Object-Oriented C++, Templates & Standard Template Library',
      'Weeks 07–09: Stacks, Queues, Trees, Heaps & Hash Maps',
      'Weeks 10–12: Graph Traversal, Dynamic Programming & Mock Coding Rounds',
    ],
  },
  {
    id: 'cloud-linux-git',
    title: 'Linux Administration, Git & Cloud Basics',
    category: 'core',
    categoryLabel: 'Core Computing',
    duration: '8 Weeks',
    level: 'Intermediate',
    fee: '₹14,000',
    nextBatch: 'Feb 08, 2027',
    mentor: 'Vikramaditya Joshi',
    svgType: 'cloud',
    summary:
      'Learn command-line fluency, Bash automation, branching workflows on GitHub, container fundamentals, and static/cloud application hosting.',
    tools: ['Ubuntu Linux', 'Bash Scripting', 'Git & GitHub', 'GitHub Pages', 'Docker', 'Nginx'],
    modules: [
      'Weeks 01–02: Linux Shell, Permissions, Processes & SSH Server Access',
      'Weeks 03–04: Bash Automation Scripts, Cron Jobs & Log Inspection',
      'Weeks 05–06: Git Branching, Pull Requests, Merge Resolution & Static Deploys',
      'Weeks 07–08: Docker Containers, Reverse Proxies & Live Server Lab',
    ],
  },
];

const SVG_ARTWORKS = {
  design: `
    <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="24" y="24" width="272" height="172" rx="18" fill="rgba(15,23,42,0.7)" stroke="rgba(125,211,252,0.28)" stroke-width="1.5"/>
      <rect x="44" y="46" width="112" height="128" rx="12" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.38)" stroke-width="1.2"/>
      <circle cx="100" cy="96" r="28" stroke="#38BDF8" stroke-width="1.6"/>
      <path d="M84 96L96 108L118 84" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="172" y="46" width="104" height="34" rx="10" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.16)"/>
      <rect x="172" y="92" width="104" height="34" rx="10" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.16)"/>
      <rect x="172" y="138" width="104" height="36" rx="18" fill="rgba(14,165,233,0.32)" stroke="rgba(125,211,252,0.55)"/>
      <line x1="188" y1="63" x2="246" y2="63" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
      <line x1="188" y1="109" x2="232" y2="109" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
      <line x1="196" y1="156" x2="252" y2="156" stroke="#F8FAFC" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  core: `
    <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="28" y="28" width="264" height="164" rx="16" fill="rgba(15,23,42,0.72)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <line x1="28" y1="64" x2="292" y2="64" stroke="rgba(255,255,255,0.14)"/>
      <line x1="108" y1="64" x2="108" y2="192" stroke="rgba(255,255,255,0.12)"/>
      <line x1="200" y1="64" x2="200" y2="192" stroke="rgba(255,255,255,0.12)"/>
      <line x1="28" y1="106" x2="292" y2="106" stroke="rgba(255,255,255,0.08)"/>
      <line x1="28" y1="148" x2="292" y2="148" stroke="rgba(255,255,255,0.08)"/>
      <rect x="44" y="40" width="84" height="12" rx="6" fill="rgba(56,189,248,0.45)"/>
      <rect x="120" y="79" width="64" height="12" rx="6" fill="#38BDF8" fill-opacity="0.65"/>
      <rect x="214" y="121" width="58" height="12" rx="6" fill="#F59E0B" fill-opacity="0.75"/>
      <rect x="44" y="121" width="48" height="12" rx="6" fill="rgba(255,255,255,0.22)"/>
      <rect x="120" y="162" width="52" height="12" rx="6" fill="#10B981" fill-opacity="0.65"/>
    </svg>
  `,
  dsa: `
    <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M160 52L96 106M160 52L224 106M96 106L64 162M96 106L128 162M224 106L192 162M224 106L256 162" stroke="rgba(125,211,252,0.48)" stroke-width="2"/>
      <circle cx="160" cy="52" r="20" fill="rgba(14,165,233,0.28)" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="96" cy="106" r="18" fill="rgba(15,23,42,0.85)" stroke="#7DD3FC" stroke-width="1.8"/>
      <circle cx="224" cy="106" r="18" fill="rgba(15,23,42,0.85)" stroke="#7DD3FC" stroke-width="1.8"/>
      <circle cx="64" cy="162" r="15" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      <circle cx="128" cy="162" r="15" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      <circle cx="192" cy="162" r="15" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      <circle cx="256" cy="162" r="15" fill="rgba(245,158,11,0.2)" stroke="#F59E0B" stroke-width="1.6"/>
    </svg>
  `,
  cloud: `
    <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="34" y="34" width="252" height="152" rx="16" fill="rgba(15,23,42,0.75)" stroke="rgba(125,211,252,0.28)" stroke-width="1.5"/>
      <path d="M62 84L78 98L62 112" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="90" y1="112" x2="156" y2="112" stroke="#F8FAFC" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="62" y1="140" x2="212" y2="140" stroke="rgba(203,213,225,0.4)" stroke-width="2" stroke-linecap="round"/>
      <line x1="62" y1="158" x2="180" y2="158" stroke="rgba(16,185,129,0.7)" stroke-width="2" stroke-linecap="round"/>
      <rect x="200" y="54" width="66" height="24" rx="12" fill="rgba(14,165,233,0.22)" stroke="rgba(125,211,252,0.45)"/>
    </svg>
  `,
};

const STORAGE_KEY = 'digivance_demo_bookings_v1';

const state = {
  category: 'all',
  level: 'all',
  search: '',
  activeCourseId: null,
};

// DOM Elements
const coursesGrid = document.getElementById('coursesGrid');
const coursesEmptyState = document.getElementById('coursesEmptyState');
const courseCountText = document.getElementById('courseCountText');
const filterTabs = document.querySelectorAll('.filter-capsule');
const courseSearch = document.getElementById('courseSearch');
const levelFilter = document.getElementById('levelFilter');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

const syllabusModal = document.getElementById('syllabusModal');
const modalCourseMeta = document.getElementById('modalCourseMeta');
const modalCourseTitle = document.getElementById('modalCourseTitle');
const modalCourseDesc = document.getElementById('modalCourseDesc');
const modalCourseFee = document.getElementById('modalCourseFee');
const modalCourseBatch = document.getElementById('modalCourseBatch');
const modalCourseMentor = document.getElementById('modalCourseMentor');
const modalSyllabusList = document.getElementById('modalSyllabusList');
const modalToolsList = document.getElementById('modalToolsList');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalDismissBtn = document.getElementById('modalDismissBtn');
const modalEnrollBtn = document.getElementById('modalEnrollBtn');

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileNavLinks = document.querySelectorAll('.mobile-capsule-link, .mobile-drawer-cta');
const capsuleNavLinks = document.querySelectorAll('.capsule-link');

const courseSelect = document.getElementById('courseSelect');
const demoBookingForm = document.getElementById('demoBookingForm');
const formFeedback = document.getElementById('formFeedback');
const savedInquiriesContainer = document.getElementById('savedInquiriesContainer');
const savedInquiriesList = document.getElementById('savedInquiriesList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

/**
 * Filter courses using current state
 */
function getFilteredCourses() {
  const query = state.search.trim().toLowerCase();
  return COURSES.filter((course) => {
    const matchesCategory = state.category === 'all' || course.category === state.category;
    const matchesLevel = state.level === 'all' || course.level === state.level;
    const matchesQuery =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.summary.toLowerCase().includes(query) ||
      course.categoryLabel.toLowerCase().includes(query) ||
      course.tools.some((tool) => tool.toLowerCase().includes(query));

    return matchesCategory && matchesLevel && matchesQuery;
  });
}

/**
 * Render Course Cards into DOM
 */
function renderCourses() {
  const filtered = getFilteredCourses();
  coursesGrid.replaceChildren();

  courseCountText.textContent = `Showing ${filtered.length} of ${COURSES.length} courses`;

  if (filtered.length === 0) {
    coursesEmptyState.hidden = false;
    return;
  }

  coursesEmptyState.hidden = true;

  filtered.forEach((course) => {
    const card = document.createElement('article');
    card.className = 'course-card glass-panel';

    // Visual container
    const visual = document.createElement('div');
    visual.className = 'course-visual';

    if (course.image) {
      const img = document.createElement('img');
      img.src = course.image;
      img.alt = course.imageAlt || course.title;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.onerror = () => {
        img.style.display = 'none';
        const fallback = document.createElement('div');
        fallback.className = 'course-svg-stage';
        fallback.innerHTML = SVG_ARTWORKS.cloud;
        visual.appendChild(fallback);
      };
      visual.appendChild(img);
    } else {
      const stage = document.createElement('div');
      stage.className = 'course-svg-stage';
      stage.innerHTML = SVG_ARTWORKS[course.svgType] || SVG_ARTWORKS.core;
      visual.appendChild(stage);
    }

    // Card Body
    const body = document.createElement('div');
    body.className = 'course-body';

    const meta = document.createElement('p');
    meta.className = 'course-meta';
    meta.textContent = `${course.categoryLabel} · ${course.duration} · ${course.level}`;

    const title = document.createElement('h3');
    title.className = 'course-title';
    title.textContent = course.title;

    const summary = document.createElement('p');
    summary.className = 'course-summary';
    summary.textContent = course.summary;

    const specs = document.createElement('div');
    specs.className = 'course-specs';

    const fee = document.createElement('span');
    fee.className = 'course-fee tabular-nums';
    fee.textContent = course.fee;

    const batch = document.createElement('span');
    batch.className = 'course-batch tabular-nums';
    batch.textContent = `Starts ${course.nextBatch}`;

    specs.append(fee, batch);

    const actions = document.createElement('div');
    actions.className = 'course-actions';

    const syllabusBtn = document.createElement('button');
    syllabusBtn.type = 'button';
    syllabusBtn.className = 'capsule-btn capsule-btn-glass';
    syllabusBtn.textContent = 'View Syllabus';
    syllabusBtn.addEventListener('click', () => openSyllabusModal(course.id));

    const enrollBtn = document.createElement('button');
    enrollBtn.type = 'button';
    enrollBtn.className = 'capsule-btn capsule-btn-primary';
    enrollBtn.textContent = 'Enroll';
    enrollBtn.addEventListener('click', () => jumpToEnrollment(course.title));

    actions.append(syllabusBtn, enrollBtn);
    body.append(meta, title, summary, specs, actions);
    card.append(visual, body);
    coursesGrid.appendChild(card);
  });
}

/**
 * Populate Course Dropdown in Booking Form
 */
function populateCourseDropdown() {
  COURSES.forEach((course) => {
    const option = document.createElement('option');
    option.value = course.title;
    option.textContent = `${course.title} (${course.duration})`;
    courseSelect.appendChild(option);
  });
}

/**
 * Syllabus Modal Controls
 */
function openSyllabusModal(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;

  state.activeCourseId = course.id;
  modalCourseMeta.textContent = `${course.categoryLabel} · ${course.duration} · ${course.level}`;
  modalCourseTitle.textContent = course.title;
  modalCourseDesc.textContent = course.summary;
  modalCourseFee.textContent = course.fee;
  modalCourseBatch.textContent = course.nextBatch;
  modalCourseMentor.textContent = course.mentor;
  modalToolsList.textContent = course.tools.join('  ·  ');

  modalSyllabusList.replaceChildren();
  course.modules.forEach((modText) => {
    const li = document.createElement('li');
    const [weekLabel, ...rest] = modText.split(':');
    const strong = document.createElement('strong');
    strong.textContent = `${weekLabel}:`;
    li.append(strong, document.createTextNode(rest.join(':')));
    modalSyllabusList.appendChild(li);
  });

  syllabusModal.hidden = false;
  document.body.style.overflow = 'hidden';
  closeModalBtn.focus();
}

function closeSyllabusModal() {
  syllabusModal.hidden = true;
  document.body.style.overflow = '';
  state.activeCourseId = null;
}

function jumpToEnrollment(courseTitle) {
  if (courseTitle) {
    courseSelect.value = courseTitle;
  }
  const contactSection = document.getElementById('contact');
  contactSection.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    document.getElementById('studentName').focus({ preventScroll: true });
  }, 350);
}

/**
 * Mobile Navigation Drawer
 */
function setMobileDrawerOpen(isOpen) {
  mobileDrawer.hidden = !isOpen;
  mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
}

/**
 * Scroll-Spy for Capsule Navigation
 */
function initScrollSpy() {
  const sectionIds = ['overview', 'courses', 'labs', 'outcomes', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          capsuleNavLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === activeId);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Demo Booking Validation & localStorage Persistence
 */
function loadSavedBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function renderSavedBookings() {
  const bookings = loadSavedBookings();
  savedInquiriesList.replaceChildren();

  if (bookings.length === 0) {
    savedInquiriesContainer.hidden = true;
    return;
  }

  savedInquiriesContainer.hidden = false;
  bookings.slice(0, 3).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} · ${item.course} (${item.batch})`;
    savedInquiriesList.appendChild(li);
  });
}

function setFieldError(inputEl, errorEl, message) {
  if (message) {
    inputEl.classList.add('has-error');
    errorEl.textContent = message;
  } else {
    inputEl.classList.remove('has-error');
    errorEl.textContent = '';
  }
}

const OWNER_WHATSAPP_NUMBER = '917058871148';

function buildWhatsAppMessage(booking) {
  const lines = [
    'Hello Digivance Team,',
    'I would like to book a Free Demo Class.',
    '',
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Course: ${booking.course}`,
    `Preferred Batch: ${booking.batch}`,
    `Background / Goal: ${booking.goal || 'Not specified'}`,
  ];
  return lines.join('\n');
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function triggerWhatsAppRedirect(url) {
  const tempLink = document.createElement('a');
  tempLink.href = url;
  tempLink.target = '_blank';
  tempLink.rel = 'noopener noreferrer';
  tempLink.style.display = 'none';
  document.body.appendChild(tempLink);
  tempLink.click();
  tempLink.remove();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById('studentName');
  const phoneInput = document.getElementById('studentPhone');
  const emailInput = document.getElementById('studentEmail');
  const goalInput = document.getElementById('studentGoal');
  const batchSelect = document.getElementById('batchSelect');

  const errorName = document.getElementById('errorName');
  const errorPhone = document.getElementById('errorPhone');
  const errorEmail = document.getElementById('errorEmail');
  const errorCourse = document.getElementById('errorCourse');

  const nameVal = nameInput.value.trim();
  const phoneVal = phoneInput.value.trim();
  const emailVal = emailInput.value.trim();
  const courseVal = courseSelect.value;

  let isValid = true;

  if (nameVal.length < 2) {
    setFieldError(nameInput, errorName, 'Please enter your full name.');
    isValid = false;
  } else {
    setFieldError(nameInput, errorName, '');
  }

  const digitsOnly = phoneVal.replace(/\D/g, '');
  if (digitsOnly.length < 8) {
    setFieldError(phoneInput, errorPhone, 'Enter a valid phone number (at least 8 digits).');
    isValid = false;
  } else {
    setFieldError(phoneInput, errorPhone, '');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailVal)) {
    setFieldError(emailInput, errorEmail, 'Enter a valid email address.');
    isValid = false;
  } else {
    setFieldError(emailInput, errorEmail, '');
  }

  if (!courseVal) {
    setFieldError(courseSelect, errorCourse, 'Select a course track.');
    isValid = false;
  } else {
    setFieldError(courseSelect, errorCourse, '');
  }

  formFeedback.hidden = false;

  if (!isValid) {
    formFeedback.className = 'form-feedback is-error';
    formFeedback.textContent = 'Please fix the highlighted fields before submitting your demo booking.';
    return;
  }

  const booking = {
    name: nameVal,
    email: emailVal,
    phone: phoneVal,
    course: courseVal,
    batch: batchSelect.value,
    goal: goalInput.value.trim(),
    createdAt: new Date().toISOString(),
  };

  const existing = loadSavedBookings();
  const updated = [booking, ...existing].slice(0, 5);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }

  const whatsappMessage = buildWhatsAppMessage(booking);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  // Render confirmation with direct WhatsApp launch & copy fallback
  formFeedback.className = 'form-feedback is-success';
  formFeedback.replaceChildren();

  const statusText = document.createElement('p');
  statusText.style.margin = '0';
  statusText.textContent = `Seat details ready for ${nameVal} (${courseVal}). Opening WhatsApp to send your inquiry to +91 70588 71148.`;

  const actionRow = document.createElement('div');
  actionRow.className = 'whatsapp-actions-row';

  const whatsappLink = document.createElement('a');
  whatsappLink.href = whatsappUrl;
  whatsappLink.target = '_blank';
  whatsappLink.rel = 'noopener noreferrer';
  whatsappLink.className = 'capsule-btn capsule-btn-whatsapp';
  whatsappLink.textContent = 'Send on WhatsApp (+91 70588 71148)';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'capsule-btn capsule-btn-glass';
  copyBtn.style.minHeight = '40px';
  copyBtn.style.padding = '8px 16px';
  copyBtn.style.fontSize = '0.85rem';
  copyBtn.textContent = 'Copy Details';
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Details';
      }, 2000);
    } catch {
      copyBtn.textContent = 'Copy Unavailable';
    }
  });

  actionRow.append(whatsappLink, copyBtn);
  formFeedback.append(statusText, actionRow);

  // Automatically launch WhatsApp with pre-filled details
  triggerWhatsAppRedirect(whatsappUrl);

  demoBookingForm.reset();
  renderSavedBookings();
}

/**
 * Event Listeners & Initialization
 */
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.category = tab.dataset.category;
    filterTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderCourses();
  });
});

courseSearch.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderCourses();
});

levelFilter.addEventListener('change', (e) => {
  state.level = e.target.value;
  renderCourses();
});

resetFiltersBtn.addEventListener('click', () => {
  state.category = 'all';
  state.level = 'all';
  state.search = '';
  courseSearch.value = '';
  levelFilter.value = 'all';
  filterTabs.forEach((t) => {
    const active = t.dataset.category === 'all';
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  renderCourses();
});

closeModalBtn.addEventListener('click', closeSyllabusModal);
modalDismissBtn.addEventListener('click', closeSyllabusModal);

modalEnrollBtn.addEventListener('click', () => {
  const course = COURSES.find((c) => c.id === state.activeCourseId);
  closeSyllabusModal();
  jumpToEnrollment(course ? course.title : '');
});

syllabusModal.addEventListener('click', (e) => {
  if (e.target === syllabusModal) {
    closeSyllabusModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !syllabusModal.hidden) {
    closeSyllabusModal();
  }
});

mobileMenuToggle.addEventListener('click', () => {
  const isOpen = mobileDrawer.hidden;
  setMobileDrawerOpen(isOpen);
});

mobileNavLinks.forEach((link) => {
  link.addEventListener('click', () => setMobileDrawerOpen(false));
});

demoBookingForm.addEventListener('submit', handleFormSubmit);

clearHistoryBtn.addEventListener('click', () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  renderSavedBookings();
});

// Boot application
populateCourseDropdown();
renderCourses();
renderSavedBookings();
initScrollSpy();
