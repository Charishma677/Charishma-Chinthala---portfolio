/* ============================================================
   CHARISHMA CHINTHALA — PORTFOLIO SCRIPTS
   ============================================================
   What this file does:
   1. Mobile hamburger menu toggle
   2. Smooth-close nav on link click (mobile)
   3. Project/case study tab switching
   4. Scroll-reveal animation for section elements
   5. Active nav link highlight on scroll
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. MOBILE NAV TOGGLE
     ---------------------------------------------------------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    /* Close menu when a link inside it is clicked */
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    /* Close menu if user clicks outside the nav */
    document.addEventListener('click', function (e) {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----------------------------------------------------------
     2. PROJECT / CASE STUDY TAB SWITCHING
     How to add a new case study:
       - Add a new <button class="project-tab" data-target="case-N"> in HTML
       - Add a matching <article id="case-N" class="project-card" hidden> in HTML
     ---------------------------------------------------------- */
  var tabs   = document.querySelectorAll('.project-tab');
  var panels = document.querySelectorAll('.project-card');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetId = tab.getAttribute('data-target');

      /* Deactivate all tabs */
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });

      /* Hide all panels */
      panels.forEach(function (panel) {
        panel.hidden = true;
        panel.classList.remove('active');
      });

      /* Activate clicked tab */
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      /* Show matching panel */
      var target = document.getElementById(targetId);
      if (target) {
        target.hidden = false;
        target.classList.add('active');
      }
    });
  });

  /* ----------------------------------------------------------
     3. SCROLL REVEAL
     Adds .is-visible to elements with .reveal class when they
     enter the viewport. Edit the threshold (0.12) to control
     how far into view the element must be before it animates.
     ---------------------------------------------------------- */
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); /* animate once only */
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: just show everything if IntersectionObserver unsupported */
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ----------------------------------------------------------
     4. ACTIVE NAV LINK ON SCROLL
     Highlights the nav link matching the section currently
     in view. Requires sections to have matching IDs.
     ---------------------------------------------------------- */
  var sections    = document.querySelectorAll('main section[id]');
  var navAnchors  = document.querySelectorAll('.nav-links a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navAnchors.forEach(function (a) {
            a.classList.toggle(
              'nav-active',
              a.getAttribute('href') === '#' + id
            );
          });
        }
      });
    }, {
      rootMargin: '-40% 0px -55% 0px' /* fires when section is roughly centred */
    });

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

})();
