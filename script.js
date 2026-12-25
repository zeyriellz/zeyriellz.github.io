/**
 * Nety Sulistyorini Portfolio - Core Interactive & Visual System
 * Bilingual Engine — EVERY text switches when language changes.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ========================================================================
  // 1. DYNAMIC YEAR
  // ========================================================================
  const yearElement = document.getElementById('current-year');
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // ========================================================================
  // 2. THEME SWITCHER
  // ========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle-btn');
  const themeToggleIcon = document.getElementById('theme-toggle-icon');
  const mobileThemeToggleIcon = document.getElementById('mobile-theme-toggle-icon');

  const updateThemeUI = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', isDark);
    const swap = (icon) => {
      if (!icon) return;
      icon.classList.toggle('fa-moon', !isDark);
      icon.classList.toggle('fa-sun', isDark);
    };
    swap(themeToggleIcon);
    swap(mobileThemeToggleIcon);
  };
  const applyTheme = (theme) => {
    updateThemeUI(theme);
    localStorage.setItem('portfolio-theme', theme);
  };
  applyTheme(localStorage.getItem('portfolio-theme') || 'light');
  const toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  };
  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
  if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);


  // ========================================================================
  // 3. BILINGUAL TRANSLATION ENGINE — FULL DICTIONARY
  // ========================================================================
  const translations = {
    en: {
      // Navbar
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_projects: 'Projects',
      nav_education: 'Education',
      nav_experience: 'Leadership',
      nav_achievements: 'Awards',
      nav_hire: 'Hire Me',
      nav_cv_short: 'CV',
      nav_cv_pdf: 'Official CV / Resume (PDF)',

      // Mobile profile card
      mobile_profile_sub: 'Polinema D-IV SIB • GPA 3.76',

      // Hero
      hero_badge: 'Available for IT Audit, System & Data Analyst & Basic 3D Modelling Roles',
      hero_greeting: 'Hello, I am',
      nav_role: 'Information Systems Business',
      hero_role: 'IT Auditor, System & Data Analyst & Basic 3D Modelling',
      hero_subrole: 'Information Systems Business Student',
      hero_tag_auditor: 'IT Auditor',
      hero_tag_sa: 'System Analyst',
      hero_tag_da: 'Data Analyst',
      hero_tag_3d: 'Basic 3D Modelling',
      hero_bio: 'A <strong>5th-semester student</strong> at <strong>State Polytechnic of Malang</strong> (D-IV Information Systems Business, GPA 3.76). Experienced as <strong>Head Coordinator of Mentors</strong> across 3 study programs and <strong>Semifinalist in 18th KATULISTIWA National Business Plan Competition</strong>. Interested in Business Intelligence, Data Warehouse, Data Mining, Statistics, Systems Analysis &amp; Design, ERP, Supply Chain Management, IT Audit (COBIT 2019), 3D Modelling, and OHS (K3) fundamentals.',
      hero_stat_gpa: 'Cumulative GPA',
      hero_stat_projects: 'Core Projects',
      hero_stat_audit: 'IT Audit Focus',
      hero_cta_projects: 'Explore Projects',
      hero_cta_cv: 'View CV / Resume',
      hero_cta_contact: 'Get in Touch',
      hero_connect_label: 'Direct Connect:',

      // Profile terminal
      profile_academic_title: 'profile.system.json',
      profile_status: '"5th Semester Active"',
      profile_track: '"Business & System Analysis"',
      profile_location: 'Malang & Kediri, East Java',
      profile_badge_process: 'Process Modeling',
      profile_badge_db: 'Database Design',
      profile_badge_audit: 'IT Audit',
      profile_badge_3d: '3D Modelling',
      profile_json_status_key: '"academicStatus":',
      profile_json_inst_key: '"institution":',
      profile_json_track_key: '"primaryTrack":',
      profile_json_gov_key: '"governanceFramework":',
      profile_json_stack_key: '"coreStack":',
      profile_photo_alt: 'Nety Sulistyorini — Professional Portrait',

      // About
      about_tag: 'CORE ARCHITECTURE',
      about_title: 'Analytical Rigor Meets Enterprise Engineering',
      about_desc: 'Translating complex enterprise requirements into robust, data-backed technical architectures.',

      pillar1_badge: 'PILLAR 01',
      pillar1_title: 'Business & System Analysis',
      pillar1_desc: 'Synthesizing enterprise requirements, modeling workflows with BPMN/UML/ERD, authoring SRS documents, designing UI/UX concepts in Figma, and translating operational challenges into structured system solutions.',
      pillar1_b1: 'BPMN 2.0, UML, ERD & DFD Modeling',
      pillar1_b2: 'SRS Authoring, Gap Analysis & UAT Sign-off',
      pillar1_b3: 'UI/UX Prototyping (Figma) & Smart Tourism Flows',

      pillar2_badge: 'PILLAR 02',
      pillar2_title: 'Data Warehouse, BI & Analytics',
      pillar2_desc: 'Designing normalized databases and Star/Galaxy Schema Data Marts, building ETL pipelines with Pentaho Kettle and Power Query, crafting DAX KPI dashboards in Power BI, and applying CRISP-DM data mining with RapidMiner & Google Colab.',
      pillar2_b1: 'MySQL, PostgreSQL, Stored Procedures & Views',
      pillar2_b2: 'Star/Galaxy Schema & Pentaho ETL (.ktr)',
      pillar2_b3: 'Power BI Dashboards, DAX & Data Mining (KNN)',

      pillar3_badge: 'PILLAR 03',
      pillar3_title: 'IT Governance, Audit, ERP & K3',
      pillar3_desc: 'Evaluating IT controls and maturity levels with COBIT 2019 (EDM, APO, BAI, DSS), compiling risk matrices and formal audit reports, understanding ERP & Supply Chain Management, coordinating Agile/Scrum sprints, and documenting OHS (K3) standards.',
      pillar3_b1: 'COBIT 2019 Audit Simulation & Risk Matrix',
      pillar3_b2: 'ERP, Supply Chain & Agile / Scrum Delivery',
      pillar3_b3: 'OHS / K3 Utility Procedures & Formal Documentation',

      pillar4_badge: 'PILLAR 04',
      pillar4_title: 'Development, AR & 3D Modelling',
      pillar4_desc: 'Building full-stack web and mobile apps with Laravel, React.js, PHP Native, Flutter/Dart, Tailwind CSS, and REST APIs. Complemented by Markerless AR/GPS concepts (NavTour) and foundational 3D product modeling in Blender 5.3.',
      pillar4_b1: 'Full-Stack Web & Mobile (Laravel, React, Flutter)',
      pillar4_b2: 'Markerless AR & GPS/VIO Architecture',
      pillar4_b3: 'Basic 3D Modelling in Blender 5.3 (Subdivision & Curves)',

      // Skills
      skills_tag: 'COMPETENCY MATRIX',
      skills_title: 'Technical & Analytical Arsenal',
      skills_desc: 'A comprehensive suite of tools, methodologies, and frameworks leveraged across enterprise analysis and system design.',
      skill_cat1: 'Business & Systems Analysis',
      skill_ba_1: 'BPMN 2.0 & Process Modeling',
      skill_ba_2: 'System Architecture (UML, ERD, DFD)',
      skill_ba_3: 'Requirements Engineering (SRS & User Stories)',
      skill_cat2: 'Data & Business Intelligence',
      skill_data_1: 'Relational Database & SQL Optimization',
      skill_data_2: 'Data Warehouse & Star Schema Design',
      skill_data_3: 'Business Intelligence & KPI Dashboards',
      skill_cat3: 'Architecture & Development',
      skill_web_1: 'PHP & Laravel MVC Framework',
      skill_web_2: 'React.js & Front-End UI Architecture',
      skill_web_3: 'RESTful API Integration & Postman',
      skill_cat4: 'Governance, ERP & Agile',
      skill_gov_1: 'IT Governance (COBIT 2019 Framework)',
      skill_gov_2: 'IT Audit Methodology & Controls',
      skill_gov_3: 'Agile / Scrum Backlog Management',
      skill_cat5: '3D Modelling, AR & Emerging Tech',
      skill_3d_1: 'Basic 3D Modelling (Blender 5.3)',
      skill_3d_2: 'AR / GPS System Concept & UI/UX',
      skill_3d_3: 'Subdivision Surface & Curve Spiral',
      skill_soft_title: 'Soft Skills & Professional Strengths',
      skill_soft_sub: 'Interpersonal & analytical work ethic across team environments',
      skill_soft_1: 'Leadership & Cross-Team Coordination',
      skill_soft_2: 'Analytical Thinking & Problem Solving',
      skill_soft_3: 'Documentation, Precision & Public Speaking',
      soft_1: 'Leadership',
      soft_2: 'Attention to Detail',
      soft_3: 'Teamwork',
      soft_4: 'Problem Solving',
      soft_5: 'Public Speaking',

      // Tools & Applications
      tools_tag: 'TOOLS & APPLICATIONS',
      tools_title: 'Tools & Software Ecosystem',
      tools_desc: 'A curated overview of applications, frameworks, databases, and platforms used across academic projects, data analytics, system design, and 3D modeling practice.',
      tools_cat1: 'Data, BI, ERP & Database',
      tools_cat2: 'Web & Mobile Development',
      tools_cat3: 'Design & 3D Modelling',
      tools_cat4: 'Workflow, Dev Env & Docs',

      // Projects
      projects_tag: 'PORTFOLIO HIGHLIGHTS',
      projects_title: 'Enterprise Systems & Digital Solutions',
      projects_desc: 'Real-world business systems engineered with thorough analysis, systematic data architectures, and agile delivery.',
      filter_all: 'All Projects',
      filter_sa: 'Systems & Audit',
      filter_web: 'Web Platforms',
      proj_key_contrib: 'Key Contributions:',
      proj_btn_spec: 'View System Spec',
      proj_btn_spec_audit: 'View Audit Spec',
      proj_btn_repo: 'Source Code',
      proj1_badge: 'Full-Stack Web App',
      proj1_title: 'Evento',
      proj1_sub: 'Event Management Web App',
      proj1_desc: 'A centralized event orchestration platform designed to streamline ticketing, attendee registration, schedule management, and organizer administrative dashboards with secure authentication.',
      proj1_contrib1: 'Designed relational database schema & ERD in MySQL',
      proj1_contrib2: 'Built responsive React UI and connected Laravel REST APIs',
      proj2_badge: 'Mobile & Sustainability',
      proj2_title: 'ReWorth',
      proj2_sub: 'Waste Bank System',
      proj2_desc: 'A digital waste bank platform incentivizing community waste segregation. Converts recyclable deposits into verifiable digital points and financial balance with automated weight tracking.',
      proj2_contrib1: 'Architected normalized database for waste transactions',
      proj2_contrib2: 'Developed PHP backend ledger for waste pricing logic',
      proj3_badge: 'Academic Enterprise IS',
      proj3_title: 'Data Lab System',
      proj3_sub: 'Polinema Laboratory IS',
      proj3_desc: 'A specialized management portal for the Data Technology Laboratory at Polinema. Manages lab facilities, member profiles, research publications, and gallery media with role-based access.',
      proj3_contrib1: 'Structured backend logic in PHP Native following MVC pattern',
      proj3_contrib2: 'Engineered Stored Procedures & Views for optimized querying',
      proj4_badge: 'IT Audit Simulation',
      proj4_title: 'BCA IT Audit',
      proj4_sub: 'COBIT 2019 Simulation',
      proj4_desc: 'A collaborative academic project simulating an IT Audit engagement at Bank Central Asia (BCA). Assessed IT governance, security controls, and operational risks using the COBIT 2019 framework.',
      proj4_contrib1: 'Defined audit scope, risk matrix, and COBIT 2019 domains',
      proj4_contrib2: 'Produced formal audit finding & recommendation reports',
      proj5_badge: 'OHS / K3 Web Portal',
      proj5_title: 'K3-PowerGrid',
      proj5_sub: 'Electricity Company OHS Portal',
      proj5_desc: 'Compiled Occupational Health & Safety (K3) guidelines based on an electricity utility company case study as a final Project Based Learning deliverable, published as an interactive web portal.',
      proj5_contrib1: 'Structured OHS (K3) procedures for power utility operations',
      proj5_contrib2: 'Developed & published static web portal on GitHub',
      proj6_badge: 'Smart Tourism Proposal',
      proj6_title: 'NavTour',
      proj6_sub: 'AR & GPS Smart Tourism',
      proj6_desc: 'A Smart Tourism navigation system proposal for Malang Raya destinations (Internal Competition 2026). Integrates Markerless Augmented Reality (AR) and GPS with VIO, APR, and Semantic Segmentation for accurate real-time exploration.',
      proj6_contrib1: 'Designed AR/GPS system architecture (HCTA, VIO & Drift Correction)',
      proj6_contrib2: 'Crafted mobile UI/UX & stakeholder ecosystem roadmap',
      proj7_badge: 'Business Intelligence',
      proj7_title: 'TheLook E-Commerce',
      proj7_sub: 'Data Mart & Power BI Dashboard',
      proj7_desc: 'Final Business Intelligence course project (Semester 5). Designed a Galaxy Schema Data Mart integrating order fulfillment and monthly inventory data (700K+ rows) with Power Query ETL, DAX measures, and a 3-page interactive Power BI dashboard.',
      proj7_contrib1: 'Modeled Star/Galaxy Schema with Accumulating & Periodic Snapshots',
      proj7_contrib2: 'Built Power Query ETL, DAX KPIs & 3 Power BI executive dashboards',
      proj8_badge: 'Data Warehouse & ETL',
      proj8_title: 'E-Commerce Sales DW',
      proj8_sub: 'Pentaho ETL & Star Schema',
      proj8_desc: 'Collaborative Data Warehouse course project implementing an end-to-end Star Schema and Pentaho Data Integration (Kettle) ETL pipeline for e-commerce sales analytics across customer, product, and time dimensions.',
      proj8_contrib1: 'Built Pentaho ETL (.ktr) for dim_pelanggan, dim_produk & dim_waktu',
      proj8_contrib2: 'Engineered fact_penjualan pipeline with MergeJoin & GroupBy',
      proj9_badge: '3D Modelling Practice',
      proj9_title: 'Cosmetic Jar 3D',
      proj9_sub: 'Basic Blender 5.3 Exercise',
      proj9_desc: 'Self-paced foundational 3D modeling exercise in Blender 5.3 exploring product visualization. Focused on crafting a cosmetic cream jar with realistic scale (7.5 × 7.5 × 3.73 cm) and smooth surfaces.',
      proj9_contrib1: 'Modeled cylindrical hollow jar & applied Catmull-Clark Subdivision',
      proj9_contrib2: 'Explored Curve Spiral threading & realistic scene setup',
      proj10_badge: 'Mobile Practice',
      proj10_title: 'Flutter Fundamental',
      proj10_sub: 'Basic Widgets & Assets (Part 1)',
      proj10_desc: 'Foundational Flutter & Dart mobile development repository exploring modular Material and Cupertino widgets, local asset configuration, and multi-platform project structure.',
      proj10_contrib1: 'Built modular widgets: Text, Image, FAB & Cupertino Loading',
      proj10_contrib2: 'Configured assets & multi-platform Flutter structure (pubspec.yaml)',

      // Education
      edu_tag: 'ACADEMIC FOUNDATION',
      edu_title: 'Formal Education & Specialization',
      edu_period1: '2024 — 2028 (Expected)',
      edu_status1: 'Active • 5th Semester',
      edu_degree: 'Applied Bachelor (D-IV) — Information Systems Business',
      edu_institution: 'State Polytechnic of Malang (Polinema)',
      edu_gpa_label: 'Current Cumulative GPA:',
      edu_coursework_title: 'Key Enterprise Coursework:',
      course_bi: 'Business Intelligence',
      course_dw: 'Data Warehouse',
      course_sad: 'Systems Analysis & Design',
      course_audit: 'IT Audit (COBIT 2019)',
      course_erp: 'Enterprise Resource Planning (ERP)',
      course_dm: 'Data Mining',
      course_scm: 'Supply Chain Management',
      course_stats: 'Statistics',
      course_advdb: 'Advanced Databases',
      course_k3: 'OHS / K3',
      course_agile: 'Agile Software Project',
      edu_polinema_highlights: 'Practiced ETL pipelines (Pentaho) in Data Warehouse, CRISP-DM & K-Nearest Neighbors (KNN) in Data Mining, and completed an Electricity Utility OHS (K3) case study project.',
      edu_period2: '2021 — 2024',
      edu_status2: 'Secondary Education',
      edu_hs_degree: 'Mathematics & Natural Sciences (MIPA)',
      edu_hs_institution: 'MAN 1 Kota Kediri',
      edu_hs_score: 'Final Graduation Score:',
      edu_hs_desc: 'Strong foundation in Mathematics, Physics, and Chemistry. Awarded Gold Medal in the 2023 English Olympiad (LKI) and active in student leadership.',

      // Experience
      exp_tag: 'LEADERSHIP & COLLABORATION',
      exp_title: 'Organizational Leadership',
      exp_badge1: 'Leadership • 2025',
      exp_role1: 'Head Coordinator of Mentors',
      exp_org1: 'IT Department / LDK JTI Polinema',
      exp_desc1: 'Led 30+ mentors across 3 study programs (D-IV SIB, D-IV TI, D-III MI/TI), managing daily task distribution and schedules to achieve 90% on-time orientation execution.',
      exp_badge2: 'Departmental • 2024 — 2025',
      exp_role2: 'External Relations Committee',
      exp_desc2: 'Managed external communications and coordinated across 5 internal departments, designing detailed event timelines so all departmental programs ran on schedule.',
      exp_badge3: 'Media & PR • 2024',
      exp_role3: 'Public Relations Officer',
      exp_desc3: 'Formulated strategic communication briefings, drafted formal press announcements, and directed multimedia documentation teams.',
      exp_badge4: 'Command • 2021 — 2024',
      exp_role4: 'Vice Commander (Wakil Komandan)',
      exp_org4: 'Pasukan Komando Siswa (PKS) — MAN 1 Kota Kediri',
      exp_desc4: 'Led a 30-member team in enforcing school discipline and daily inspections, coordinating weekly physical drills and organizational duties from regular member up to Vice Commander.',
      exp_badge5: 'Research • 2021 — 2023',
      exp_role5: 'Cadre Development Member (Divisi Kaderisasi)',
      exp_org5: 'Kelompok Ilmiah Remaja (KIR An-Nur) — MAN 1 Kota Kediri',
      exp_desc5: 'Conducted science and technology research projects in a 3-student team, presented research outputs, and completed organizational training to sharpen analytical thinking.',

      // Achievements
      ach_tag: 'HONORS & RECOGNITION',
      ach_title: 'National Accolades & Competitions',
      ach_badge: 'National Semifinalist',
      ach_flagship_title: 'Semifinalist — 18th KATULISTIWA National Business Plan Competition',
      ach_flagship_org: 'Faculty of Economics and Business, Universitas Brawijaya (2026)',
      ach_flagship_desc: 'Authored and presented a scalable business model integrating circular economy logistics and financial forecasting. Advanced as national semifinalist competing against 100+ university teams across Indonesia.',
      ach_gold_badge: '<i class="fa-solid fa-medal"></i> Gold Medal',
      ach_gold_title: 'Gold Medal — National English Olympiad',
      ach_gold_org: 'Lembaga Kompetisi Indonesia (LKI)',
      ach_gold_desc: 'Awarded the Gold Medal in the English Olympiad competition organized by Lembaga Kompetisi Indonesia, demonstrating strong academic English proficiency.',
      ach_sic_badge: '<i class="fa-solid fa-award"></i> Tech Certification',
      ach_sic_title: 'Samsung Innovation Campus Batch 3',
      ach_sic_org: 'PT Samsung Electronics Indonesia • Design Thinking & Basic Python',
      ach_sic_desc: 'Completed certified training in Design Thinking methodology and Basic Python programming for technology problem solving.',
      ach_certs_heading: '<i class="fa-solid fa-certificate"></i> Verified Certifications & Appointments',
      cert_1_title: 'Samsung Innovation Campus Batch 3',
      cert_1_meta: 'PT Samsung Electronics • 2022',
      cert_2_title: 'Gold Medal English Olympiad',
      cert_2_meta: 'Lembaga Kompetisi Indonesia • 2023',
      cert_3_title: 'Semifinalist KATULISTIWA 18th',
      cert_3_meta: 'FEB Universitas Brawijaya • 2026',
      cert_4_title: 'External Dept Committee',
      cert_4_meta: 'HMTI Polinema • 2026',
      cert_5_title: 'Vice Commander (PKS)',
      cert_5_meta: 'MAN 1 Kota Kediri • 2024',
      cert_6_title: 'Board Member (KIR An-Nur)',
      cert_6_meta: 'MAN 1 Kota Kediri • 2023',

      // Moments
      moments_tag: 'MOMENTS',
      moments_title: 'Organizational & Leadership Gallery',

      // Contact
      contact_tag: 'INITIATE DIALOGUE',
      contact_title: "Let's Build Strategic Systems Together",
      contact_desc: 'Interested in discussing a Business Analyst opening, IT audit engagement, or enterprise consulting? Reach out via direct channels or leave a detailed message below.',
      cv_title: 'Official Curriculum Vitae',
      cv_sub: 'Verified PDF Resume',
      cv_desc: 'Verified resume highlighting academic coursework, GPA 3.76, system analysis projects, business competition achievements, and software engineering capabilities.',
      cv_btn: 'Open & Download CV (PDF)',
      contact_channels_title: 'Direct Contact Channels',
      contact_email_title: 'Direct Email',
      contact_linkedin_title: 'LinkedIn Profile',
      contact_ig_title: 'Instagram Profile',
      form_title: 'Quick Message Form',
      form_subtitle: 'Protected with real-time spam validation & math verification challenge.',
      form_name: 'Full Name *',
      form_name_ph: 'e.g. Jane Doe',
      form_email: 'Professional Email *',
      form_email_ph: 'jane@company.com',
      form_subject: 'Subject / Purpose *',
      form_subject_ph: 'e.g. Business Analyst Internship Opening',
      form_message: 'Detailed Message *',
      form_message_ph: 'Please describe your project, inquiry, or timeline in at least 25 characters...',
      form_verify: 'Security Verification *',
      form_verify_badge: 'Anti-Spam Gate',
      form_captcha_ph: 'Enter answer',
      form_submit: 'Dispatch Message via Gmail',
      form_char_unit: 'characters',
      success_title: 'Message Draft Generated!',
      success_desc: 'Your message has been formatted into Gmail Web Compose and copied directly to your clipboard. You can send it directly or reset the form below.',
      success_reset: 'Send Another Message',

      // Footer
      footer_role: 'IT Auditor, System & Data Analyst',
      footer_bio: 'Applied Bachelor (D-IV) student in Information Systems Business at Politeknik Negeri Malang. Bridging enterprise processes with robust IT architecture and data governance.',
      footer_nav: 'Site Navigation',
      footer_nav_cv: 'Resume (CV)',
      footer_connect: 'Connect',
      footer_top: 'TOP',
      footer_clock_label: 'Malang, Indonesia (WIB)',
      footer_copyright_suffix: 'D-IV Sistem Informasi Bisnis • Politeknik Negeri Malang',

      // Toast
      toast_copied_default: 'Copied to clipboard!',
      toast_email_copied: 'Email copied',
      toast_draft_copied: 'Message draft generated & copied to clipboard!',
      toast_copied_prefix: 'Copied:',

      // Modal
      modal_problem: 'Problem & Context:',
      modal_solution: 'Architectural Solution:',
      modal_features: 'Key Functional Highlights:',
      modal_stack: 'Technology Stack:',
      modal_view_github: 'View Source on GitHub',
      modal_internal: 'Internal Academic Project',
      modal_close: 'Close Specs',
      modal_role_sep: '•'
    },

    id: {
      // Navbar
      nav_about: 'Tentang',
      nav_skills: 'Keahlian',
      nav_projects: 'Proyek',
      nav_education: 'Pendidikan',
      nav_experience: 'Organisasi',
      nav_achievements: 'Prestasi',
      nav_hire: 'Hubungi Saya',
      nav_cv_short: 'CV',
      nav_cv_pdf: 'CV / Resume Resmi (PDF)',

      // Mobile profile card
      mobile_profile_sub: 'Polinema D-IV SIB • IPK 3.76',

      // Hero
      hero_badge: 'Terbuka untuk Peran Audit TI, Analis Sistem, Data & Dasar 3D Modelling',
      hero_greeting: 'Halo, saya',
      nav_role: 'Sistem Informasi Bisnis',
      hero_role: 'Auditor TI, Analis Sistem, Analis Data & Dasar 3D Modelling',
      hero_subrole: 'Mahasiswa Sistem Informasi Bisnis',
      hero_tag_auditor: 'Auditor TI',
      hero_tag_sa: 'Analis Sistem',
      hero_tag_da: 'Analis Data',
      hero_tag_3d: 'Dasar 3D Modelling',
      hero_bio: 'Mahasiswa <strong>Semester 5</strong> di <strong>Politeknik Negeri Malang</strong> (D-IV Sistem Informasi Bisnis, IPK 3.76). Berpengalaman sebagai <strong>Koordinator Utama Pendamping</strong> lintas 3 program studi dan <strong>Semifinalis Lomba Rencana Bisnis Nasional KATULISTIWA ke-18</strong>. Berminat pada Business Intelligence, Data Warehouse, Data Mining, Statistika, Analisis & Perancangan Sistem, ERP, Manajemen Rantai Pasok, Audit TI (COBIT 2019), 3D Modelling, serta dasar K3.',
      hero_stat_gpa: 'IPK Kumulatif',
      hero_stat_projects: 'Proyek Utama',
      hero_stat_audit: 'Fokus Audit TI',
      hero_cta_projects: 'Lihat Proyek',
      hero_cta_cv: 'Lihat CV / Resume',
      hero_cta_contact: 'Hubungi Saya',
      hero_connect_label: 'Kontak Langsung:',

      // Profile terminal
      profile_academic_title: 'profile.system.json',
      profile_status: '"Semester 5 Aktif"',
      profile_track: '"Analisis Bisnis & Sistem"',
      profile_location: 'Malang & Kediri, Jawa Timur',
      profile_badge_process: 'Pemodelan Proses',
      profile_badge_db: 'Desain Database',
      profile_badge_audit: 'Audit TI',
      profile_badge_3d: '3D Modelling',
      profile_json_status_key: '"statusAkademik":',
      profile_json_inst_key: '"institusi":',
      profile_json_track_key: '"jalurUtama":',
      profile_json_gov_key: '"frameworkTataKelola":',
      profile_json_stack_key: '"stackUtama":',
      profile_photo_alt: 'Nety Sulistyorini — Foto Profesional',

      // About
      about_tag: 'ARSITEKTUR UTAMA',
      about_title: 'Ketelitian Analitis Berpadu Rekayasa Enterprise',
      about_desc: 'Menerjemahkan kebutuhan bisnis yang kompleks menjadi arsitektur teknis yang kokoh dan berbasis data.',

      pillar1_badge: 'PILAR 01',
      pillar1_title: 'Analisis Bisnis & Sistem',
      pillar1_desc: 'Menganalisis kebutuhan enterprise, memodelkan alur kerja dengan BPMN/UML/ERD, menyusun dokumen SRS, merancang konsep UI/UX di Figma, serta menerjemahkan kendala operasional menjadi solusi sistem yang terstruktur.',
      pillar1_b1: 'Pemodelan BPMN 2.0, UML, ERD & DFD',
      pillar1_b2: 'Penyusunan SRS, Gap Analysis & UAT Sign-off',
      pillar1_b3: 'Prototipe UI/UX (Figma) & Alur Smart Tourism',

      pillar2_badge: 'PILAR 02',
      pillar2_title: 'Data Warehouse, BI & Analitik',
      pillar2_desc: 'Merancang basis data ternormalisasi dan Data Mart Star/Galaxy Schema, membangun pipeline ETL dengan Pentaho Kettle dan Power Query, membuat dasbor KPI DAX di Power BI, serta data mining CRISP-DM dengan RapidMiner & Google Colab.',
      pillar2_b1: 'MySQL, PostgreSQL, Stored Procedures & Views',
      pillar2_b2: 'Star/Galaxy Schema & ETL Pentaho (.ktr)',
      pillar2_b3: 'Dasbor Power BI, DAX & Data Mining (KNN)',

      pillar3_badge: 'PILAR 03',
      pillar3_title: 'Tata Kelola TI, Audit, ERP & K3',
      pillar3_desc: 'Mengevaluasi kontrol TI dan tingkat maturitas dengan COBIT 2019 (EDM, APO, BAI, DSS), menyusun matriks risiko dan laporan audit formal, memahami ERP & Manajemen Rantai Pasok, sprint Agile/Scrum, serta dokumentasi standar K3.',
      pillar3_b1: 'Simulasi Audit COBIT 2019 & Matriks Risiko',
      pillar3_b2: 'ERP, Rantai Pasok & Eksekusi Agile / Scrum',
      pillar3_b3: 'Prosedur K3 Perusahaan Listrik & Dokumentasi Formal',

      pillar4_badge: 'PILAR 04',
      pillar4_title: 'Pengembangan, AR & 3D Modelling',
      pillar4_desc: 'Membangun aplikasi web dan mobile menggunakan Laravel, React.js, PHP Native, Flutter/Dart, Tailwind CSS, dan REST API. Dilengkapi konsep Markerless AR/GPS (NavTour) serta latihan dasar 3D modeling di Blender 5.3.',
      pillar4_b1: 'Web & Mobile Full-Stack (Laravel, React, Flutter)',
      pillar4_b2: 'Arsitektur Markerless AR & GPS/VIO',
      pillar4_b3: 'Dasar 3D Modelling Blender 5.3 (Subdivision & Curve)',

      // Skills
      skills_tag: 'MATRIKS KOMPETENSI',
      skills_title: 'Keahlian Teknis & Analitis',
      skills_desc: 'Kumpulan metodologi, framework, dan perangkat lunak yang digunakan dalam analisis sistem dan perancangan enterprise.',
      skill_cat1: 'Analisis Bisnis & Sistem',
      skill_ba_1: 'BPMN 2.0 & Pemodelan Proses',
      skill_ba_2: 'Arsitektur Sistem (UML, ERD, DFD)',
      skill_ba_3: 'Rekayasa Kebutuhan (SRS & User Stories)',
      skill_cat2: 'Data & Business Intelligence',
      skill_data_1: 'Basis Data Relasional & Optimasi SQL',
      skill_data_2: 'Data Warehouse & Desain Skema Bintang',
      skill_data_3: 'Business Intelligence & Dasbor KPI',
      skill_cat3: 'Arsitektur & Pengembangan',
      skill_web_1: 'Framework MVC PHP & Laravel',
      skill_web_2: 'React.js & Arsitektur UI Front-End',
      skill_web_3: 'Integrasi RESTful API & Postman',
      skill_cat4: 'Tata Kelola, ERP & Agile',
      skill_gov_1: 'Tata Kelola TI (Framework COBIT 2019)',
      skill_gov_2: 'Metodologi & Kontrol Audit TI',
      skill_gov_3: 'Manajemen Backlog Agile / Scrum',
      skill_cat5: '3D Modelling, AR & Teknologi Baru',
      skill_3d_1: 'Dasar 3D Modelling (Blender 5.3)',
      skill_3d_2: 'Konsep Sistem AR / GPS & Desain UI/UX',
      skill_3d_3: 'Subdivision Surface & Curve Spiral',
      skill_soft_title: 'Keahlian Non-Teknis & Kepemimpinan',
      skill_soft_sub: 'Etos kerja analitis & kolaborasi lintas tim',
      skill_soft_1: 'Kepemimpinan & Koordinasi Lintas Tim',
      skill_soft_2: 'Berpikir Analitis & Pemecahan Masalah',
      skill_soft_3: 'Dokumentasi, Ketelitian & Public Speaking',
      soft_1: 'Kepemimpinan',
      soft_2: 'Ketelitian',
      soft_3: 'Kerja Sama Tim',
      soft_4: 'Pemecahan Masalah',
      soft_5: 'Public Speaking',

      // Tools & Applications
      tools_tag: 'ALAT & APLIKASI',
      tools_title: 'Ekosistem Tools & Aplikasi',
      tools_desc: 'Ringkasan seluruh aplikasi, framework, basis data, dan platform yang pernah digunakan pada proyek akademik, analitik data, perancangan sistem, hingga latihan modeling 3D.',
      tools_cat1: 'Data, BI, ERP & Basis Data',
      tools_cat2: 'Pengembangan Web & Mobile',
      tools_cat3: 'Desain & 3D Modelling',
      tools_cat4: 'Workflow, Dev Env & Dokumen',

      // Projects
      projects_tag: 'PROYEK UNGGULAN',
      projects_title: 'Sistem Enterprise & Solusi Digital',
      projects_desc: 'Sistem bisnis nyata yang dibangun dengan analisis mendalam, arsitektur data terstruktur, dan metodologi pengembangan agile.',
      filter_all: 'Semua Proyek',
      filter_sa: 'Sistem & Audit',
      filter_web: 'Platform Web',
      proj_key_contrib: 'Kontribusi Utama:',
      proj_btn_spec: 'Lihat Spesifikasi Sistem',
      proj_btn_spec_audit: 'Lihat Spesifikasi Audit',
      proj_btn_repo: 'Kode Sumber',
      proj1_badge: 'Aplikasi Web Full-Stack',
      proj1_title: 'Evento',
      proj1_sub: 'Aplikasi Web Manajemen Acara',
      proj1_desc: 'Platform orkestrasi acara terpusat yang dirancang untuk merampingkan penjualan tiket, pendaftaran peserta, manajemen jadwal, dan dasbor administratif penyelenggara dengan autentikasi aman.',
      proj1_contrib1: 'Merancang skema basis data relasional & ERD di MySQL',
      proj1_contrib2: 'Membangun UI React responsif dan menghubungkan REST API Laravel',
      proj2_badge: 'Mobile & Keberlanjutan',
      proj2_title: 'ReWorth',
      proj2_sub: 'Sistem Bank Sampah',
      proj2_desc: 'Platform bank sampah digital yang memberi insentif pemilahan sampah masyarakat. Mengonversi setoran daur ulang menjadi poin digital yang terverifikasi dan saldo keuangan dengan pelacakan berat otomatis.',
      proj2_contrib1: 'Merancang basis data ternormalisasi untuk transaksi sampah',
      proj2_contrib2: 'Mengembangkan buku besar backend PHP untuk logika harga sampah',
      proj3_badge: 'Sistem Informasi Akademik',
      proj3_title: 'Sistem Lab Data',
      proj3_sub: 'Sistem Informasi Laboratorium Polinema',
      proj3_desc: 'Portal manajemen khusus untuk Laboratorium Teknologi Data di Polinema. Mengelola fasilitas lab, profil anggota, publikasi riset, dan media galeri dengan akses berbasis peran.',
      proj3_contrib1: 'Logika backend terstruktur dalam PHP Native mengikuti pola MVC',
      proj3_contrib2: 'Merancang Stored Procedures & Views untuk query yang dioptimalkan',
      proj4_badge: 'Simulasi Audit TI',
      proj4_title: 'Audit TI BCA',
      proj4_sub: 'Simulasi COBIT 2019',
      proj4_desc: 'Proyek akademik kolaboratif yang mensimulasikan proses audit TI di Bank Central Asia (BCA). Mengevaluasi tata kelola TI, kontrol keamanan, dan risiko operasional menggunakan framework COBIT 2019.',
      proj4_contrib1: 'Menetapkan ruang lingkup audit, matriks risiko, dan domain COBIT 2019',
      proj4_contrib2: 'Menyusun laporan temuan audit & rekomendasi formal',
      proj5_badge: 'Portal Web K3',
      proj5_title: 'K3-PowerGrid',
      proj5_sub: 'Materi K3 Perusahaan Listrik',
      proj5_desc: 'Menyusun materi Keselamatan dan Kesehatan Kerja (K3) berbasis studi kasus perusahaan listrik sebagai proyek akhir mata kuliah wajib K3 yang dipublikasikan dalam bentuk situs web interaktif.',
      proj5_contrib1: 'Menyusun prosedur K3 untuk studi kasus operasional perusahaan listrik',
      proj5_contrib2: 'Mengembangkan & mempublikasikan portal web statis di GitHub',
      proj6_badge: 'Proposal Smart Tourism',
      proj6_title: 'NavTour',
      proj6_sub: 'Navigasi Wisata AR & GPS',
      proj6_desc: 'Proposal sistem navigasi pariwisata cerdas (Smart Tourism) untuk destinasi Malang Raya pada Internal Competition 2026. Memadukan Markerless Augmented Reality (AR) dan GPS dengan VIO, APR, serta Semantic Segmentation untuk eksplorasi real-time yang akurat.',
      proj6_contrib1: 'Merancang arsitektur sistem AR/GPS (HCTA, VIO & Drift Correction)',
      proj6_contrib2: 'Menyusun desain UI/UX mobile & peta jalan ekosistem pemangku kepentingan',
      proj7_badge: 'Kecerdasan Bisnis (BI)',
      proj7_title: 'TheLook E-Commerce',
      proj7_sub: 'Data Mart & Dasbor Power BI',
      proj7_desc: 'Proyek akhir mata kuliah Kecerdasan Bisnis (Semester 5). Merancang Data Mart berbasis Galaxy Schema yang mengintegrasikan data pemenuhan pesanan dan persediaan bulanan (700K+ baris) lengkap dengan ETL Power Query, measure DAX, dan 3 halaman dasbor Power BI interaktif.',
      proj7_contrib1: 'Memodelkan Star/Galaxy Schema (Accumulating & Periodic Snapshot)',
      proj7_contrib2: 'Membangun ETL Power Query, KPI DAX & 3 halaman dasbor Power BI',
      proj8_badge: 'Data Warehouse & ETL',
      proj8_title: 'DW Penjualan E-Commerce',
      proj8_sub: 'ETL Pentaho & Star Schema',
      proj8_desc: 'Proyek kelompok mata kuliah Data Warehouse yang mengimplementasikan Star Schema serta pipeline ETL Pentaho Data Integration (Kettle) untuk analitik penjualan e-commerce lintas dimensi pelanggan, produk, dan waktu.',
      proj8_contrib1: 'Membangun ETL Pentaho (.ktr) untuk dim_pelanggan, dim_produk & dim_waktu',
      proj8_contrib2: 'Merancang pipeline fact_penjualan dengan MergeJoin & GroupBy',
      proj9_badge: 'Latihan 3D Modelling',
      proj9_title: 'Jar Kosmetik 3D',
      proj9_sub: 'Dasar Blender 5.3',
      proj9_desc: 'Latihan mandiri awal dalam modeling 3D menggunakan Blender 5.3 untuk mengeksplorasi visualisasi produk. Berfokus membangun bentuk dasar kemasan kosmetik (jar) dengan skala realistis (7.5 × 7.5 × 3.73 cm) dan permukaan halus.',
      proj9_contrib1: 'Membuat silinder berongga & menghaluskan bentuk dengan Catmull-Clark',
      proj9_contrib2: 'Eksplorasi ulir Curve Spiral & penataan scene realistis',
      proj10_badge: 'Latihan Mobile',
      proj10_title: 'Flutter Fundamental',
      proj10_sub: 'Widget Dasar & Aset (Part 1)',
      proj10_desc: 'Repositori latihan dasar pengembangan aplikasi mobile dengan Flutter & Dart yang mengeksplorasi widget modular Material dan Cupertino, konfigurasi aset lokal, serta struktur proyek lintas platform.',
      proj10_contrib1: 'Membangun widget modular: Text, Image, FAB & Cupertino Loading',
      proj10_contrib2: 'Mengonfigurasi aset & struktur proyek Flutter (pubspec.yaml)',

      // Education
      edu_tag: 'FONDASI AKADEMIK',
      edu_title: 'Pendidikan Formal & Spesialisasi',
      edu_period1: '2024 — 2028 (Perkiraan)',
      edu_status1: 'Aktif • Semester 5',
      edu_degree: 'Sarjana Terapan (D-IV) — Sistem Informasi Bisnis',
      edu_institution: 'Politeknik Negeri Malang (Polinema)',
      edu_gpa_label: 'IPK Kumulatif Saat Ini:',
      edu_coursework_title: 'Mata Kuliah Utama Enterprise:',
      course_bi: 'Business Intelligence',
      course_dw: 'Data Warehouse',
      course_sad: 'Analisis & Perancangan Sistem',
      course_audit: 'Audit TI (COBIT 2019)',
      course_erp: 'Enterprise Resource Planning (ERP)',
      course_dm: 'Data Mining',
      course_scm: 'Manajemen Rantai Pasok',
      course_stats: 'Statistika',
      course_advdb: 'Basis Data Lanjut',
      course_k3: 'Keselamatan & Kesehatan Kerja (K3)',
      course_agile: 'Proyek Perangkat Lunak Agile',
      edu_polinema_highlights: 'Mempraktikkan proses ETL (Pentaho) pada Data Warehouse, tahapan CRISP-DM & algoritma K-Nearest Neighbors (KNN) pada Data Mining, serta proyek akhir K3 studi kasus perusahaan listrik.',
      edu_period2: '2021 — 2024',
      edu_status2: 'Pendidikan Menengah',
      edu_hs_degree: 'Matematika dan Ilmu Pengetahuan Alam (MIPA)',
      edu_hs_institution: 'MAN 1 Kota Kediri',
      edu_hs_score: 'Nilai Rata-rata Akhir:',
      edu_hs_desc: 'Berfokus pada Matematika, Fisika, dan Kimia. Meraih Medali Emas Olimpiade Bahasa Inggris LKI 2023 serta aktif berorganisasi.',

      // Experience
      exp_tag: 'PENGALAMAN & KEPEMIMPINAN',
      exp_title: 'Pengalaman Organisasi & Kepemimpinan',
      exp_badge1: 'Kepemimpinan • 2025',
      exp_role1: 'Koordinator Utama Pendamping Mahasiswa Baru',
      exp_org1: 'Jurusan TI / LDK JTI Polinema',
      exp_desc1: 'Memimpin 30+ pendamping lintas 3 program studi (D-IV SIB, D-IV TI, D-III MI/TI), mengatur pembagian tugas harian sehingga 90% kegiatan orientasi terlaksana tepat waktu.',
      exp_badge2: 'Departemen • 2024 — 2025',
      exp_role2: 'Organizing Committee Departemen Eksternal',
      exp_desc2: 'Mengelola komunikasi pihak eksternal dan berkoordinasi dengan 5 departemen internal, menyusun linimasa acara terperinci agar seluruh kegiatan berjalan sesuai jadwal.',
      exp_badge3: 'Media & Humas • 2024',
      exp_role3: 'Staf Hubungan Masyarakat',
      exp_desc3: 'Merumuskan pengarahan komunikasi strategis, menyusun pengumuman pers resmi, dan mengarahkan tim dokumentasi multimedia.',
      exp_badge4: 'Komando • 2021 — 2024',
      exp_role4: 'Wakil Komandan',
      exp_org4: 'Pasukan Komando Siswa (PKS) — MAN 1 Kota Kediri',
      exp_desc4: 'Memimpin tim beranggotakan 30 orang dalam menegakkan tata tertib sekolah dan pemeriksaan kedisiplinan harian, serta mengoordinasikan latihan fisik mingguan hingga menjadi Wakil Komandan.',
      exp_badge5: 'Riset • 2021 — 2023',
      exp_role5: 'Anggota Divisi Kaderisasi',
      exp_org5: 'Kelompok Ilmiah Remaja (KIR An-Nur) — MAN 1 Kota Kediri',
      exp_desc5: 'Melaksanakan proyek penelitian sains dan teknologi bersama tim 3 siswa, mempresentasikan hasil riset, dan menyelesaikan pelatihan organisasi untuk memperkuat berpikir analitis.',

      // Achievements
      ach_tag: 'PRESTASI & PENGHARGAAN',
      ach_title: 'Prestasi & Kompetisi Nasional',
      ach_badge: 'Semifinalis Nasional',
      ach_flagship_title: 'Semifinalis — Lomba Rencana Bisnis Nasional KATULISTIWA ke-18',
      ach_flagship_org: 'Fakultas Ekonomi dan Bisnis, Universitas Brawijaya (2026)',
      ach_flagship_desc: 'Menyusun dan mempresentasikan model bisnis skalabel yang mengintegrasikan logistik circular economy dan peramalan keuangan. Berhasil lolos sebagai semifinalis tingkat nasional di antara 100+ tim universitas se-Indonesia.',
      ach_gold_badge: '<i class="fa-solid fa-medal"></i> Medali Emas',
      ach_gold_title: 'Medali Emas — Olimpiade Bahasa Inggris Nasional',
      ach_gold_org: 'Lembaga Kompetisi Indonesia (LKI)',
      ach_gold_desc: 'Meraih Medali Emas pada Olimpiade Bahasa Inggris yang diselenggarakan oleh Lembaga Kompetisi Indonesia tahun 2023.',
      ach_sic_badge: '<i class="fa-solid fa-award"></i> Sertifikasi Teknologi',
      ach_sic_title: 'Samsung Innovation Campus Batch 3',
      ach_sic_org: 'PT Samsung Electronics Indonesia • Design Thinking & Python Dasar',
      ach_sic_desc: 'Menyelesaikan pelatihan bersertifikat dalam metodologi Design Thinking dan dasar pemrograman Python untuk pemecahan masalah teknologi.',
      ach_certs_heading: '<i class="fa-solid fa-certificate"></i> Sertifikasi & Pelatihan Terverifikasi',
      cert_1_title: 'Samsung Innovation Campus Batch 3',
      cert_1_meta: 'PT Samsung Electronics • 2022',
      cert_2_title: 'Medali Emas Olimpiade Bahasa Inggris',
      cert_2_meta: 'Lembaga Kompetisi Indonesia • 2023',
      cert_3_title: 'Semifinalis KATULISTIWA ke-18',
      cert_3_meta: 'FEB Universitas Brawijaya • 2026',
      cert_4_title: 'Panitia Departemen Eksternal',
      cert_4_meta: 'HMTI Polinema • 2026',
      cert_5_title: 'Wakil Komandan (PKS)',
      cert_5_meta: 'MAN 1 Kota Kediri • 2024',
      cert_6_title: 'Anggota Pengurus (KIR An-Nur)',
      cert_6_meta: 'MAN 1 Kota Kediri • 2023',

      // Moments
      moments_tag: 'MOMEN',
      moments_title: 'Galeri Organisasi & Kepemimpinan',

      // Contact
      contact_tag: 'HUBUNGI SAYA',
      contact_title: 'Mari Berkolaborasi Membangun Sistem Strategis',
      contact_desc: 'Tertarik berdiskusi mengenai lowongan posisi Business Analyst, audit tata kelola TI, atau kolaborasi proyek? Hubungi melalui kontak langsung atau kirim pesan melalui formulir di bawah.',
      cv_title: 'Curriculum Vitae Resmi',
      cv_sub: 'Resume PDF Terverifikasi',
      cv_desc: 'Dokumen CV terverifikasi yang memuat riwayat pendidikan, IPK 3.76, mata kuliah analisis sistem, prestasi kompetisi bisnis, dan kemampuan rekayasa perangkat lunak.',
      cv_btn: 'Buka & Unduh CV (PDF)',
      contact_channels_title: 'Saluran Kontak Langsung',
      contact_email_title: 'Email Langsung',
      contact_linkedin_title: 'Profil LinkedIn',
      contact_ig_title: 'Profil Instagram',
      form_title: 'Formulir Pesan Cepat',
      form_subtitle: 'Dilindungi dengan validasi spam waktu nyata & tantangan verifikasi matematika.',
      form_name: 'Nama Lengkap *',
      form_name_ph: 'mis. Jane Doe',
      form_email: 'Email Profesional *',
      form_email_ph: 'jane@perusahaan.com',
      form_subject: 'Subjek / Keperluan *',
      form_subject_ph: 'mis. Lowongan Magang Business Analyst',
      form_message: 'Pesan Lengkap *',
      form_message_ph: 'Silakan jelaskan proyek, pertanyaan, atau linimasa Anda dalam minimal 25 karakter...',
      form_verify: 'Verifikasi Keamanan *',
      form_verify_badge: 'Gerbang Anti-Spam',
      form_captcha_ph: 'Masukkan jawaban',
      form_submit: 'Kirim Pesan via Gmail',
      form_char_unit: 'karakter',
      success_title: 'Draf Pesan Dibuat!',
      success_desc: 'Pesan Anda telah diformat ke Gmail Web Compose dan disalin langsung ke clipboard Anda. Anda dapat mengirimnya langsung atau mengatur ulang formulir di bawah ini.',
      success_reset: 'Kirim Pesan Lain',

      // Footer
      footer_role: 'Auditor TI, Analis Sistem & Analis Data',
      footer_bio: 'Mahasiswa Sarjana Terapan (D-IV) Sistem Informasi Bisnis Politeknik Negeri Malang. Menghubungkan proses enterprise dengan arsitektur TI dan tata kelola data yang andal.',
      footer_nav: 'Navigasi Halaman',
      footer_nav_cv: 'Resume (CV)',
      footer_connect: 'Kontak Langsung',
      footer_top: 'ATAS',
      footer_clock_label: 'Malang, Indonesia (WIB)',
      footer_copyright_suffix: 'D-IV Sistem Informasi Bisnis • Politeknik Negeri Malang',

      // Toast
      toast_copied_default: 'Berhasil disalin ke clipboard!',
      toast_email_copied: 'Email disalin',
      toast_draft_copied: 'Draf pesan dibuat & disalin ke clipboard!',
      toast_copied_prefix: 'Disalin:',

      // Modal
      modal_problem: 'Konteks & Masalah:',
      modal_solution: 'Solusi Arsitektur:',
      modal_features: 'Fitur & Fungsionalitas Utama:',
      modal_stack: 'Teknologi Digunakan:',
      modal_view_github: 'Lihat Kode di GitHub',
      modal_internal: 'Proyek Akademik Internal',
      modal_close: 'Tutup Spesifikasi',
      modal_role_sep: '•'
    }
  };

  // ========================================================================
  // 3a. APPLY LANGUAGE — updates EVERY element (text, placeholder, alt, title)
  // ========================================================================
  const getCurrentLang = () => localStorage.getItem('portfolio-lang') || 'id';

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.id;

    // 1. Text content / innerHTML
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    // 2. Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    // 3. Alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    // 4. Title attributes
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
    });

    // 5. Message counter (dynamic)
    const counterEl = document.getElementById('msg-counter');
    const msgArea = document.getElementById('contact-message');
    if (counterEl) {
      const len = msgArea ? msgArea.value.trim().length : 0;
      const unit = dict.form_char_unit || 'characters';
      counterEl.setAttribute('data-counter-unit', unit);
      counterEl.textContent = `${len} / 25 ${unit}`;
    }

    // 6. Header/footer badges
    const updateBadges = (enId, idId) => {
      const enEl = document.getElementById(enId);
      const idEl = document.getElementById(idId);
      if (!enEl || !idEl) return;
      if (lang === 'id') {
        idEl.classList.add('font-bold', 'text-berry');
        idEl.classList.remove('opacity-60');
        enEl.classList.remove('font-bold', 'text-berry');
        enEl.classList.add('opacity-60');
      } else {
        enEl.classList.add('font-bold', 'text-berry');
        enEl.classList.remove('opacity-60');
        idEl.classList.remove('font-bold', 'text-berry');
        idEl.classList.add('opacity-60');
      }
    };
    updateBadges('lang-badge-en', 'lang-badge-id');
    updateBadges('mobile-lang-badge-en', 'mobile-lang-badge-id');

    // 7. Title/tooltips on lang & theme buttons
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) langBtn.setAttribute('title', lang === 'id'
      ? 'Ganti Bahasa (EN / ID)'
      : 'Switch Language (EN / ID)');
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.setAttribute('title', lang === 'id'
      ? 'Ganti Tema Terang/Gelap'
      : 'Toggle Light/Dark Theme');

    // 8. Document title & meta description
    document.title = lang === 'id'
      ? 'Nety Sulistyorini | Portofolio Sistem Informasi & Analis Bisnis'
      : 'Nety Sulistyorini | Information Systems & Business Analyst Portfolio';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', lang === 'id'
      ? 'Portofolio Nety Sulistyorini - Mahasiswa Sistem Informasi Bisnis Politeknik Negeri Malang. Auditor TI, Analis Sistem & Analis Data.'
      : 'Portfolio of Nety Sulistyorini - Information Systems Business Student at State Polytechnic of Malang. IT Auditor, System Analyst & Data Analyst.');

    // 9. Persist
    localStorage.setItem('portfolio-lang', lang);
    document.documentElement.setAttribute('lang', lang);

    // 10. Notify listeners (footer clock, etc.)
    window.dispatchEvent(new CustomEvent('portfolio:lang-changed', { detail: { lang, dict } }));
  };

  applyLanguage(getCurrentLang());

  const toggleLanguage = () => {
    applyLanguage(getCurrentLang() === 'en' ? 'id' : 'en');
  };

  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const mobileLangToggleBtn = document.getElementById('mobile-lang-toggle-btn');
  if (langToggleBtn) langToggleBtn.addEventListener('click', toggleLanguage);
  if (mobileLangToggleBtn) mobileLangToggleBtn.addEventListener('click', toggleLanguage);


  // ========================================================================
  // 4. CARD SCROLL REVEAL
  // ========================================================================
  const initCardReveal = () => {
    const cards = document.querySelectorAll('.card-reveal, .glass-card, .stat-card-shine, .terminal-card');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      cards.forEach(card => {
        card.classList.add('card-reveal');
        revealObserver.observe(card);
      });
    } else {
      cards.forEach(card => card.classList.add('is-revealed'));
    }
  };
  initCardReveal();


  // ========================================================================
  // 5. NAVBAR SCROLL & READING PROGRESS BAR
  // ========================================================================
  const navbar = document.getElementById('navbar');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const floatingBtn = document.getElementById('floating-back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', scrollY > 20);

    if (floatingBtn) {
      if (scrollY > 500) {
        floatingBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        floatingBtn.classList.add('opacity-100', 'translate-y-0');
      } else {
        floatingBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        floatingBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    }

    if (scrollProgressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = (scrollY / docHeight) * 100;
        scrollProgressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      }
    }
  }, { passive: true });


  // ========================================================================
  // 6. MOBILE MENU
  // ========================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconBars = document.getElementById('menu-icon-bars');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    const toggleMenu = () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      if (menuIconBars) menuIconBars.classList.toggle('hidden', isHidden);
      if (menuIconClose) menuIconClose.classList.toggle('hidden', !isHidden);
    };
    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (menuIconBars) menuIconBars.classList.remove('hidden');
        if (menuIconClose) menuIconClose.classList.add('hidden');
      });
    });
  }


  // ========================================================================
  // 7. ACTIVE NAV LINK
  // ========================================================================
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          desktopNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 });
    sections.forEach(sec => navObserver.observe(sec));
  }


  // ========================================================================
  // 8. BACK TO TOP
  // ========================================================================
  document.querySelectorAll('#back-to-top, #floating-back-to-top').forEach(btn => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });


  // ========================================================================
  // 9. PROJECT FILTER TABS
  // ========================================================================
  const filterButtons = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transition = 'opacity 0.3s ease';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // ========================================================================
  // 10. TOAST & COPY EMAIL
  // ========================================================================
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimeout;

  const showToast = (message) => {
    if (!toast || !toastMessage) return;
    const dict = translations[getCurrentLang()];
    toastMessage.textContent = message || dict.toast_copied_default;
    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 3200);
  };

  const copyButtons = [
    document.getElementById('copy-email-hero-btn'),
    document.getElementById('copy-email-contact-btn')
  ];
  copyButtons.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'netysulistyorini.edu@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const t = document.createElement('textarea');
          t.value = email;
          t.style.position = 'fixed';
          t.style.left = '-999999px';
          document.body.appendChild(t);
          t.focus();
          t.select();
          document.execCommand('copy');
          t.remove();
        }
        const dict = translations[getCurrentLang()];
        showToast(`${dict.toast_email_copied}: ${email}`);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  });


  // ========================================================================
  // 11. LIVE LOCAL CLOCK — reacts to language changes
  // ========================================================================
  const localTimeEl = document.getElementById('footer-local-time');
  const updateLocalTime = () => {
    if (!localTimeEl) return;
    try {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
      });
      const lang = getCurrentLang();
      const suffix = lang === 'id' ? 'WIB • Malang, ID' : 'WIB • Malang, ID';
      localTimeEl.textContent = `${timeStr} ${suffix}`;
    } catch (e) {
      localTimeEl.textContent = 'Malang, Indonesia (WIB)';
    }
  };
  updateLocalTime();
  setInterval(updateLocalTime, 1000);
  window.addEventListener('portfolio:lang-changed', updateLocalTime);


  // ========================================================================
  // 12. ANTI-SPAM CONTACT FORM
  // ========================================================================
  const contactForm = document.getElementById('contact-form');
  const cardBox = document.getElementById('contact-card-box');
  const successBox = document.getElementById('contact-success-box');
  const resetBtn = document.getElementById('reset-contact-form-btn');
  const captchaQuestion = document.getElementById('captcha-question');
  const msgTextarea = document.getElementById('contact-message');
  const msgCounter = document.getElementById('msg-counter');

  let captchaResult = 0;

  const generateCaptcha = () => {
    if (!captchaQuestion) return;
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 7) + 1;
    captchaResult = n1 + n2;
    captchaQuestion.textContent = `${n1} + ${n2}`;
  };
  generateCaptcha();

  const updateCounter = () => {
    if (!msgCounter || !msgTextarea) return;
    const len = msgTextarea.value.trim().length;
    const dict = translations[getCurrentLang()];
    const unit = dict.form_char_unit || 'characters';
    msgCounter.textContent = `${len} / 25 ${unit}`;
    if (len >= 25) {
      msgCounter.classList.remove('text-slate-400', 'text-rose-500');
      msgCounter.classList.add('text-emerald-600', 'dark:text-emerald-400');
    } else {
      msgCounter.classList.remove('text-emerald-600', 'dark:text-emerald-400');
      msgCounter.classList.add('text-slate-400');
    }
  };
  if (msgTextarea) msgTextarea.addEventListener('input', updateCounter);
  window.addEventListener('portfolio:lang-changed', updateCounter);

  const isGibberish = (str) => {
    if (/(.)\1{3,}/i.test(str)) return true;
    return [/asdfgh/i, /qwerty/i, /zxcvbn/i, /hjkl/i, /12345/i].some(p => p.test(str));
  };
  const validateEmailFormat = (email) => {
    const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
    if (!re.test(email)) return false;
    const blacklisted = ['test.com', 'example.com', 'fake.com', 'asdf.com', 'temp.com'];
    return !blacklisted.includes(email.split('@')[1].toLowerCase());
  };

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const honey = document.getElementById('contact-honeypot');
      if (honey && honey.value.trim() !== '') return;

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');
      const captchaInput = document.getElementById('contact-captcha');

      const errName = document.getElementById('err-name');
      const errEmail = document.getElementById('err-email');
      const errSubject = document.getElementById('err-subject');
      const errMessage = document.getElementById('err-message');
      const errCaptcha = document.getElementById('err-captcha');

      const clearError = (input, errEl) => {
        if (input) input.classList.remove('input-invalid');
        if (errEl) errEl.classList.add('hidden');
      };
      const setError = (input, errEl, msg) => {
        if (input) input.classList.add('input-invalid');
        if (errEl) {
          if (msg) errEl.querySelector('span').textContent = msg;
          errEl.classList.remove('hidden');
        }
      };

      [ [nameInput, errName], [emailInput, errEmail], [subjectInput, errSubject],
        [messageInput, errMessage], [captchaInput, errCaptcha]
      ].forEach(([i, e]) => clearError(i, e));

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();
      const userCaptcha = parseInt(captchaInput.value.trim(), 10);
      const isId = getCurrentLang() === 'id';

      let isValid = true;
      let firstInvalidInput = null;

      if (name.length < 3) {
        setError(nameInput, errName, isId ? 'Nama terlalu pendek (minimal 3 huruf).' : 'Name is too short (min 3 letters).');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = nameInput;
      } else if (!/^[a-zA-Z\s.,'-]+$/.test(name)) {
        setError(nameInput, errName, isId ? 'Nama hanya boleh berupa huruf asli.' : 'Name can only contain genuine letters.');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = nameInput;
      } else if (isGibberish(name)) {
        setError(nameInput, errName, isId ? 'Nama tampak acak atau tidak valid.' : 'Name appears random or invalid.');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = nameInput;
      }

      if (!validateEmailFormat(email)) {
        setError(emailInput, errEmail, isId ? 'Format email tidak valid (contoh: nama@perusahaan.com).' : 'Please enter a valid email format.');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = emailInput;
      }

      if (subject.length < 4) {
        setError(subjectInput, errSubject, isId ? 'Harap cantumkan subjek atau tujuan pesan yang jelas.' : 'Please enter a clear subject or purpose.');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = subjectInput;
      }

      const wordCount = message.split(/\s+/).filter(w => w.length > 0).length;
      if (message.length < 25) {
        setError(messageInput, errMessage, isId ? 'Pesan terlalu singkat (minimal 25 karakter).' : 'Message is too short (min 25 characters).');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = messageInput;
      } else if (wordCount < 4) {
        setError(messageInput, errMessage, isId ? 'Harap tuliskan kalimat lengkap (minimal 4 kata).' : 'Please write a complete thought (min 4 words).');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = messageInput;
      } else if (isGibberish(message)) {
        setError(messageInput, errMessage, isId ? 'Teks pesan tidak boleh berupa ketikan acak/asal.' : 'Message appears to be random keyboard mash.');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = messageInput;
      }

      if (isNaN(userCaptcha) || userCaptcha !== captchaResult) {
        setError(captchaInput, errCaptcha, isId ? 'Jawaban verifikasi matematika belum tepat.' : 'Incorrect math challenge answer.');
        isValid = false; if (!firstInvalidInput) firstInvalidInput = captchaInput;
      }

      if (!isValid) {
        if (firstInvalidInput) firstInvalidInput.focus();
        contactForm.classList.remove('form-shake');
        void contactForm.offsetWidth;
        contactForm.classList.add('form-shake');
        return;
      }

      const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} — from ${name}`);
      const mailBody = encodeURIComponent(
        `Dear Nety Sulistyorini,\n\n` +
        `Sender Details:\n` +
        `- Name: ${name}\n` +
        `- Email: ${email}\n` +
        `- Purpose: ${subject}\n\n` +
        `Message Content:\n` +
        `${message}\n\n` +
        `---\nDispatched from verified portfolio portal (nesslty.my.id)`
      );

      const targetEmail = 'netysulistyorini.edu@gmail.com';
      const webGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${targetEmail}&su=${mailSubject}&body=${mailBody}`;

      try {
        const draft = `To: ${targetEmail}\nSubject: [Portfolio Inquiry] ${subject}\n\n${message}\n\nFrom: ${name} (${email})`;
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(draft);
        }
      } catch (err) {}

      window.open(webGmailUrl, '_blank', 'noopener,noreferrer');

      if (cardBox) cardBox.classList.add('hidden');
      if (successBox) successBox.classList.remove('hidden');

      const dict = translations[getCurrentLang()];
      showToast(dict.toast_draft_copied);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (contactForm) contactForm.reset();
      generateCaptcha();
      updateCounter();
      if (successBox) successBox.classList.add('hidden');
      if (cardBox) cardBox.classList.remove('hidden');
    });
  }


  // ========================================================================
  // 13. PROJECT MODAL (Bilingual specs)
  // ========================================================================
  const projectDetails = {
    evento: {
      en: {
        title: 'Evento — Multi-Tier Ticketing & Payment Verification',
        badge: 'Enterprise Web Platform',
        role: 'Full-Stack Developer & Backend Lead',
        period: '2026 • Malang, East Java',
        problem: 'Handling multi-session event ticketing, manual payment verifications, and participant upload proofs manually creates severe operational bottlenecks and error-prone tracking.',
        solution: 'Developed a robust web platform focused on manual payment verification for event transactions. Engineered the backend using Laravel to track payment statuses in real-time and implemented a secure file upload pipeline for participant receipts.',
        features: [
          'Manual payment verification engine for secure event transactions',
          'Laravel backend logic tracking participant payment status workflow',
          'Secure file upload system for payment proof submissions',
          'Normalized MySQL database design and seamless React UI integration'
        ],
        stack: ['Laravel 10', 'PHP 8.2', 'React.js', 'MySQL', 'PostgreSQL', 'Tailwind CSS', 'REST API'],
        githubUrl: 'https://github.com/PraNAtaP/evento-webapp'
      },
      id: {
        title: 'Evento — Sistem Tiket Multi-Sesi & Verifikasi Pembayaran',
        badge: 'Platform Web Enterprise',
        role: 'Full-Stack Developer & Backend Lead',
        period: '2026 • Malang, Jawa Timur',
        problem: 'Pengelolaan tiket kegiatan multi-sesi dan verifikasi manual bukti pembayaran secara konvensional menyebabkan hambatan operasional dan rawan kesalahan pencatatan.',
        solution: 'Membangun platform web terintegrasi untuk verifikasi pembayaran manual transaksi acara. Mengembangkan arsitektur backend Laravel untuk memantau status pembayaran secara real-time disertai sistem unggah berkas yang aman.',
        features: [
          'Mesin verifikasi pembayaran manual untuk transaksi tiket yang aman',
          'Logika backend Laravel yang melacak alur status pembayaran peserta',
          'Sistem unggah berkas bukti pembayaran yang terenkripsi dan terstruktur',
          'Rancangan basis data MySQL ternormalisasi berpadu antarmuka React yang responsif'
        ],
        stack: ['Laravel 10', 'PHP 8.2', 'React.js', 'MySQL', 'PostgreSQL', 'Tailwind CSS', 'REST API'],
        githubUrl: 'https://github.com/PraNAtaP/evento-webapp'
      }
    },
    reworth: {
      en: {
        title: 'ReWorth — Digital Waste Bank Management System',
        badge: 'Project Based Learning • Mobile & Web',
        role: 'Database Architect & Backend Developer',
        period: '2026 • Malang, East Java',
        problem: 'Community waste banks face low public engagement and trust deficit due to opaque manual ledgers, inconsistent pricing, and cumbersome physical passbooks.',
        solution: 'Developed an integrated waste management system consisting of a public website, a mobile app, and a specialized portal for waste sellers. Designed the relational database architecture and implemented the backend logic using PHP.',
        features: [
          'Multi-platform system: Main website, mobile application, and waste seller portal',
          'Normalized relational database structure in MySQL managing user transactions',
          'Automated backend ledger in PHP converting waste weights into verified digital records',
          'Intuitive mobile client built with Flutter (Dart) for community users'
        ],
        stack: ['Dart (Flutter)', 'PHP (Web)', 'MySQL', 'PostgreSQL', 'ERP Waste Management'],
        githubUrl: 'https://github.com/jsofiah/ReWorth'
      },
      id: {
        title: 'ReWorth — Sistem Manajemen Bank Sampah Digital',
        badge: 'Project Based Learning • Mobile & Web',
        role: 'Database Architect & Backend Developer',
        period: '2026 • Malang, Jawa Timur',
        problem: 'Bank sampah masyarakat menghadapi kendala rendahnya partisipasi dan kepercayaan warga akibat pencatatan manual buku kas yang lambat dan rentan selisih.',
        solution: 'Mengembangkan sistem pengelolaan sampah terintegrasi yang mencakup portal web publik, aplikasi mobile nasabah, dan portal khusus pengepul sampah. Merancang arsitektur basis data relasional serta logika backend menggunakan PHP.',
        features: [
          'Sistem multi-platform: Web utama, aplikasi mobile, dan portal mitra pengepul',
          'Struktur basis data relasional ternormalisasi di MySQL untuk mencatat transaksi',
          'Buku kas digital otomatis di backend PHP yang mengonversi timbangan sampah secara transparan',
          'Aplikasi mobile intuitif menggunakan Flutter (Dart) untuk kemudahan nasabah'
        ],
        stack: ['Dart (Flutter)', 'PHP (Web)', 'MySQL', 'PostgreSQL', 'ERP Waste Management'],
        githubUrl: 'https://github.com/jsofiah/ReWorth'
      }
    },
    datalab: {
      en: {
        title: 'Data Technology Laboratory Information System',
        badge: 'Academic Enterprise System',
        role: 'Backend Developer & Database Optimizer',
        period: '2025 • Malang, East Java',
        problem: 'Laboratory equipment cataloging, member details, research publications, and facility bookings required a centralized, secure departmental platform.',
        solution: 'Built a web-based system to manage laboratory data at the Data Technology Laboratory (Polinema), including member details, facilities, publications, and gallery. Optimized MySQL with Stored Procedures and Views for rapid retrieval.',
        features: [
          'Centralized laboratory data: member records, facility inventory, research publications, and gallery',
          'Backend engineered using PHP Native with strict MVC separation',
          'Optimized MySQL relational database using Stored Procedures and SQL Views',
          'Fast and secure data querying tailored for department faculty and students'
        ],
        stack: ['PHP Native', 'MySQL (Stored Procedures & Views)', 'PostgreSQL', 'Laboratory ERP'],
        githubUrl: 'https://github.com/pembunuhGila/PBL'
      },
      id: {
        title: 'Sistem Informasi Laboratorium Teknologi Data',
        badge: 'Sistem Informasi Akademik',
        role: 'Backend Developer & Database Optimizer',
        period: '2025 • Malang, Jawa Timur',
        problem: 'Katalogisasi inventaris laboratorium, data anggota, publikasi riset, dan peminjaman fasilitas memerlukan platform terpusat yang aman dan terstruktur.',
        solution: 'Membangun sistem informasi berbasis web untuk mengelola data Laboratorium Teknologi Data Polinema, meliputi data anggota, fasilitas, publikasi, dan galeri. Mengoptimalkan MySQL dengan Stored Procedures dan SQL Views untuk kecepatan akses data.',
        features: [
          'Pengelolaan terpusat: data anggota lab, inventaris fasilitas, publikasi riset, dan galeri kegiatan',
          'Backend dikembangkan dengan PHP Native menerapkan pola MVC terstruktur',
          'Optimalisasi query MySQL menggunakan Stored Procedures dan SQL Views',
          'Akses data cepat dan aman bagi dosen pembina dan mahasiswa'
        ],
        stack: ['PHP Native', 'MySQL (Stored Procedures & Views)', 'PostgreSQL', 'Laboratory ERP'],
        githubUrl: 'https://github.com/pembunuhGila/PBL'
      }
    },
    bca_audit: {
      en: {
        title: 'BCA Bank IT Audit Simulation',
        badge: 'IT Audit • COBIT 2019 • Academic Team Project',
        role: 'IT Auditor — Academic Team Simulation',
        period: '2026 • Malang, East Java',
        problem: 'As part of an IT Audit course, our team was tasked to simulate a full audit engagement at Bank Central Asia (BCA) — assessing IT governance, information security controls, and operational risks using the COBIT 2019 framework.',
        solution: 'The team conducted a structured audit simulation: defining audit scope, identifying key IT processes (EDM, APO, BAI, DSS), evaluating control effectiveness against COBIT 2019 maturity levels, and producing a formal Audit Finding & Recommendation Report presented to an academic panel.',
        features: [
          'Control assessment based on COBIT 2019 governance domains (EDM, APO, BAI, DSS)',
          'Risk matrix: identification, likelihood & impact scoring per control objective',
          'Gap analysis between current IT maturity state and target maturity level',
          'Formal audit finding report with prioritized remediation recommendations',
          'Simulated auditor-panel presentation of findings to academic evaluators'
        ],
        stack: ['COBIT 2019', 'IT Audit Methodology', 'Risk Assessment', 'Internal Controls', 'Banking IS', 'Microsoft Excel', 'Audit Report (Word)'],
        githubUrl: null
      },
      id: {
        title: 'Simulasi Audit IT Bank BCA',
        badge: 'Audit IT • COBIT 2019 • Proyek Kelompok Akademik',
        role: 'Auditor IT — Simulasi Tim Akademik',
        period: '2026 • Malang, Jawa Timur',
        problem: 'Sebagai bagian dari mata kuliah Audit TI, kelompok kami ditugaskan mensimulasikan proses audit IT menyeluruh di Bank Central Asia (BCA) — mengevaluasi tata kelola TI, kontrol keamanan informasi, dan risiko operasional menggunakan kerangka COBIT 2019.',
        solution: 'Tim melakukan simulasi audit terstruktur: mendefinisikan ruang lingkup audit, mengidentifikasi proses TI utama (EDM, APO, BAI, DSS), mengevaluasi efektivitas kontrol terhadap tingkat maturitas COBIT 2019, dan menghasilkan Laporan Temuan Audit beserta Rekomendasi yang dipresentasikan ke panel akademik.',
        features: [
          'Penilaian kontrol berdasarkan domain tata kelola COBIT 2019 (EDM, APO, BAI, DSS)',
          'Matriks risiko: identifikasi, penilaian kemungkinan & dampak per tujuan kontrol',
          'Analisis kesenjangan antara kondisi maturitas TI saat ini dan target maturitas',
          'Laporan temuan audit formal dengan rekomendasi remediasi berprioritas',
          'Presentasi temuan audit ke panel evaluator akademik sebagai tim auditor simulasi'
        ],
        stack: ['COBIT 2019', 'Metodologi Audit TI', 'Penilaian Risiko', 'Kontrol Internal', 'Sistem Informasi Perbankan', 'Microsoft Excel', 'Laporan Audit (Word)'],
        githubUrl: null
      }
    },
    k3_powergrid: {
      en: {
        title: 'K3-PowerGrid — Electricity Utility OHS (K3) Portal',
        badge: 'Project Based Learning • OHS / K3 Web Portal',
        role: 'OHS Researcher & Front-End Web Developer',
        period: '2026 • Malang, East Java',
        problem: 'Occupational Health and Safety (K3) procedures for high-risk electricity utility operations require structured, accessible digital documentation so field personnel and students can review safety standards clearly.',
        solution: 'Compiled comprehensive Occupational Health & Safety (K3) guidelines tailored to an electricity utility company case study as the final deliverable for the mandatory OHS/K3 course, and published the material as an interactive web portal on GitHub.',
        features: [
          'Structured OHS (K3) hazard identification and safety protocol modules for power grid operations',
          'Case-study-driven workplace safety documentation aligned with mandatory university K3 curriculum',
          'Clean, responsive static web interface built with HTML, CSS, and JavaScript',
          'Publicly hosted source code and web documentation via GitHub'
        ],
        stack: ['HTML5', 'CSS3', 'JavaScript', 'OHS / K3 Standards'],
        githubUrl: 'https://github.com/jsofiah/K3-PowerGrid'
      },
      id: {
        title: 'K3-PowerGrid — Portal Materi K3 Perusahaan Listrik',
        badge: 'Project Based Learning • Portal Web K3',
        role: 'Penyusun Materi K3 & Pengembang Web Front-End',
        period: '2026 • Malang, Jawa Timur',
        problem: 'Prosedur Keselamatan dan Kesehatan Kerja (K3) pada operasional perusahaan kelistrikan berisiko tinggi memerlukan dokumentasi digital yang terstruktur dan mudah diakses.',
        solution: 'Menyusun materi Keselamatan dan Kesehatan Kerja (K3) berbasis studi kasus perusahaan listrik sebagai proyek akhir mata kuliah wajib K3, lalu menyajikannya dalam bentuk situs web interaktif yang dipublikasikan di GitHub.',
        features: [
          'Modul identifikasi bahaya dan protokol keselamatan kerja (K3) operasional kelistrikan',
          'Dokumentasi keselamatan kerja berbasis studi kasus sesuai kurikulum wajib mata kuliah K3',
          'Antarmuka web statis responsif menggunakan HTML, CSS, dan JavaScript',
          'Dipublikasikan secara terbuka melalui repositori GitHub'
        ],
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Standar K3'],
        githubUrl: 'https://github.com/jsofiah/K3-PowerGrid'
      }
    },
    navtour: {
      en: {
        title: 'NavTour — AR & GPS Smart Tourism Platform',
        badge: 'Internal Competition 2026 • Smart Tourism Proposal',
        role: 'System Architect & UI/UX Designer (TIMSES)',
        period: '2026 • Malang Raya, East Java',
        problem: 'Tourists visiting Malang Raya—especially remote natural attractions or dense urban areas—often struggle with inaccurate 2D map navigation, signal interference (canopy/NLOS), and lack of real-time contextual information, increasing the risk of getting lost.',
        solution: 'Proposed NavTour (TIMSES, JTI Polinema Internal Competition 2026): a Markerless Augmented Reality (AR) and GPS navigation platform powered by Hierarchical Coordinate Transformation Architecture (HCTA), Visual Inertial Odometry (VIO), Absolute Pose Regressor (APR), Semantic Segmentation, and probabilistic Drift Correction.',
        features: [
          'Markerless AR real-time path overlay anchored precisely onto physical roads and walkways',
          'VIO + APR + Drift Correction pipeline to mitigate GPS canopy & urban canyon signal errors',
          'Semantic Segmentation for recognizing physical objects (trails, stairs, entrances) via camera',
          'User-friendly mobile UI/UX (Home alerts, Interactive Map, AR View, Profile stats) plus optional voice guidance & live camera translation',
          '3D asset modelling for AR markers, virtual directional lines, and interactive destination overlays',
          'Destination manager & MSME (UMKM) integration for real-time route updates, visitor analytics, and local product discovery'
        ],
        stack: ['Markerless AR', 'GPS & VIO', 'HCTA & APR', 'Semantic Segmentation', '3D Modelling', 'UI/UX Design', 'Smart Tourism'],
        githubUrl: null
      },
      id: {
        title: 'NavTour — Platform Pariwisata Cerdas Berbasis AR & GPS',
        badge: 'Internal Competition 2026 • Proposal Smart Tourism',
        role: 'Perancang Sistem & UI/UX (Tim TIMSES)',
        period: '2026 • Malang Raya, Jawa Timur',
        problem: 'Wisatawan di destinasi Malang Raya—terutama wisata alam terpencil maupun area padat—sering mengalami kendala navigasi peta 2D konvensional, gangguan sinyal GPS (kanopi hutan/NLOS), serta minimnya informasi kontekstual secara real-time sehingga berisiko tersesat.',
        solution: 'Merancang proposal platform NavTour (Tim TIMSES, Internal Competition 2026 JTI Polinema): aplikasi navigasi berbasis integrasi Markerless Augmented Reality (AR) dan GPS yang didukung arsitektur HCTA, Visual Inertial Odometry (VIO), Absolute Pose Regressor (APR), Semantic Segmentation, serta modul Drift Correction probabilistik.',
        features: [
          'Overlay garis rute virtual Markerless AR secara real-time yang menempel presisi pada permukaan jalan',
          'Integrasi VIO, APR, dan Drift Correction untuk menekan error posisi GPS di area hutan maupun urban canyon',
          'Algoritma Semantic Segmentation untuk mengenali objek fisik (jalan, tangga, pintu masuk) langsung via kamera',
          'Desain UI/UX ramah lintas usia (Beranda pemberitahuan, Peta interaktif, Navigasi AR, Statistik profil) dengan fitur opsional voice guidance & penerjemah kamera',
          'Pembuatan model aset 3D untuk penanda AR, garis arah virtual, dan overlay informasi destinasi interaktif',
          'Integrasi pengelola destinasi & UMKM lokal untuk pembaruan rute seketika, analitik pola jelajah, dan visibilitas produk'
        ],
        stack: ['Markerless AR', 'GPS & VIO', 'HCTA & APR', 'Semantic Segmentation', '3D Modelling', 'Desain UI/UX', 'Smart Tourism'],
        githubUrl: null
      }
    },
    thelook_bi: {
      en: {
        title: 'TheLook E-Commerce — Data Mart & Power BI Dashboard',
        badge: 'Business Intelligence • Semester 5 Final Project',
        role: 'BI Developer & Data Modeler (Individual Project)',
        period: 'December 2026 • Malang, East Java',
        problem: 'Order fulfillment and inventory data at TheLook E-Commerce were stored separately across raw CSV tables (order_items: 181,759 rows; inventory_items: 490,705 rows; products, users, distribution_centers), making it difficult for management to analyze cross-process questions such as the link between stock levels, fulfillment speed, and shipments.',
        solution: 'Designed a Galaxy Schema (Fact Constellation) Data Mart in Power BI connecting two fact tables—Fact_Pesanan_Item (Accumulating Snapshot) and Fact_Persediaan_Bulanan (Periodic Snapshot)—through three conformed dimensions (Dim_Tanggal, Dim_Kategori, Dim_Pusat_Distribusi). Executed ETL in Power Query Editor, built DAX KPI measures, and delivered 3 interactive dashboard pages.',
        features: [
          'Defined 7 business questions (P1–P7), KPIs, and a traceability matrix mapping every visual to a decision-maker',
          'Modeled Star/Galaxy Schema with Accumulating Snapshot (4 date milestones via USERELATIONSHIP, null mapped to -1) and Periodic Snapshot',
          'Performed Power Query ETL across 5 Kaggle tables (700K+ combined rows): data type conversion, YYYYMMDD keys, Duration.Days shipping time',
          'Authored DAX measures using COUNTROWS, CALCULATE, USERELATIONSHIP, DIVIDE, AVERAGE, LASTNONBLANK, and DATEADD',
          'Built 3 interactive Power BI pages: Order Fulfillment Dashboard, Inventory Dashboard, and Executive Summary (scatter plots for cross-process analysis)'
        ],
        stack: ['Power BI', 'DAX', 'Power Query ETL', 'Star & Galaxy Schema', 'Data Mart', 'KPI Modeling'],
        githubUrl: null
      },
      id: {
        title: 'TheLook E-Commerce — Data Mart & Dasbor Power BI',
        badge: 'Kecerdasan Bisnis (BI) • Proyek Akhir Semester 5',
        role: 'BI Developer & Data Modeler (Proyek Individu)',
        period: 'Desember 2026 • Malang, Jawa Timur',
        problem: 'Data pemenuhan pesanan dan persediaan TheLook E-Commerce tersebar di beberapa tabel mentah (order_items: 181.759 baris; inventory_items: 490.705 baris; products, users, distribution_centers) sehingga manajemen kesulitan menjawab pertanyaan lintas proses seperti hubungan antara ketersediaan stok, kecepatan pemenuhan, dan volume pengiriman.',
        solution: 'Merancang Data Mart berbasis Galaxy Schema (Fact Constellation) di Power BI yang menghubungkan dua tabel fakta—Fact_Pesanan_Item (Accumulating Snapshot) dan Fact_Persediaan_Bulanan (Periodic Snapshot)—melalui tiga dimensi conformed (Dim_Tanggal, Dim_Kategori, Dim_Pusat_Distribusi). Melakukan ETL dengan Power Query Editor, menyusun measure DAX, serta membangun 3 halaman dasbor interaktif.',
        features: [
          'Merumuskan 7 pertanyaan bisnis (P1–P7), KPI, dan matriks keterlacakan yang memetakan tiap visual ke pengambil keputusan',
          'Memodelkan Star/Galaxy Schema: Accumulating Snapshot (4 milestone tanggal dengan USERELATIONSHIP, null diganti -1) dan Periodic Snapshot',
          'Melaksanakan ETL Power Query pada 5 tabel dataset Kaggle (700K+ baris gabungan): konversi tipe, kunci YYYYMMDD, durasi kirim (Duration.Days)',
          'Menulis measure DAX menggunakan COUNTROWS, CALCULATE, USERELATIONSHIP, DIVIDE, AVERAGE, LASTNONBLANK, dan DATEADD',
          'Membangun 3 halaman dasbor Power BI: Dasbor Pesanan, Dasbor Persediaan, dan Ringkasan Eksekutif (scatter plot analisis lintas proses)'
        ],
        stack: ['Power BI', 'DAX', 'Power Query ETL', 'Star & Galaxy Schema', 'Data Mart', 'Pemodelan KPI'],
        githubUrl: null
      }
    },
    dw_kelompok3: {
      en: {
        title: 'E-Commerce Sales Data Warehouse — Pentaho ETL & Star Schema',
        badge: 'Data Warehouse Course • Team Project',
        role: 'Data Warehouse & ETL Developer (Team Project)',
        period: '2026 • Malang, East Java',
        problem: 'Raw e-commerce CSV files (orders, order items, customers, products, and category translations) needed to be cleansed, integrated, and loaded into an analytical Star Schema so sales performance can be analyzed efficiently across multiple dimensions.',
        solution: 'Designed a Star Schema (documented in Star Schema.png) and developed four Pentaho Data Integration (Kettle) ETL transformation files (.ktr) to populate three dimension tables and one central sales fact table.',
        features: [
          'trans_dim_pelanggan.ktr: Extracts customer CSV, selects standardized attributes, and loads dim_pelanggan',
          'trans_dim_produk.ktr: Merges products & category translation CSVs using StreamLookup and loads dim_produk',
          'trans_dim_waktu.ktr: Extracts order dates, derives time attributes via Calculator, sorts & deduplicates (Unique rows) into dim_waktu',
          'fact_penjualan.ktr: Joins orders & order items (MergeJoin), calculates date keys & total sales (Calculator), aggregates (GroupBy), and loads fact_penjualan'
        ],
        stack: ['Pentaho Data Integration (Kettle)', 'ETL (.ktr)', 'Star Schema', 'Data Warehouse', 'CSV Processing'],
        githubUrl: 'https://github.com/tersiqo/DW_Kelompok_3'
      },
      id: {
        title: 'Data Warehouse Penjualan E-Commerce — ETL Pentaho & Star Schema',
        badge: 'Mata Kuliah Data Warehouse • Proyek Kelompok',
        role: 'Pengembang Data Warehouse & ETL (Proyek Kelompok)',
        period: '2026 • Malang, Jawa Timur',
        problem: 'File CSV mentah e-commerce (orders, order items, customers, products, dan category translation) perlu dibersihkan, diintegrasikan, dan dimuat ke dalam struktur Star Schema agar analitik penjualan dapat dilakukan dengan efisien dari berbagai dimensi.',
        solution: 'Merancang arsitektur Star Schema (Star Schema.png) dan mengembangkan empat file transformasi ETL Pentaho Data Integration (Kettle) berformat .ktr untuk mengisi tiga tabel dimensi dan satu tabel fakta penjualan.',
        features: [
          'trans_dim_pelanggan.ktr: Ekstraksi CSV pelanggan, seleksi atribut standar, dan pemuatan ke dim_pelanggan',
          'trans_dim_produk.ktr: Menggabungkan CSV produk & terjemahan kategori menggunakan StreamLookup lalu memuat ke dim_produk',
          'trans_dim_waktu.ktr: Ekstraksi tanggal pesanan, derivasi atribut waktu (Calculator), pengurutan & deduplikasi (Unique rows) ke dim_waktu',
          'fact_penjualan.ktr: Menggabungkan orders & order items (MergeJoin), menghitung kunci waktu & total penjualan (Calculator), agregasi (GroupBy), dan pemuatan ke fact_penjualan'
        ],
        stack: ['Pentaho Data Integration (Kettle)', 'ETL (.ktr)', 'Star Schema', 'Data Warehouse', 'Pemrosesan CSV'],
        githubUrl: 'https://github.com/tersiqo/DW_Kelompok_3'
      }
    },
    cosmetic_jar_3d: {
      en: {
        title: '3D Modeling Exercise — Cosmetic Jar (Blender Basics)',
        badge: 'Self-Paced Practice • Basic 3D Modelling',
        role: '3D Modelling Learner (Individual Exercise)',
        period: '2026 • Basic Learning Stage',
        problem: 'To build foundational skills in 3D product visualization, hands-on practice in Blender 5.3 was needed to understand real-world object scaling, clean tubular geometry, and smooth surface modeling for product packaging.',
        solution: 'Modeled a base cosmetic cream jar in Blender 5.3 using cylindrical geometry with a hollow interior, realistic physical dimensions (7.5 cm × 7.5 cm × 3.73 cm), and Catmull-Clark Subdivision Surface smoothing. Current status: basic learning stage — main form is complete, not yet textured/shaded or exported to VR formats.',
        features: [
          'Built base cylindrical geometry and shaped the hollow interior (tubular shape) resembling a cosmetic cream jar',
          'Set realistic real-world object scale: 7.5 cm × 7.5 cm × 3.73 cm',
          'Applied Subdivision Surface (Catmull-Clark) modifier for smooth curvature and clean surfaces',
          'Explored screw/thread modeling using Curve Spiral (exploratory stage; not final)',
          'Organized the scene, enabled supporting add-on (Extra Curve Objects), and inspected geometry via perspective/orthographic views'
        ],
        stack: ['Blender 5.3', '3D Modelling', 'Subdivision Surface (Catmull-Clark)', 'Curve Spiral', 'Extra Curve Objects'],
        githubUrl: null
      },
      id: {
        title: 'Latihan Modeling 3D — Jar Kosmetik (Dasar Blender)',
        badge: 'Latihan Mandiri • Dasar 3D Modelling',
        role: 'Pembelajar 3D Modelling (Latihan Mandiri)',
        period: '2026 • Tahap Belajar Dasar',
        problem: 'Untuk membangun pemahaman dasar visualisasi produk 3D, diperlukan latihan mandiri awal menggunakan Blender 5.3 guna mempelajari skala objek dunia nyata, geometri tubular berongga, serta penghalusan permukaan kemasan produk.',
        solution: 'Membangun bentuk dasar jar krim kosmetik di Blender 5.3 dengan geometri silinder berongga, skala realistis (7.5 cm × 7.5 cm × 3.73 cm), dan penghalusan Subdivision Surface (Catmull-Clark). Status saat ini: tahap belajar dasar — bentuk utama sudah jadi, belum diberi material/tekstur dan belum diekspor ke format VR.',
        features: [
          'Membuat geometri dasar silinder dan membentuk rongga dalam (tubular shape) menyerupai jar krim kosmetik',
          'Mengatur skala objek secara realistis: 7.5 cm × 7.5 cm × 3.73 cm',
          'Menerapkan Subdivision Surface (Catmull-Clark) untuk menghaluskan bentuk',
          'Berlatih membuat ulir/drat menggunakan Curve Spiral (tahap eksplorasi; belum final)',
          'Menata scene, mengaktifkan add-on pendukung (Extra Curve Objects), serta meninjau objek dari sudut perspective/orthographic'
        ],
        stack: ['Blender 5.3', '3D Modelling', 'Subdivision Surface (Catmull-Clark)', 'Curve Spiral', 'Extra Curve Objects'],
        githubUrl: null
      }
    },
    flutter_fundamental: {
      en: {
        title: 'Flutter Fundamental (Part 1) — Basic Widgets',
        badge: 'Mobile Development Practice • Flutter & Dart',
        role: 'Mobile Developer Learner (Individual Repository)',
        period: '2026 • Personal Practice',
        problem: 'To build a solid foundation in cross-platform mobile development before tackling full applications, structured practice with core Flutter widgets, local assets, and modular Dart file organization was required.',
        solution: 'Created the flutter-fundamental-part1 repository organizing essential Material and Cupertino UI components into dedicated modules inside lib/basic_widgets/, configured with pubspec.yaml and ready across Android, iOS, Web, and Desktop targets.',
        features: [
          'text_widget.dart: Reusable custom Text widget practice and typography styling',
          'image_widget.dart: Rendering images and managing local project assets via pubspec.yaml',
          'loading_cupertino.dart: Implementing iOS-style Cupertino loading indicator widget',
          'fab_widget.dart: Building an interactive Material FloatingActionButton widget',
          'main.dart: Interactive Date Picker using StatefulWidget, showDatePicker, and ElevatedButton'
        ],
        stack: ['Flutter', 'Dart', 'Material Widgets', 'Cupertino Widgets', 'pubspec.yaml', 'VS Code'],
        githubUrl: 'https://github.com/zeyriellz/flutter-fundamental-part1'
      },
      id: {
        title: 'Flutter Fundamental (Part 1) — Widget Dasar',
        badge: 'Latihan Pengembangan Mobile • Flutter & Dart',
        role: 'Pembelajar Mobile Developer (Repositori Pribadi)',
        period: '2026 • Latihan Mandiri',
        problem: 'Untuk membangun fondasi pengembangan aplikasi mobile lintas platform sebelum mengerjakan aplikasi penuh, dibutuhkan latihan terstruktur terkait widget inti Flutter, aset lokal, dan organisasi file Dart secara modular.',
        solution: 'Membuat repositori flutter-fundamental-part1 yang memisahkan komponen UI Material dan Cupertino ke dalam modul khusus di folder lib/basic_widgets/, terkonfigurasi melalui pubspec.yaml untuk target Android, iOS, Web, dan Desktop.',
        features: [
          'text_widget.dart: Latihan komponen Text reusable dan pengaturan tipografi',
          'image_widget.dart: Menampilkan gambar dan mengelola aset lokal melalui pubspec.yaml',
          'loading_cupertino.dart: Implementasi indikator loading bergaya iOS (Cupertino)',
          'fab_widget.dart: Pembuatan komponen tombol interaktif FloatingActionButton (Material)',
          'main.dart: Contoh Date Picker interaktif menggunakan StatefulWidget, showDatePicker, dan ElevatedButton'
        ],
        stack: ['Flutter', 'Dart', 'Material Widgets', 'Cupertino Widgets', 'pubspec.yaml', 'VS Code'],
        githubUrl: 'https://github.com/zeyriellz/flutter-fundamental-part1'
      }
    }
  };

  const modal = document.getElementById('project-modal');
  const modalBox = document.getElementById('modal-box');
  const modalContent = document.getElementById('modal-content');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');

  const openModal = (projectId) => {
    const project = projectDetails[projectId];
    if (!project || !modal || !modalContent) return;
    const lang = getCurrentLang();
    const data = project[lang] || project.en;
    const dict = translations[lang];
    const hasGithub = !!(data.githubUrl);

    modalContent.innerHTML = `
      <div class="space-y-4 text-left">
        <div>
          <span class="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold border border-[var(--accent-berry-border)] bg-[var(--accent-berry-light)] text-[var(--accent-berry)] mb-2">
            ${data.badge}
          </span>
          <h3 class="text-2xl sm:text-3xl font-black text-[var(--text-main)] tracking-tight">${data.title}</h3>
          <p class="text-xs font-mono text-[var(--accent-berry)] mt-1 font-semibold">${data.role} ${dict.modal_role_sep} ${data.period}</p>
        </div>

        <div class="space-y-1.5">
          <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-berry)] font-bold">${dict.modal_problem}</h4>
          <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-subtle)]">
            ${data.problem}
          </p>
        </div>

        <div class="space-y-1.5">
          <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-berry)] font-bold">${dict.modal_solution}</h4>
          <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-subtle)]">
            ${data.solution}
          </p>
        </div>

        <div class="space-y-1.5">
          <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-berry)] font-bold">${dict.modal_features}</h4>
          <ul class="text-xs sm:text-sm text-[var(--text-secondary)] space-y-2">
            ${data.features.map(f => `
              <li class="flex items-start gap-2.5">
                <i class="fa-solid fa-circle-check text-[var(--accent-berry)] mt-1 text-xs"></i>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-berry)] font-bold">${dict.modal_stack}</h4>
          <div class="flex flex-wrap gap-2">
            ${data.stack.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
          ${hasGithub
            ? `<a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-berry px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                <i class="fa-brands fa-github text-sm"></i>
                <span>${dict.modal_view_github}</span>
              </a>`
            : `<span class="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-2 italic">
                <i class="fa-solid fa-lock text-xs text-[var(--accent-berry)]"></i>
                ${dict.modal_internal}
              </span>`}
          <button id="modal-inner-close" class="btn-outline-berry px-4 py-2 rounded-xl text-xs font-mono cursor-pointer">
            ${dict.modal_close}
          </button>
        </div>
      </div>
    `;

    modalBox.scrollTop = 0;
    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modalBox.classList.remove('scale-95');
      modalBox.classList.add('scale-100');
    }, 10);

    const innerClose = document.getElementById('modal-inner-close');
    if (innerClose) innerClose.addEventListener('click', closeModal);
  };

  const closeModal = () => {
    if (!modal || !modalBox) return;
    modalBox.classList.remove('scale-100');
    modalBox.classList.add('scale-95');
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 280);
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-project')));
  });
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeModal();
  });

  // Re-open modal (if open) on language change
  window.addEventListener('portfolio:lang-changed', () => {
    // nothing — modal text is fixed at open-time; user re-opens to see new lang
  });


  // ========================================================================
  // 14. SKILL BAR ANIMATION
  // ========================================================================
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if ('IntersectionObserver' in window && skillBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute('data-width') || bar.style.width;
          bar.style.width = '0%';
          setTimeout(() => { bar.style.width = targetWidth; }, 120);
          skillObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.25 });
    skillBars.forEach(bar => skillObserver.observe(bar));
  }


  // ========================================================================
  // 15. GALLERY PHOTO LIGHTBOX (Caption-free full view)
  // ========================================================================
  const momentTiles = Array.from(document.querySelectorAll('.moment-tile'));
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (momentTiles.length > 0 && lightbox && lightboxImg) {
    let activeIdx = 0;

    const showPhotoAt = (idx) => {
      activeIdx = (idx + momentTiles.length) % momentTiles.length;
      const img = momentTiles[activeIdx].querySelector('img');
      if (!img) return;
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || 'Gallery photo';
    };

    const openLightbox = (idx) => {
      showPhotoAt(idx);
      lightbox.classList.remove('hidden');
      setTimeout(() => {
        lightbox.classList.remove('opacity-0');
        lightboxImg.classList.remove('scale-95');
        lightboxImg.classList.add('scale-100');
      }, 10);
    };

    const closeLightbox = () => {
      lightboxImg.classList.remove('scale-100');
      lightboxImg.classList.add('scale-95');
      lightbox.classList.add('opacity-0');
      setTimeout(() => lightbox.classList.add('hidden'), 260);
    };

    momentTiles.forEach((tile, idx) => {
      tile.addEventListener('click', () => openLightbox(idx));
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => showPhotoAt(activeIdx - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => showPhotoAt(activeIdx + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPhotoAt(activeIdx - 1);
      if (e.key === 'ArrowRight') showPhotoAt(activeIdx + 1);
    });
  }

});