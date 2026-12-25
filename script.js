/* ==========================================================================
   MUHAMMAD AMAN - PORTFOLIO JAVASCRIPT
   Simple, beginner-friendly plain JavaScript (no libraries needed).
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. AUTOMATIC YEAR IN FOOTER
   -------------------------------------------------------------------------- */
var yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* --------------------------------------------------------------------------
   2. MOBILE MENU OPEN / CLOSE
   -------------------------------------------------------------------------- */
var menuToggle = document.getElementById('menuToggle');
var navLinks = document.getElementById('navLinks');
var navBackdrop = document.getElementById('navBackdrop');
var allNavLinks = document.querySelectorAll('.nav-link');

function openMenu() {
  menuToggle.classList.add('is-open');
  navLinks.classList.add('is-open');
  navBackdrop.classList.add('is-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menuToggle.classList.remove('is-open');
  navLinks.classList.remove('is-open');
  navBackdrop.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// Click hamburger button to open or close menu
menuToggle.addEventListener('click', function () {
  if (navLinks.classList.contains('is-open')) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Click dark background to close menu
navBackdrop.addEventListener('click', closeMenu);

// Click any menu link to close menu
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

// Press Escape key to close menu
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

// Close mobile menu if screen gets wide again
window.addEventListener('resize', function () {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});

/* --------------------------------------------------------------------------
   3. SCROLL EFFECTS (Navbar Blur, Active Link, Back-to-Top, Reveal Fade)
   -------------------------------------------------------------------------- */
var siteHeader = document.getElementById('siteHeader');
var backToTop = document.getElementById('backToTop');
var sections = document.querySelectorAll('main section[id]');
var revealElements = document.querySelectorAll('.reveal');

function onPageScroll() {
  var scrollPosition = window.scrollY;

  // Add dark glass background to header after scrolling down
  if (scrollPosition > 36) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }

  // Show Back-to-Top button after scrolling 420px
  if (scrollPosition > 420) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }

  // Highlight the nav link for the section currently on screen
  var currentId = 'home';
  sections.forEach(function (section) {
    if (scrollPosition >= section.offsetTop - 130) {
      currentId = section.id;
    }
  });

  allNavLinks.forEach(function (link) {
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Fade in elements as they enter the screen
  revealElements.forEach(function (box) {
    var boxTop = box.getBoundingClientRect().top;
    if (boxTop < window.innerHeight - 60) {
      box.classList.add('is-visible');
    }
  });
}

window.addEventListener('scroll', onPageScroll);
onPageScroll(); // Run once when page first loads

// Scroll smoothly back to the top when button is clicked
backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* --------------------------------------------------------------------------
   4. HERO TYPING EFFECT
   -------------------------------------------------------------------------- */
var typedRole = document.getElementById('typedRole');
var roles = [
  'Computer Science Student',
  'MERN Stack Learner',
  'Front-End Web Developer',
  'Node.js & MongoDB Developer',
  'C++ & Python Learner'
];

var roleIndex = 0;
var charIndex = roles[0].length;
var isDeleting = true;

function typeRole() {
  var currentText = roles[roleIndex];

  if (isDeleting) {
    charIndex = charIndex - 1;
  } else {
    charIndex = charIndex + 1;
  }

  typedRole.textContent = currentText.slice(0, charIndex);

  var delay = isDeleting ? 45 : 85;

  // Pause when the full word is typed
  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    delay = 1750;
  }

  // Move to the next word when deleted
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 320;
  }

  setTimeout(typeRole, delay);
}

// Start typing effect after a short pause
if (typedRole) {
  setTimeout(typeRole, 1800);
}

/* --------------------------------------------------------------------------
   5. SKILLS FILTER BUTTONS
   -------------------------------------------------------------------------- */
var filterButtons = document.querySelectorAll('[data-skill-filter]');
var skillCards = document.querySelectorAll('.skill-card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var category = button.getAttribute('data-skill-filter');

    // Highlight the clicked button
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');

    // Show matching skill cards and hide the rest
    skillCards.forEach(function (card) {
      var cardCategory = card.getAttribute('data-category');
      if (category === 'all' || cardCategory === category) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

/* --------------------------------------------------------------------------
   6. COPY EMAIL & PHONE BUTTONS + TOAST MESSAGE
   -------------------------------------------------------------------------- */
var toast = document.getElementById('toast');
var toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.hidden = true;
  }, 2500);
}

var copyButtons = document.querySelectorAll('.copy-btn');

copyButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var textToCopy = button.getAttribute('data-copy');
    var label = button.getAttribute('data-label');

    navigator.clipboard.writeText(textToCopy).then(
      function () {
        button.textContent = 'Copied!';
        showToast(label + ' copied to clipboard.');

        setTimeout(function () {
          button.textContent = 'Copy';
        }, 1600);
      },
      function () {
        showToast('Copy failed. Please copy manually: ' + textToCopy);
      }
    );
  });
});
