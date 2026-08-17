/* School ERP Guide — data & interactivity */

const COMPONENTS = [
  {
    id: "A",
    title: "Student Information Management (SIS)",
    tier: "standard",
    summary: "The heart of any School ERP — one master record per student with bio, contacts, class, documents, and history.",
    features: [
      "Student profile (name, DOB, contacts, medical)",
      "Sibling / family linking",
      "Class, section, house, stream allocation",
      "Academic year & session management",
      "Admission number / student ID generation",
      "Document vault (TC, birth certificate, photos)",
      "Student timeline / activity log",
      "APAAR ID & UDISE+ fields (India policy)",
      "Special needs / IEP flags",
      "Alumni conversion on exit"
    ]
  },
  {
    id: "B",
    title: "Admission & Enrollment",
    tier: "standard",
    summary: "Manages enquiries from first contact to confirmed seat — forms, tests, offers, and document verification.",
    features: [
      "Online enquiry / application form",
      "Admission pipeline (CRM stages)",
      "Entrance test scheduling & scoring",
      "Seat capacity & waitlist",
      "Offer letter & fee challan",
      "Document checklist & verification",
      "RTE / quota / category management",
      "Sibling priority & staff ward rules",
      "Multi-campus admission routing",
      "WhatsApp admission chatbot"
    ]
  },
  {
    id: "C",
    title: "Parent Portal / App",
    tier: "standard",
    summary: "Lets parents see their child's attendance, fees, homework, and results — via mobile app, web, or WhatsApp.",
    features: [
      "Android & iOS parent apps",
      "Web parent portal",
      "View attendance, fees, results, homework",
      "Push notifications",
      "Multi-child switcher",
      "Leave application for child",
      "Feedback / grievance tickets",
      "WhatsApp as primary channel",
      "Vernacular language UI (Hindi, regional)",
      "Daily nursery report (meals, naps)"
    ]
  },
  {
    id: "D",
    title: "Teacher Portal / App",
    tier: "standard",
    summary: "Daily tools for teachers — mark attendance, enter marks, assign homework, view timetable, apply leave.",
    features: [
      "Teacher mobile app",
      "Class roster & student profiles",
      "Marks / grade entry",
      "Attendance marking",
      "Homework assign & review",
      "Timetable & substitution view",
      "Leave apply & balance",
      "Lesson plan upload",
      "AI lesson / quiz generation",
      "Substitute teacher suggestions"
    ]
  },
  {
    id: "E",
    title: "Academic Management",
    tier: "standard",
    summary: "Structures what is taught — subjects, syllabus, timetables, homework, and NEP-aligned holistic tracking.",
    features: [
      "Subject / course master",
      "Syllabus & chapter mapping",
      "Lesson plans",
      "Homework / assignments",
      "Digital content / LMS lite",
      "Timetable generation (manual + auto)",
      "Period / bell schedule",
      "Co-curricular / activity tracking",
      "Competency / learning outcome tags",
      "Holistic Progress Card (HPC) support"
    ]
  },
  {
    id: "F",
    title: "Attendance",
    tier: "standard",
    summary: "Tracks who is present — daily or period-wise — and alerts parents instantly when a child is absent.",
    features: [
      "Manual daily attendance",
      "Period-wise attendance",
      "Biometric integration",
      "RFID / smart card",
      "QR code attendance",
      "Face recognition attendance",
      "GPS / geofenced staff attendance",
      "Instant parent absent alerts (SMS/WhatsApp)",
      "Attendance heatmaps & trends",
      "WhatsApp-derived absence detection"
    ]
  },
  {
    id: "G",
    title: "Examination & Assessment",
    tier: "standard",
    summary: "Plans exams, collects marks, applies grading rules, and prints board-format report cards.",
    features: [
      "Exam setup (FA/SA/term)",
      "Marks entry & moderation",
      "Grade scales / CBSE grading",
      "ICSE / state board formats",
      "Report card generation (PDF/print)",
      "Custom report card designer",
      "Result analysis (subject/class)",
      "Online exams",
      "Rubrics / competency scoring",
      "AI question paper generation"
    ]
  },
  {
    id: "H",
    title: "Fee & Finance",
    tier: "standard",
    summary: "Fee structures, invoicing, online payments (UPI/cards), concessions, defaulter tracking, and accounting export.",
    features: [
      "Fee structure / heads / installments",
      "Invoicing & receipts",
      "Online payments (cards, net banking, UPI)",
      "Payment gateway (Razorpay, Paytm, Cashfree)",
      "Concessions / scholarships / sibling discounts",
      "Late fee rules",
      "Defaulter lists & reminders",
      "WhatsApp/SMS fee reminders",
      "Accounting export (Tally/QuickBooks)",
      "Multi-branch fee consolidation",
      "Canteen wallet / prepaid"
    ]
  },
  {
    id: "I",
    title: "Communication",
    tier: "standard",
    summary: "Sends circulars, notices, and alerts through SMS, email, in-app messages, and WhatsApp Business API.",
    features: [
      "Noticeboard / circulars",
      "SMS gateway",
      "Email broadcasts",
      "In-app messaging",
      "WhatsApp Business API broadcasts",
      "Template library (fee, absent, PTM)",
      "PTM scheduling",
      "Emergency blast",
      "Two-way parent chat with audit",
      "Vernacular message templates"
    ]
  },
  {
    id: "J",
    title: "Transport",
    tier: "diff",
    summary: "Manages bus routes, vehicle assignments, drivers, GPS tracking, and transport fee linkage.",
    features: [
      "Route / stop / vehicle master",
      "Student–route assignment",
      "Driver / attendant records",
      "GPS live tracking",
      "Boarding / alighting alerts",
      "Transport fee linkage",
      "Vehicle maintenance logs"
    ]
  },
  {
    id: "K",
    title: "Library",
    tier: "diff",
    summary: "Catalogues books, handles issue/return, calculates fines, and optionally tracks digital resources.",
    features: [
      "Catalog / accession",
      "Issue / return / renew",
      "Fine calculation",
      "Barcode / QR scanning",
      "Digital library / e-resources",
      "Reading habit reports"
    ]
  },
  {
    id: "L",
    title: "HR & Payroll",
    tier: "diff",
    summary: "Staff records, attendance, leave, salary processing, and statutory deductions for school employees.",
    features: [
      "Staff master & roles",
      "Staff attendance / leave",
      "Payroll & salary slips",
      "Statutory deductions (PF/ESI)",
      "Recruitment / applicant tracking",
      "Appraisal / performance",
      "Substitute allocation",
      "Biometric staff attendance"
    ]
  },
  {
    id: "M",
    title: "Inventory & Assets",
    tier: "diff",
    summary: "Tracks school store stock, purchase orders, lab consumables, and fixed assets like IT equipment.",
    features: [
      "Store / stock items",
      "Purchase requests / PO",
      "Asset register (labs, IT, furniture)",
      "Vendor management",
      "Lab consumables tracking"
    ]
  },
  {
    id: "N",
    title: "Hostel / Residential",
    tier: "diff",
    summary: "Room allocation, mess plans, visitor logs, and warden dashboards for boarding schools.",
    features: [
      "Room / bed allocation",
      "Mess / meal plans",
      "Visitor logs",
      "Outpass / leave",
      "Warden dashboards",
      "Health / infirmary notes"
    ]
  },
  {
    id: "O",
    title: "AI Features",
    tier: "emerging",
    summary: "Emerging capabilities — chatbots, predictive analytics, AI content, and smart attendance using ML.",
    features: [
      "Conversational school assistant (NLP)",
      "WhatsApp AI Q&A for parents",
      "AI lessons, PPT, quizzes, homework",
      "Face recognition attendance",
      "AI admissions agents",
      "Substitute teacher AI",
      "Fee / attendance risk prediction",
      "WhatsApp chat export → ERP data",
      "AI report-card remarks"
    ]
  },
  {
    id: "P",
    title: "Analytics, Mobile & Security",
    tier: "standard",
    summary: "Dashboards for principals, native mobile apps, role-based access, audit logs, and data compliance.",
    features: [
      "Role-based dashboards (principal, admin, teacher)",
      "Fee collection dashboards",
      "Academic performance analytics",
      "Custom report builder",
      "Multi-branch roll-up reports",
      "Early-warning / at-risk students",
      "Excel/PDF export",
      "Android & iOS native apps",
      "PWA & offline sync",
      "RBAC, audit logs, SSO",
      "Encryption, ISO 27001, DPDP alignment"
    ]
  }
];

