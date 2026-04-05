/* ═══════════════════════════════════════════════════════
   NOIR Artisan Coffee House — script.js
   All interactivity, animations, and dynamic features
═══════════════════════════════════════════════════════ */

'use strict';

// ─── 1. LOADER ───────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2200);
});

// ─── 2. NAVBAR ───────────────────────────────────────
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// Smooth active link tracking
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active-link');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observerNav.observe(s));

// ─── 3. THEME TOGGLE ─────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
let currentTheme = localStorage.getItem('noir-theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('noir-theme', currentTheme);
});

// ─── 4. SCROLL REVEAL ────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── 5. SCROLL TO TOP ────────────────────────────────
document.getElementById('scroll-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── 6. MENU DATA & RENDERING ────────────────────────
const menuData = {
  espresso: [
    {
      name: 'NOIR Signature Espresso',
      badge: 'Single Origin · Ethiopia',
      desc: 'Rich, syrupy shot with notes of dark chocolate, brown sugar, and a wisp of citrus acidity.',
      price: '₹220',
      bestseller: true,
      color: ['#3d1c02', '#1a0a00']
    },
    {
      name: 'Ristretto',
      badge: 'Short & Concentrated',
      desc: 'Half the water, twice the intensity. A bold, velvety extraction for the devoted espresso purist.',
      price: '₹200',
      color: ['#2c1304', '#0f0600']
    },
    {
      name: 'Doppio',
      badge: 'Double Shot',
      desc: 'Two shots pulled together for a smoother, more balanced and prolonged coffee experience.',
      price: '₹260',
      color: ['#4a2008', '#1f0a00']
    },
    {
      name: 'Americano',
      badge: 'Espresso + Hot Water',
      desc: 'Our signature espresso diluted with filtered hot water—clean, bright, and endlessly drinkable.',
      price: '₹230',
      color: ['#3d1c02', '#1a0a00']
    }
  ],
  cappuccino: [
    {
      name: 'Classic Cappuccino',
      badge: 'Espresso · Milk · Foam',
      desc: 'The holy trinity in perfect balance. Velvety steamed milk crowned with a thick, dry microfoam.',
      price: '₹280',
      bestseller: true,
      color: ['#6b3010', '#3d1c02']
    },
    {
      name: 'Wet Cappuccino',
      badge: 'More Milk, Less Foam',
      desc: 'A softer, creamier take on the classic—more steamed milk for a silkier texture and milder intensity.',
      price: '₹280',
      color: ['#7a3a18', '#4a2008']
    },
    {
      name: 'Cardamom Cap',
      badge: 'Seasonal Special',
      desc: 'Our house blend meets freshly ground green cardamom. Warm, spiced, and surprisingly addictive.',
      price: '₹320',
      color: ['#5c4020', '#2c2010']
    },
    {
      name: 'Hazelnut Cappuccino',
      badge: 'House-Made Syrup',
      desc: 'Rich espresso and velvety foam kissed with our hand-crafted hazelnut syrup. Decadent simplicity.',
      price: '₹340',
      color: ['#6b4010', '#3d2008']
    }
  ],
  latte: [
    {
      name: 'NOIR Flat White',
      badge: 'Micro-Ratio Perfection',
      desc: 'Ristretto pulled through finely tuned micro-foam. Our most ordered drink, for very good reason.',
      price: '₹300',
      bestseller: true,
      color: ['#8b5a30', '#5c3010']
    },
    {
      name: 'Turmeric Latte',
      badge: 'Anti-Inflammatory',
      desc: 'Golden spiced milk with a touch of espresso, black pepper, ginger, and organic honey.',
      price: '₹350',
      color: ['#b8820a', '#7a5008']
    },
    {
      name: 'Rose Latte',
      badge: 'House Rose Syrup',
      desc: 'Delicate rose-scented steamed milk swirled into rich espresso. A floral, blush-pink indulgence.',
      price: '₹360',
      color: ['#8b3040', '#5c1020']
    },
    {
      name: 'Matcha Latte',
      badge: 'Ceremonial Grade',
      desc: 'Ceremonial Japanese matcha whisked to a vibrant froth with oat milk and a touch of vanilla.',
      price: '₹380',
      color: ['#3d6020', '#1a4010']
    }
  ],
  cold: [
    {
      name: 'Cold Brew Reserve',
      badge: '18-Hour Steep',
      desc: 'Our Ethiopian yirgacheffe steeped cold for 18 hours. Smooth, chocolatey, zero bitterness.',
      price: '₹320',
      bestseller: true,
      color: ['#1a2a3a', '#0a1020']
    },
    {
      name: 'Nitro Cold Brew',
      badge: 'Nitrogen Infused',
      desc: 'Cold brew charged with nitrogen for a creamy, cascading pour and a silky, Guinness-like texture.',
      price: '₹380',
      color: ['#1a2040', '#0a1030']
    },
    {
      name: 'Cascara Lemonade',
      badge: 'Coffee Cherry Tea',
      desc: 'The forgotten fruit of the coffee plant brewed sweet and tangy, cut through with fresh lemon.',
      price: '₹290',
      color: ['#4a1020', '#2c0810']
    },
    {
      name: 'Coconut Cold Brew',
      badge: 'Tropical Fusion',
      desc: 'Cold brew blended with fresh coconut water and a pinch of Himalayan pink salt. Utterly refreshing.',
      price: '₹340',
      color: ['#2a4020', '#162010']
    }
  ]
};

const menuGrid = document.getElementById('menu-grid');
const tabs = document.querySelectorAll('.tab');

function renderMenu(category) {
  menuGrid.innerHTML = '';
  const items = menuData[category] || [];
  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
      ${item.bestseller ? '<div class="menu-bestseller">BESTSELLER</div>' : ''}
      <div class="menu-card-visual" style="background: linear-gradient(160deg, ${item.color[0]}, ${item.color[1]});">
        <div class="card-coffee-anim" style="background: radial-gradient(ellipse at 35% 35%, ${item.color[0]}, ${item.color[1]});"></div>
      </div>
      <div class="menu-card-body">
        <span class="menu-card-badge">${item.badge}</span>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${item.price}</span>
          <button class="menu-add" aria-label="Add to order">+</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  // Re-observe newly added cards
  menuGrid.querySelectorAll('.menu-card').forEach(card => {
    revealObserver.observe(card);
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 50);
  });
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.cat);
  });
});

