/* ================================================
   SARIKA DANGOL — PORTFOLIO JAVASCRIPT
   Features: Loader, Cursor, Navbar, Typing, 
             Particles, Scroll Reveal, Skill Bars,
             Form, Back-to-Top, CV Download (jsPDF)
   ================================================ */

'use strict';

/* ================================================
   1. DOM READY
   ================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNavbar();
  initTypingEffect();
  initParticles();
  initScrollReveal();
  initSkillBars();
  initBackToTop();
  initFooterYear();
  initNavHighlight();
  initHamburger();
});

/* ================================================
   2. LOADER
   ================================================ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger hero animations after load
      document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 150 + 200);
      });
    }, 800);
  });
}

/* ================================================
   3. CUSTOM CURSOR
   ================================================ */
function initCursor() {
  const dot     = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let outX = 0, outY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth outline follow
  function animateOutline() {
    outX += (mouseX - outX) * 0.15;
    outY += (mouseY - outY) * 0.15;
    outline.style.left = outX + 'px';
    outline.style.top  = outY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Hover effect on interactive elements
  const interactives = document.querySelectorAll(
    'a, button, .project-card, .contact-card, .stat-box, .skill-pill, .timeline-card'
  );
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      outline.style.width  = '55px';
      outline.style.height = '55px';
      outline.style.borderColor = 'rgba(212,168,67,0.9)';
      dot.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      outline.style.width  = '36px';
      outline.style.height = '36px';
      outline.style.borderColor = 'rgba(212,168,67,0.5)';
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}

/* ================================================
   4. NAVBAR — scroll behaviour
   ================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ================================================
   5. HAMBURGER MENU
   ================================================ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ================================================
   6. TYPING EFFECT (Hero roles)
   ================================================ */
function initTypingEffect() {
  const el = document.getElementById('roleDynamic');
  if (!el) return;

  const roles = [
    'Web Developer',
    'Team Leader',
    'IT Support Pro',
    'BCA Student',
    'Problem Solver',
    'Trainer & Mentor'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const current = roles[roleIndex];
    const displayed = isDeleting
      ? current.substring(0, charIndex - 1)
      : current.substring(0, charIndex + 1);

    el.textContent = displayed;

    if (!isDeleting && displayed === current) {
      // Pause at end
      setTimeout(() => { isDeleting = true; type(); }, 1800);
      return;
    }
    if (isDeleting && displayed === '') {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 120;
    } else {
      charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
      typeSpeed = isDeleting ? 60 : 100;
    }

    setTimeout(type, typeSpeed);
  }

  // Start after short delay
  setTimeout(type, 1800);
}

/* ================================================
   7. PARTICLE CANVAS
   ================================================ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width  = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x   = Math.random() * w;
      this.y   = Math.random() * h;
      this.r   = Math.random() * 1.5 + 0.3;
      this.vx  = (Math.random() - 0.5) * 0.3;
      this.vy  = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,168,67,${this.alpha})`;
      ctx.fill();
    }
  }

  // Create particles
  const COUNT = 80;
  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(212,168,67,${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ================================================
   8. SCROLL REVEAL — IntersectionObserver
   ================================================ */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ================================================
   9. SKILL BARS — animate on scroll
   ================================================ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const target = bar.getAttribute('data-width');
        // Small delay for stagger
        setTimeout(() => {
          bar.style.width = target + '%';
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

/* ================================================
   10. BACK TO TOP
   ================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ================================================
   11. FOOTER YEAR
   ================================================ */
function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ================================================
   12. NAV ACTIVE HIGHLIGHT ON SCROLL
   ================================================ */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }, { passive: true });
}

/* ================================================
   13. CONTACT FORM
   ================================================ */
function handleFormSubmit(e) {
  e.preventDefault();
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  // Simple feedback — integrate with Formspree/EmailJS as needed
  form.style.display = 'none';
  success.classList.add('show');

  // Reset after 5 seconds
  setTimeout(() => {
    form.reset();
    form.style.display = 'flex';
    success.classList.remove('show');
  }, 5000);
}

/* ================================================
   14. DOWNLOAD CV (jsPDF)
   ================================================ */