const FEATURE_TIERS = {
  standard: [
    "Student master profile & class allocation",
    "Basic admission enquiry & enrollment",
    "Daily attendance + parent alerts",
    "Fee structure, invoicing & online payments (UPI)",
    "Exam setup, marks entry & report cards",
    "Parent & teacher mobile apps",
    "Circulars via SMS / email / app",
    "Teacher profiles & class assignment",
    "Admin dashboards & Excel/PDF export",
    "Role-based access control (RBAC)",
    "Timetable & homework management",
    "Noticeboard & PTM scheduling"
  ],
  differentiator: [
    "WhatsApp Business API (no forced app)",
    "Hindi & regional language UI",
    "CBSE / ICSE / state board report card designer",
    "Admission CRM pipeline with waitlist",
    "GPS transport live tracking",
    "Biometric / RFID / QR attendance",
    "Multi-branch group dashboard",
    "UPI auto-reconciliation",
    "Offline-capable teacher app",
    "APAAR ID & UDISE+ export",
    "NEP Holistic Progress Card (HPC)",
    "Fee defaulter prediction",
    "Canteen wallet / QR gate pass",
    "Custom domain / white-label parent app",
    "Tally / QuickBooks accounting export"
  ],
  emerging: [
    "AI WhatsApp Q&A on live ERP data",
    "AI lesson & quiz generation for teachers",
    "Face recognition attendance (with consent)",
    "AI admissions counsellor on WhatsApp",
    "Substitute teacher AI suggestions",
    "Attendance & performance early-warning",
    "WhatsApp chat export → structured ERP data",
    "AI report-card remark drafting",
    "Competency / rubric-based NEP assessment",
    "DigiLocker-aware document workflows"
  ]
};