// Initial render
renderMenu('espresso');

// ─── 7. GALLERY LIGHTBOX ─────────────────────────────
const lightbox = document.getElementById('lightbox');
const lbVisual = document.getElementById('lb-visual');
const lbCaption = document.getElementById('lb-caption');
const lbClose = document.getElementById('lb-close');

const visualClasses = ['v1','v2','v3','v4','v5','v6'];

document.querySelectorAll('.g-item').forEach((item, i) => {
  item.addEventListener('click', () => {
    const caption = item.dataset.caption || '';
    lbVisual.className = 'lb-visual ' + (visualClasses[i] || 'v1');
    lbCaption.textContent = caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ─── 8. TESTIMONIAL SLIDER ───────────────────────────
const track = document.getElementById('testimonial-track');
const cards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('slider-dots');
let current = 0;
let autoSlide;

// Create dots
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goTo(index) {
  current = (index + cards.length) % cards.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

document.getElementById('prev-btn').addEventListener('click', () => {
  goTo(current - 1);
  resetAuto();
});

document.getElementById('next-btn').addEventListener('click', () => {
  goTo(current + 1);
  resetAuto();
});

function startAuto() {
  autoSlide = setInterval(() => goTo(current + 1), 5000);
}

function resetAuto() {
  clearInterval(autoSlide);
  startAuto();
}

startAuto();

// ─── 9. CONTACT FORM ─────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('.form-submit');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('form-success').classList.add('visible');
    this.reset();
    btn.textContent = 'Send Message ↗';
    btn.disabled = false;
    setTimeout(() => {
      document.getElementById('form-success').classList.remove('visible');
    }, 5000);
  }, 1500);
});

// ─── 10. THREE.JS PARTICLE FIELD ─────────────────────
(function initThreeJS() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.z = 80;

  // Particle geometry — coffee beans as ellipsoids
  const particleCount = 120;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const palette = [
    [0.753, 0.486, 0.227], // caramel
    [0.361, 0.110, 0.008], // dark brown
    [0.173, 0.063, 0.008], // espresso
    [0.800, 0.580, 0.310], // gold
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 200;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 80;

    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3]     = c[0];
    colors[i * 3 + 1] = c[1];
    colors[i * 3 + 2] = c[2];
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 1.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: true
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.3;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
  });

  // Resize
  window.addEventListener('resize', () => {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });

  // Animation loop
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.004;
    points.rotation.y = t * 0.05 + mouseX;
    points.rotation.x = mouseY * 0.5;
    points.rotation.z = Math.sin(t * 0.2) * 0.05;

    // Drift positions gently
    const pos = geo.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3 + 1] += Math.sin(t + i) * 0.02;
    }
    geo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
})();