function downloadCV() {
  const { jsPDF } = window.jspdf;
  if (!jsPDF) {
    alert('PDF library not loaded. Please check your internet connection.');
    return;
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // ---- Helpers ----
  const W = 210;
  const MARGIN = 18;
  const CONTENT_W = W - MARGIN * 2;
  let y = 0;

  const colors = {
    darkBg:   [10,  14,  26],
    gold:     [212, 168, 67],
    teal:     [45,  212, 191],
    white:    [238, 242, 255],
    light:    [136, 146, 176],
    bodyBg:   [19,  25,  41],
    cardBg:   [22,  32,  54],
  };

  function setColor(arr)   { doc.setTextColor(...arr); }
  function setFill(arr)    { doc.setFillColor(...arr); }
  function setDraw(arr)    { doc.setDrawColor(...arr); }
  function setFont(name, style, size) {
    doc.setFont(name, style);
    doc.setFontSize(size);
  }

  function checkPage(needed = 12) {
    if (y + needed > 280) {
      doc.addPage();
      y = 20;
      // Side bar on new page
      setFill(colors.darkBg);
      doc.rect(0, 0, 60, 297, 'F');
    }
  }

  // ---- Page background ----
  setFill(colors.darkBg);
  doc.rect(0, 0, W, 297, 'F');

  // ---- Left Sidebar ----
  setFill([15, 22, 40]);
  doc.rect(0, 0, 60, 297, 'F');

  // Gold accent line on sidebar
  setFill(colors.gold);
  doc.rect(58, 0, 2, 297, 'F');

  // ---- HEADER ----
  // Header background
  setFill([15, 22, 40]);
  doc.rect(60, 0, 150, 52, 'F');
  setFill(colors.gold);
  doc.rect(60, 50, 150, 2, 'F');

  // Name
  setFont('helvetica', 'bold', 26);
  setColor(colors.white);
  doc.text('SARIKA DANGOL', 68, 22);

  // Title
  setFont('helvetica', 'normal', 10);
  setColor(colors.gold);
  doc.text('BCA Student  ·  Web Developer  ·  Team Leader', 68, 31);

  // Contact row
  setFont('helvetica', 'normal', 7.5);
  setColor(colors.light);
  doc.text('dangolsarika29@gmail.com   |   github.com/iludangol   |   Nepal', 68, 41);

  // ---- SIDEBAR CONTENT ----
  function sidebarSection(title, startY) {
    setFont('helvetica', 'bold', 8);
    setColor(colors.gold);
    doc.text(title.toUpperCase(), 6, startY);
    setFill(colors.gold);
    doc.rect(6, startY + 1.5, 48, 0.5, 'F');
    return startY + 8;
  }

  // Skills section in sidebar
  let sy = 60;
  sy = sidebarSection('SKILLS', sy);

  const techSkills = [
    { name: 'HTML & CSS', pct: 85 },
    { name: 'PHP & MySQL', pct: 80 },
    { name: 'JavaScript', pct: 70 },
    { name: 'Networking', pct: 75 },
    { name: 'Payment APIs', pct: 70 },
  ];

  techSkills.forEach(skill => {
    setFont('helvetica', 'normal', 7);
    setColor(colors.light);
    doc.text(skill.name, 6, sy);
    // Track
    setFill([30, 40, 60]);
    doc.rect(6, sy + 1.5, 48, 3, 'F');
    // Fill
    setFill(colors.gold);
    doc.rect(6, sy + 1.5, 48 * skill.pct / 100, 3, 'F');
    sy += 10;
  });

  sy += 5;
  sy = sidebarSection('SOFT SKILLS', sy);
  const softSkills = [
    'Team Leadership',
    'Customer Support',
    'Training & Mentoring',
    'Quality Improvement',
    'Problem Solving',
    'Communication',
    'Decision Making',
    'Operations Mgmt',
  ];
  softSkills.forEach(s => {
    setFont('helvetica', 'normal', 7);
    setColor(colors.light);
    doc.text('▸ ' + s, 6, sy);
    sy += 6.5;
  });

  sy += 4;
  sy = sidebarSection('EDUCATION', sy);
  setFont('helvetica', 'bold', 7.5);
  setColor(colors.white);
  doc.text('BCA (8th Semester)', 6, sy); sy += 5.5;
  setFont('helvetica', 'normal', 7);
  setColor(colors.light);
  doc.text('Bachelor in Computer', 6, sy); sy += 4.5;
  doc.text('Application — Ongoing', 6, sy); sy += 9;

  sy += 2;
  sy = sidebarSection('CONNECT', sy);
  setFont('helvetica', 'normal', 7);
  setColor(colors.teal);
  doc.text('dangolsarika29@gmail.com', 6, sy); sy += 6;
  doc.text('github.com/iludangol', 6, sy); sy += 6;
  doc.text('linkedin.com/in/sarika', 6, sy);

  // ---- MAIN CONTENT ----
  y = 58;
  const MX = 65;   // main x start
  const MW = 135;  // main content width

  function mainSection(title) {
    checkPage(20);
    setFont('helvetica', 'bold', 10);
    setColor(colors.gold);
    doc.text(title.toUpperCase(), MX, y);
    setFill(colors.gold);
    doc.rect(MX, y + 1.5, MW, 0.5, 'F');
    y += 10;
  }

  function jobEntry(role, company, bullets) {
    checkPage(30);
    setFont('helvetica', 'bold', 9);
    setColor(colors.white);
    doc.text(role, MX, y); y += 5;
    setFont('helvetica', 'italic', 7.5);
    setColor(colors.teal);
    doc.text(company, MX, y); y += 5;
    setFont('helvetica', 'normal', 7.5);
    setColor(colors.light);
    bullets.forEach(b => {
      const lines = doc.splitTextToSize('▸ ' + b, MW - 4);
      lines.forEach(line => { checkPage(6); doc.text(line, MX + 2, y); y += 4.5; });
    });
    y += 4;
  }

  function projectEntry(name, tech, bullets) {
    checkPage(30);
    setFill(colors.cardBg);
    // Card background
    const cardH = 8 + bullets.length * 4.5 + 8;
    doc.rect(MX - 1, y - 4, MW + 2, cardH, 'F');
    setFill(colors.gold);
    doc.rect(MX - 1, y - 4, 1.5, cardH, 'F');

    setFont('helvetica', 'bold', 9);
    setColor(colors.white);
    doc.text(name, MX + 3, y); y += 5;
    setFont('helvetica', 'normal', 7);
    setColor(colors.teal);
    doc.text('Tech: ' + tech, MX + 3, y); y += 5;
    setFont('helvetica', 'normal', 7.5);
    setColor(colors.light);
    bullets.forEach(b => {
      const lines = doc.splitTextToSize('▸ ' + b, MW - 8);
      lines.forEach(line => { checkPage(5); doc.text(line, MX + 3, y); y += 4.5; });
    });
    y += 6;
  }

  // EXPERIENCE
  mainSection('WORK EXPERIENCE');

  jobEntry(
    'Team Leader — Customer Support',
    'Kalash Services Pvt. Ltd. · WorldLink Client',
    [
      'Managed and supervised a team of 35 customer support representatives.',
      'Led team to achieve top-performing results for 8–9 consecutive months.',
      'Monitored team performance, productivity, and service quality metrics.',
      'Assisted team members in resolving escalations and complex issues.',
      'Coordinated daily operations and ensured smooth workflow management.',
    ]
  );

  jobEntry(
    'Trainer & Quality Support',
    'Kalash Services Pvt. Ltd. · WorldLink Client',
    [
      'Provided training and mentoring to underperforming team members.',
      'Conducted performance improvement sessions and one-on-one coaching.',
      'Improved communication, customer handling, and troubleshooting skills.',
      'Maintained service quality and operational standards.',
    ]
  );

  jobEntry(
    'Network Operations & IT Support Intern',
    'WorldLink Communications Ltd.',
    [
      'Assisted in monitoring network operations and identifying connectivity issues.',
      'Learned troubleshooting techniques for network and customer-side problems.',
      'Worked with internal systems and support tools for issue management.',
      'Gained practical exposure to IT support and network management.',
    ]
  );

  // PROJECTS
  mainSection('PROJECTS');

  projectEntry(
    'iDeep — Smart Electronics eCommerce',
    'PHP, MySQL, HTML, CSS, JavaScript',
    [
      'Built a full-stack eCommerce app for electronic products.',
      'Implemented product rating and recommendation features.',
      'Integrated Khalti and eSewa payment gateways.',
    ]
  );

  projectEntry(
    'Food Ordering System',
    'PHP, MySQL, HTML, CSS, JavaScript',
    [
      'Developed a food ordering system with ordering and product management.',
      'Connected frontend and backend for dynamic data handling.',
    ]
  );

  projectEntry(
    'Web-Based Network Monitoring System',
    'PHP, Networking Concepts, ICMP/Ping',
    [
      'Built a real-time network monitoring system to track device availability.',
      'Implemented continuous ping monitoring and dashboard status updates.',
      'Logged uptime/downtime information for analysis.',
    ]
  );

  // Page numbers
  const pageCount = doc.internal.getNumberOfPages();
  for (let p = 1; p <= pageCount; p++) {
    doc.setPage(p);
    setFont('helvetica', 'normal', 7);
    setColor(colors.light);
    doc.text(`Page ${p} of ${pageCount}`, W - MARGIN, 291, { align: 'right' });
    doc.text('Sarika Dangol — Portfolio CV', MARGIN + 62, 291);
  }

  // Save
  doc.save('Sarika_Dangol_CV.pdf');
}