const BUILD_PHASES = {
  mvp: [
    "Student master + basic admission enquiry",
    "Attendance + WhatsApp/SMS parent notify",
    "Fees + UPI + receipts + defaulter lists",
    "Exams + CBSE-style report cards",
    "Circulars (WhatsApp/SMS + app)",
    "Parent & Teacher Android apps",
    "Admin web dashboard + RBAC",
    "Basic analytics & Excel/PDF export"
  ],
  phase2: [
    "WhatsApp Business API native integration",
    "Multi-branch HQ dashboard",
    "Transport GPS lite",
    "HPC (Holistic Progress Card) templates",
    "APAAR / UDISE+ export assist",
    "Admission CRM pipeline",
    "Offline sync for teacher app",
    "Canteen wallet & QR gate pass",
    "Hindi UI rollout"
  ],
  phase3: [
    "Conversational AI assistant on live data",
    "Predictive fee defaulters & at-risk students",
    "Face attendance (privacy/consent framework)",
    "AI content for teachers",
    "Substitute teacher AI",
    "iOS parent app & enterprise pack"
  ]
};

const ERP_PRODUCTS = [
  { id: "fedena", name: "Fedena", region: "india", type: "Modular · transparent pricing" },
  { id: "entab", name: "Entab", region: "india", type: "Enterprise · CBSE depth" },
  { id: "teachmint", name: "Teachmint", region: "india", type: "Mobile + LMS + AI boards" },
  { id: "schoolpad", name: "SchoolPad", region: "india", type: "Classic full ERP" },
  { id: "vidyalaya", name: "Vidyalaya", region: "india", type: "Biometric + payments" },
  { id: "openeducat", name: "OpenEduCat", region: "india", type: "Open source · 70+ modules" },
  { id: "pathshala", name: "Pathshala", region: "india", type: "Affordable India boards" },
  { id: "chatmadi", name: "Chatmadi", region: "india", type: "WhatsApp-first + AI" },
  { id: "powerschool", name: "PowerSchool", region: "global", type: "US district SIS" },
  { id: "blackbaud", name: "Blackbaud", region: "global", type: "Private school suite" },
  { id: "facts", name: "FACTS", region: "global", type: "Tuition + SIS" },
  { id: "veracross", name: "Veracross", region: "global", type: "Independent schools" },
  { id: "classter", name: "Classter", region: "global", type: "Modular cloud SIS" },
  { id: "gradelink", name: "Gradelink", region: "global", type: "Small private schools" }
];