// ─── 11. SMOOTH SECTION SCROLL ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.offsetTop - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ─── 12. PARALLAX HERO TITLE ─────────────────────────
const heroTitle = document.querySelector('.hero-title');
const heroSub = document.querySelector('.hero-sub');

window.addEventListener('scroll', () => {
  if (!heroTitle) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    heroTitle.style.transform = `translateY(${scrolled * 0.25}px)`;
    if (heroSub) heroSub.style.transform = `translateY(${scrolled * 0.15}px)`;
  }
}, { passive: true });

// ─── 13. MENU CARD ADD BUTTON FEEDBACK ───────────────
document.addEventListener('click', e => {
  if (e.target.classList.contains('menu-add')) {
    const btn = e.target;
    btn.textContent = '✓';
    btn.style.background = 'var(--caramel)';
    btn.style.color = 'var(--espresso)';
    setTimeout(() => {
      btn.textContent = '+';
      btn.style.background = '';
      btn.style.color = '';
    }, 1200);
  }
});

// ─── 14. CURSOR GLOW ON HERO ─────────────────────────
const hero = document.getElementById('home');
if (hero) {
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--mx', x + '%');
    hero.style.setProperty('--my', y + '%');
  });
}

// ─── 15. STAGGERED PILLAR REVEAL ─────────────────────
const pillars = document.querySelectorAll('.pillar');
const pillarObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    pillars.forEach((p, i) => {
      setTimeout(() => {
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
      }, i * 120);
    });
    pillarObserver.disconnect();
  }
}, { threshold: 0.3 });

pillars.forEach(p => {
  p.style.opacity = '0';
  p.style.transform = 'translateY(20px)';
  p.style.transition = 'opacity 0.5s, transform 0.5s';
});

if (pillars.length) pillarObserver.observe(pillars[0].parentElement);

// ─── 16. SERVICE CARD STAGGER ────────────────────────
const serviceCards = document.querySelectorAll('.service-card');
const scObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    serviceCards.forEach((c, i) => {
      setTimeout(() => {
        c.style.opacity = '1';
        c.style.transform = 'translateY(0)';
      }, i * 100);
    });
    scObserver.disconnect();
  }
}, { threshold: 0.1 });

serviceCards.forEach(c => {
  c.style.opacity = '0';
  c.style.transform = 'translateY(24px)';
  c.style.transition = 'opacity 0.5s, transform 0.5s';
});

if (serviceCards.length) scObserver.observe(serviceCards[0].parentElement);

// ─── 17. GALLERY ITEM STAGGER ────────────────────────
const gItems = document.querySelectorAll('.g-item');
const gObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    gItems.forEach((g, i) => {
      setTimeout(() => {
        g.style.opacity = '1';
        g.style.transform = 'scale(1)';
      }, i * 80);
    });
    gObserver.disconnect();
  }
}, { threshold: 0.1 });

gItems.forEach(g => {
  g.style.opacity = '0';
  g.style.transform = 'scale(0.97)';
  g.style.transition = 'opacity 0.5s, transform 0.5s';
});

if (gItems.length) gObserver.observe(gItems[0].parentElement);

// ─── 18. TOUCH SWIPE FOR TESTIMONIALS ────────────────
let touchStartX = 0;
const sliderEl = document.getElementById('testimonial-slider');

if (sliderEl) {
  sliderEl.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderEl.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      goTo(diff > 0 ? current + 1 : current - 1);
      resetAuto();
    }
  }, { passive: true });
}

console.log('%cNOIR Coffee ☕', 'font-size:20px;font-family:serif;color:#c07c3a;');
console.log('%cCrafted with passion. Served with care.', 'color:#7a5c40;');
