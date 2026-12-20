/**
 * TPO Market Profile Guide - Interactions
 * - Mobile navigation
 * - "Build a profile" step demo
 * - Day type explorer
 */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // ----------------------------
  // Mobile navigation
  // ----------------------------
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  function closeNav() {
    if (!navToggle || !mainNav) return;
    mainNav.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  function openNav() {
    if (!navToggle || !mainNav) return;
    mainNav.classList.add('open');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.contains('open');
      if (isOpen) closeNav();
      else openNav();
    });

    // Close menu when a nav link is clicked
    mainNav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeNav();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    // Reset nav state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 800) {
          closeNav();
        }
      }, 100);
    });
  }

  // ----------------------------
  // Build-a-profile demo
  // ----------------------------
  const buildTabs = Array.from(document.querySelectorAll('.build-tab[data-step]'));
  const buildCaption = document.getElementById('buildCaption');
  const demoRows = Array.from(document.querySelectorAll('.demo-cells[data-row]'));

  // Profile data by price row (top to bottom in the DOM)
  // Each step accumulates letters.
  const profileSteps = {
    1: {
      caption: '<strong>Period A (open):</strong> The first 30 minutes set the opening range. Letters A mark every price traded during this period.',
      rows: {
        '101.00': [],
        '100.75': [],
        '100.50': ['A'],
        '100.25': ['A'],
        '100.00': ['A'],
        '99.75':  ['A'],
        '99.50':  [],
        '99.25':  []
      }
    },
    2: {
      caption: '<strong>Periods A + B (Initial Balance):</strong> The second period extends the range. Together A and B form the Initial Balance - the early reference for the session.',
      rows: {
        '101.00': [],
        '100.75': ['B'],
        '100.50': ['A', 'B'],
        '100.25': ['A', 'B'],
        '100.00': ['A', 'B'],
        '99.75':  ['A', 'B'],
        '99.50':  ['B'],
        '99.25':  []
      }
    },
    3: {
      caption: '<strong>Periods A–C:</strong> As the session develops, the market auctions higher and lower. Notice how the middle prices start to collect more letters - early signs of acceptance.',
      rows: {
        '101.00': ['C'],
        '100.75': ['B', 'C'],
        '100.50': ['A', 'B', 'C'],
        '100.25': ['A', 'B', 'C'],
        '100.00': ['A', 'B', 'C'],
        '99.75':  ['A', 'B'],
        '99.50':  ['B'],
        '99.25':  []
      }
    },
    4: {
      caption: '<strong>Full session (A–E):</strong> The completed profile shows a clear value area around 100.00–100.50, with thinner extremes. The longest row (the POC) sits near 100.25 where the most time was spent.',
      rows: {
        '101.00': ['C'],
        '100.75': ['B', 'C', 'D'],
        '100.50': ['A', 'B', 'C', 'D'],
        '100.25': ['A', 'B', 'C', 'D', 'E'],
        '100.00': ['A', 'B', 'C', 'D', 'E'],
        '99.75':  ['A', 'B', 'D', 'E'],
        '99.50':  ['B', 'E'],
        '99.25':  ['E']
      }
    }
  };

  function renderBuildStep(step) {
    const data = profileSteps[step];
    if (!data) return;

    demoRows.forEach(function (rowEl) {
      const price = rowEl.getAttribute('data-row');
      const letters = data.rows[price] || [];
      rowEl.innerHTML = '';

      letters.forEach(function (letter, index) {
        const cell = document.createElement('span');
        cell.className = 'demo-cell letter-' + letter;
        cell.textContent = letter;
        // Small stagger for a pleasant build effect
        cell.style.animationDelay = (index * 0.03) + 's';
        rowEl.appendChild(cell);
      });
    });

    if (buildCaption) {
      buildCaption.innerHTML = data.caption;
    }

    buildTabs.forEach(function (btn) {
      const isActive = String(btn.getAttribute('data-step')) === String(step);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });
  }

  if (buildTabs.length && demoRows.length) {
    buildTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const step = btn.getAttribute('data-step');
        renderBuildStep(step);
      });
    });

    // Initial render
    renderBuildStep(1);
  }

  // ----------------------------
  // Day type explorer
  // ----------------------------
  const dayTypeData = {
    'normal': {
      kicker: 'Common / Balanced',
      title: 'Normal Day',
      summary: 'A Normal Day shows a relatively wide Initial Balance that contains most of the session. There is little or no range extension. The market spends the day rotating around a fair price, building a clear D-shaped profile.',
      chars: [
        'Wide Initial Balance (often a large portion of the range).',
        'Little to no range extension beyond the IB.',
        'POC near the middle of the profile.',
        'Clear value area and balanced, two-way rotation.'
      ],
      tells: [
        'Both sides agreed on value; no strong initiative control.',
        'Good environment for mean-reversion trades.',
        'Expect the extremes to act as responsive references.',
        'A break next session may be meaningful if value shifts.'
      ],
      conviction: 20,
      convictionLabel: 'Low',
      balance: 90,
      balanceLabel: 'High'
    },
    'normal-variation': {
      kicker: 'Balanced then directional',
      title: 'Normal Variation Day',
      summary: 'A Normal Variation Day starts like a Normal Day with a balanced early auction, but later one side extends the range beyond the Initial Balance. The extension is usually moderate (often around one IB multiple) and gives the profile a slight directional tilt.',
      chars: [
        'Initial Balance forms early balance.',
        'Range extension occurs in one direction (single extension).',
        'POC often shifts toward the extension side.',
        'Profile can look like a D with a slight lean.'
      ],
      tells: [
        'One side gained some control, but not overwhelmingly.',
        'The extension direction matters for next-session bias.',
        'Watch whether value migrates in the extension direction.',
        'Failed extension back into IB can signal rejection.'
      ],
      conviction: 45,
      convictionLabel: 'Moderate',
      balance: 60,
      balanceLabel: 'Medium'
    },
    'trend': {
      kicker: 'Strong initiative',
      title: 'Trend Day',
      summary: 'A Trend Day is driven by strong directional conviction. The Initial Balance is often narrow, range extension is large (sometimes multiple IBs), and the POC migrates in the direction of the move. The profile looks elongated rather than bell-shaped.',
      chars: [
        'Narrow Initial Balance relative to the full range.',
        'Large range extension (often 2x IB or more).',
        'POC migrates in the direction of the trend.',
        'Few rotations back through the middle; elongated profile.'
      ],
      tells: [
        'One side is clearly in control (initiative buyers or sellers).',
        'Pullbacks are limited; the market keeps accepting higher/lower prices.',
        'Best to trade in the direction of value migration.',
        'The close near the extreme often signals continuation (but confirm next open).'
      ],
      conviction: 92,
      convictionLabel: 'Very high',
      balance: 15,
      balanceLabel: 'Low'
    },
    'double': {
      kicker: 'Two auctions',
      title: 'Double Distribution Day',
      summary: 'A Double Distribution Day forms two distinct areas of value separated by single prints. The market balances in one area, then breaks out with initiative, and forms a new balance at a different price level.',
      chars: [
        'Two well-defined value areas (two "bell" shapes).',
        'A single-print zone connects the two distributions.',
        'Clear transition from balance → initiative → balance.',
        'Each distribution has its own local POC/structure.'
      ],
      tells: [
        'The breakout was strong enough to create new value.',
        'The single-print zone is an important reference (may be revisited).',
        'The dominant distribution is usually the one where the session closes.',
        'Watch the gap between distributions for acceptance/rejection later.'
      ],
      conviction: 70,
      convictionLabel: 'High',
      balance: 45,
      balanceLabel: 'Split'
    },
    'neutral': {
      kicker: 'Two-sided range extension',
      title: 'Neutral Day',
      summary: 'A Neutral Day extends the range beyond the Initial Balance in both directions (above and below). This shows that both buyers and sellers were active enough to push price, but neither could hold control. It often signals a potential turning point or a wide-ranging, contested auction.',
      chars: [
        'Range extension both above and below the Initial Balance.',
        'Often closes near the middle of the range.',
        'Tails may appear on both ends.',
        'Profile can look wide and somewhat balanced despite the extensions.'
      ],
      tells: [
        'Both sides showed initiative, but neither won decisively.',
        'Can indicate exhaustion of a prior trend or a "big discovery" day.',
        'The extremes are important references for the next session.',
        'A break and hold outside a neutral-day extreme can be meaningful.'
      ],
      conviction: 40,
      convictionLabel: 'Mixed',
      balance: 55,
      balanceLabel: 'Medium'
    },
    'non-trend': {
      kicker: 'Compressed / coiled',
      title: 'Non-Trend / Narrow IB Day',
      summary: 'A Non-Trend Day features a narrow Initial Balance and often limited overall range. The market is quiet, with low conviction and small rotations. While the day itself is uneventful, a narrow IB is a useful signal: it can precede a larger breakout on the next session.',
      chars: [
        'Narrow Initial Balance (small opening range).',
        'Limited range extension and small overall range.',
        'Low volatility and overlapping rotations.',
        'Profile is compact, sometimes uneven or thin.'
      ],
      tells: [
        'No side has conviction; the market is waiting.',
        'A narrow IB often sets up a breakout day later (watch the next open).',
        'Mean reversion is common inside the small range.',
        'Avoid overtrading; the best trade may be in the next session.'
      ],
      conviction: 10,
      convictionLabel: 'Very low',
      balance: 75,
      balanceLabel: 'High (quiet)'
    }
  };

  const dayButtons = Array.from(document.querySelectorAll('.daytype-btn[data-day]'));
  const dayKicker = document.getElementById('dayKicker');
  const dayTitle = document.getElementById('dayTitle');
  const daySummary = document.getElementById('daySummary');
  const dayChars = document.getElementById('dayChars');
  const dayTells = document.getElementById('dayTells');
  const meterConviction = document.getElementById('meterConviction');
  const meterBalance = document.getElementById('meterBalance');
  const meterConvictionVal = document.getElementById('meterConvictionVal');
  const meterBalanceVal = document.getElementById('meterBalanceVal');

  function renderDayType(key) {
    const data = dayTypeData[key];
    if (!data) return;

    if (dayKicker) dayKicker.textContent = data.kicker;
    if (dayTitle) dayTitle.textContent = data.title;
    if (daySummary) daySummary.textContent = data.summary;

    if (dayChars) {
      dayChars.innerHTML = '';
      data.chars.forEach(function (item) {
        const li = document.createElement('li');
        li.textContent = item;
        dayChars.appendChild(li);
      });
    }

    if (dayTells) {
      dayTells.innerHTML = '';
      data.tells.forEach(function (item) {
        const li = document.createElement('li');
        li.textContent = item;
        dayTells.appendChild(li);
      });
    }

    if (meterConviction) meterConviction.style.width = data.conviction + '%';
    if (meterBalance) meterBalance.style.width = data.balance + '%';
    if (meterConvictionVal) meterConvictionVal.textContent = data.convictionLabel;
    if (meterBalanceVal) meterBalanceVal.textContent = data.balanceLabel;

    dayButtons.forEach(function (btn) {
      const isActive = btn.getAttribute('data-day') === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  if (dayButtons.length) {
    dayButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderDayType(btn.getAttribute('data-day'));
      });
    });
    // Ensure initial state matches the default active button
    renderDayType('normal');
  }

  // ----------------------------
  // Header shadow on scroll (subtle)
  // ----------------------------
  const topbar = document.querySelector('.topbar');
  function handleScroll() {
    if (!topbar) return;
    if (window.scrollY > 10) {
      topbar.classList.add('scrolled');
    } else {
      topbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ----------------------------
  // Active nav link on scroll
  // ----------------------------
  const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
  const sectionTargets = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      if (!id || id === '#') return null;
      const el = document.querySelector(id);
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  function setActiveLink() {
    if (!sectionTargets.length) return;
    const offset = 120;
    let current = sectionTargets[0];
    sectionTargets.forEach(function (item) {
      const rect = item.el.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        current = item;
      }
    });
    navLinks.forEach(function (link) { link.classList.remove('is-active'); link.removeAttribute('aria-current'); });
    if (current) {
      current.link.classList.add('is-active');
      current.link.setAttribute('aria-current', 'true');
    }
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });
  window.addEventListener('resize', setActiveLink);
  setActiveLink();

  // ----------------------------
  // Back to top
  // ----------------------------
  const backToTop = document.getElementById('backToTop');
  function handleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 700) backToTop.classList.add('is-visible');
    else backToTop.classList.remove('is-visible');
  }
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', handleBackToTop, { passive: true });
    handleBackToTop();
  }

  // ----------------------------
  // Reveal on scroll
  // ----------------------------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