/* Matrix: feature key → { productId: Y|P|?|N } */
const MATRIX = [
  { feature: "Student Management", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "Admission", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "Parent Portal", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "Teacher Management", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "Timetable", fedena: "Y", entab: "Y", teachmint: "?", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "Manual Attendance", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "Biometric", fedena: "P", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "?", powerschool: "?", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "RFID", fedena: "P", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "?", powerschool: "?", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "QR Attendance", fedena: "?", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "?", openeducat: "?", pathshala: "?", chatmadi: "?", powerschool: "?", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "Face Recognition", fedena: "?", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "?", openeducat: "?", pathshala: "Y", chatmadi: "?", powerschool: "?", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "Exams & Report Cards", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "CBSE Report Cards", fedena: "Y", entab: "Y", teachmint: "?", schoolpad: "Y", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "Y", powerschool: "N", blackbaud: "N", facts: "N", veracross: "N", classter: "?", gradelink: "N" },
  { feature: "Online Exams", fedena: "Y", entab: "?", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "?", chatmadi: "?", powerschool: "Y", blackbaud: "?", facts: "?", veracross: "?", classter: "Y", gradelink: "?" },
  { feature: "Online Fee Payment", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "?", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "Y" },
  { feature: "UPI Payments", fedena: "?", entab: "Y", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "Y", powerschool: "N", blackbaud: "N", facts: "N", veracross: "N", classter: "?", gradelink: "N" },
  { feature: "WhatsApp", fedena: "?", entab: "Y", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "Y", powerschool: "N", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "SMS", fedena: "Y", entab: "Y", teachmint: "?", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "?", powerschool: "Y", blackbaud: "?", facts: "Y", veracross: "?", classter: "?", gradelink: "P" },
  { feature: "GPS Transport", fedena: "P", entab: "Y", teachmint: "?", schoolpad: "Y", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "Y", powerschool: "?", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "Library", fedena: "Y", entab: "Y", teachmint: "?", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "?", blackbaud: "?", facts: "?", veracross: "Y", classter: "?", gradelink: "?" },
  { feature: "Hostel", fedena: "Y", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "?", blackbaud: "?", facts: "?", veracross: "Y", classter: "?", gradelink: "?" },
  { feature: "HR & Payroll", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "?", facts: "Y", veracross: "Y", classter: "Y", gradelink: "?" },
  { feature: "Inventory", fedena: "?", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "?", powerschool: "?", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "Y" },
  { feature: "LMS / Digital Content", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "?", vidyalaya: "Y", openeducat: "Y", pathshala: "?", chatmadi: "?", powerschool: "Y", blackbaud: "Y", facts: "?", veracross: "?", classter: "Y", gradelink: "?" },
  { feature: "Multi-branch", fedena: "Y", entab: "Y", teachmint: "?", schoolpad: "?", vidyalaya: "Y", openeducat: "Y", pathshala: "Y", chatmadi: "Y", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "?" },
  { feature: "Open API", fedena: "Y", entab: "?", teachmint: "?", schoolpad: "?", vidyalaya: "?", openeducat: "Y", pathshala: "Y", chatmadi: "?", powerschool: "Y", blackbaud: "Y", facts: "Y", veracross: "Y", classter: "Y", gradelink: "?" },
  { feature: "Android Parent App", fedena: "Y", entab: "Y", teachmint: "Y", schoolpad: "Y", vidyalaya: "Y", openeducat: "?", pathshala: "Y", chatmadi: "?", powerschool: "Y", blackbaud: "?", facts: "Y", veracross: "?", classter: "Y", gradelink: "Y" },
  { feature: "iOS Parent App", fedena: "Y", entab: "?", teachmint: "Y", schoolpad: "?", vidyalaya: "?", openeducat: "?", pathshala: "Y", chatmadi: "?", powerschool: "Y", blackbaud: "?", facts: "Y", veracross: "?", classter: "Y", gradelink: "Y" },
  { feature: "AI Chatbot", fedena: "?", entab: "Y", teachmint: "Y", schoolpad: "?", vidyalaya: "?", openeducat: "?", pathshala: "?", chatmadi: "Y", powerschool: "Y", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" },
  { feature: "AI Analytics", fedena: "?", entab: "Y", teachmint: "Y", schoolpad: "?", vidyalaya: "?", openeducat: "?", pathshala: "?", chatmadi: "?", powerschool: "Y", blackbaud: "?", facts: "?", veracross: "?", classter: "?", gradelink: "?" }
];

function tierLabel(tier) {
  const map = { standard: "Standard", diff: "Differentiator", emerging: "Emerging" };
  const cls = { standard: "standard", diff: "diff", emerging: "emerging" };
  return `<span class="tag ${cls[tier]}">${map[tier]}</span>`;
}

function renderComponents() {
  const root = document.getElementById("componentsAccordion");
  root.innerHTML = COMPONENTS.map((c, i) => `
    <div class="acc-item${i === 0 ? " open" : ""}" data-search="${c.title.toLowerCase()} ${c.summary.toLowerCase()}">
      <button type="button" class="acc-trigger" aria-expanded="${i === 0}">
        <span class="code">${c.id}</span>
        <span class="title">${c.title}</span>
        ${tierLabel(c.tier)}
        <span class="chevron" aria-hidden="true">▼</span>
      </button>
      <div class="acc-body">
        <p>${c.summary}</p>
        <ul>${c.features.map(f => `<li>${f}</li>`).join("")}</ul>
      </div>
    </div>
  `).join("");

  root.querySelectorAll(".acc-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".acc-item");
      const open = item.classList.contains("open");
      root.querySelectorAll(".acc-item").forEach(el => {
        el.classList.remove("open");
        el.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function renderFeatureTabs() {
  Object.entries(FEATURE_TIERS).forEach(([key, items]) => {
    const panel = document.getElementById(`panel-${key}`);
    panel.innerHTML = `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
  });

  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.tab;
      document.querySelectorAll(".tab").forEach(t => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      document.querySelectorAll(".tab-panel").forEach(p => {
        const show = p.id === `panel-${id}`;
        p.classList.toggle("active", show);
        p.hidden = !show;
      });
    });
  });
}

function cellClass(val) {
  const map = { Y: "cell-y", P: "cell-p", N: "cell-n", "?": "cell-q" };
  return map[val] || "cell-q";
}

let currentRegion = "all";

function renderMatrix(filterText = "") {
  const thead = document.querySelector("#comparisonMatrix thead");
  const tbody = document.querySelector("#comparisonMatrix tbody");
  const q = filterText.toLowerCase().trim();

  const visibleProducts = ERP_PRODUCTS.filter(p =>
    currentRegion === "all" || p.region === currentRegion
  );

  thead.innerHTML = `<tr>
    <th>Feature</th>
    ${visibleProducts.map(p => `<th class="col-${p.id}" title="${p.type}">${p.name}</th>`).join("")}
  </tr>`;

  tbody.innerHTML = MATRIX.filter(row =>
    !q || row.feature.toLowerCase().includes(q)
  ).map(row => {
    const hidden = q && !row.feature.toLowerCase().includes(q) ? " hidden" : "";
    return `<tr class="${hidden.trim()}">
      <td>${row.feature}</td>
      ${visibleProducts.map(p => {
        const v = row[p.id] || "?";
        return `<td class="${cellClass(v)} col-${p.id}">${v}</td>`;
      }).join("")}
    </tr>`;
  }).join("");
}

function renderPhases() {
  ["phaseMvp", "phase2", "phase3"].forEach((id, i) => {
    const key = ["mvp", "phase2", "phase3"][i];
    document.getElementById(id).innerHTML =
      BUILD_PHASES[key].map(item => `<li>${item}</li>`).join("");
  });
}

function initSearch() {
  const compSearch = document.getElementById("componentSearch");
  compSearch.addEventListener("input", () => {
    const q = compSearch.value.toLowerCase().trim();
    document.querySelectorAll(".acc-item").forEach(item => {
      const text = item.dataset.search || "";
      item.classList.toggle("hidden", q && !text.includes(q));
    });
  });

  const matrixSearch = document.getElementById("matrixSearch");
  matrixSearch.addEventListener("input", () => renderMatrix(matrixSearch.value));

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentRegion = btn.dataset.region;
      renderMatrix(matrixSearch.value);
    });
  });
}

function initBackTop() {
  const btn = document.getElementById("backTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderComponents();
  renderFeatureTabs();
  renderMatrix();
  renderPhases();
  initSearch();
  initBackTop();
});
