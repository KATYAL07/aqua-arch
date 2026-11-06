/**
 * AquaArch | Precision Marine Biopolymer Kinetics
 * Modern Web Interactive Application Engine
 */

// State Management
const state = {
  cart: JSON.parse(localStorage.getItem('aquaarch_cart') || '[]'),
  activeTier: 'pro',
  archHeight: 'neutral',
  accentColor: 'cyan',
  activityProfile: 'athletics',
  scanComplete: false,
  scanData: null,
  products: {
    lite: {
      id: 'aquaarch-lite',
      name: 'AquaArch Lite',
      subtitle: 'EcoStrides Daily Active',
      price: 89,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClyB85nTmrSa_dML-VuYgI4o-lKF1SzAN4HN2zkdzt_o-7ZjrjRI08pDUQl19yjPUI2Ku6FPHHPYcJSX4xJGWldmMup6Vry-Nne6PTkX4HEzyAzeInq-EaJ3HHrlM0U6ZT9pWvT-TyEC3NMTUALqMoy6gYFNgfloetshDgZdfO9B0W-06RgH62bADeWhRotzNyAMooVigzwHGkRMyVMxYg7J2IDzLeHHATrv0ZNDLgu9rbxqHpCmCAhA',
      rebound: '62% Elastic Return',
      material: '100% Chlorella PHA Foam',
      durability: '1.2M Gait Cycles'
    },
    pro: {
      id: 'aquaarch-pro',
      name: 'AquaArch Pro',
      subtitle: 'EcoSupport Dynamic Kinetics',
      price: 139,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr3Tn0kE7vNSc7HRNxJ5cfQ6Yp-Iwiwk2Y7HOhNFPQMFtAiEaUVJVsyKFfJMiZxT8hpxRx5iloiX1i9n4DHtIhXGgj4yPP6kPOrxt2V2LUBFNTvkzWRTQtZ0TNeJeCH4BHrHzi75s6e9EM78cBtigv7P0LQUFcMULUOs9hV1GxZ6QcA1tJnXiY_F89R0PQSlmdtDlj0gaF8qk1ccGChnsDKDxnOOSS8MYL5Dan3UhqnBfKlk43nrW-Iw',
      rebound: '78% High-Energy Return',
      material: 'Dual-Density Spirulina Hydrogel + PHA Core',
      durability: '1.8M Gait Cycles'
    },
    ultra: {
      id: 'aquaarch-ultra',
      name: 'AquaArch Ultra',
      subtitle: 'EcoDomes 3D Parametric Bespoke',
      price: 199,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGwFJNDh-Zir1S1cXODl11X-wst3-KydMUxds3VYahbciX7tcTaTxKZEImHVLzbOVEiwlLm4SmfgADFiHi-9Siv7TB8TjaaOK4a9_mGVPcy6YG8-3hvCyp2uw2bj-seEzOqK2eAy9c_clUXdfx0N5JXVRloLoTjWb8PjDXR8gmaYyQ4tpYA6hlFFk16qDQwPXj4PS3LY2FVjIig9DdolQI1IZEKPiWsRhBo73_ySDh21SVoQW12A-eUA',
      rebound: '85% Dynamic Biomechanical Spring',
      material: 'Parametric Cellular Marine Lattice',
      durability: '2.4M Gait Cycles'
    }
  }
};

// Web Audio API Sound Synthesizer (Zero external dependencies)
let audioCtx = null;
function playUiChime(type = 'click') {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'scan') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(780, now + 0.4);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'success') {
      // Harmonic chord
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + i * 0.06);
        g.gain.setValueAtTime(0.03, now + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);
        o.start(now + i * 0.06);
        o.stop(now + i * 0.06 + 0.35);
      });
    }
  } catch (e) {
    // Audio context silently handled if blocked by autoplay policy
  }
}

// Particle Canvas for Bioluminescent Plankton
function initPlanktonCanvas() {
  const canvas = document.getElementById('plankton-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2 + 0.8,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.3 - 0.15,
    alpha: Math.random() * 0.6 + 0.2,
    pulseSpeed: Math.random() * 0.02 + 0.01,
    color: Math.random() > 0.4 ? 'rgba(0, 242, 254,' : 'rgba(0, 255, 163,'
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.01;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color} ${Math.max(0.1, Math.min(0.8, p.alpha))})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color === 'rgba(0, 242, 254,' ? '#00f2fe' : '#00ffa3';
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }
  animate();
}

// View Transitions & Tab Switching
function navigateToSection(targetId) {
  playUiChime('click');

  const updateDOM = () => {
    // Hide all view sections
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.add('hidden');
    });

    // Show target
    const target = document.getElementById(targetId);
    if (target) {
      target.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active state in navbars
    document.querySelectorAll('[data-nav-target]').forEach((link) => {
      const isTarget = link.getAttribute('data-nav-target') === targetId;
      link.classList.toggle('text-primary', isTarget);
      link.classList.toggle('border-b-2', isTarget);
      link.classList.toggle('border-primary-container', isTarget);
      link.classList.toggle('font-semibold', isTarget);
      link.classList.toggle('text-on-surface-variant', !isTarget);
    });
  };

  if (document.startViewTransition) {
    document.startViewTransition(() => updateDOM());
  } else {
    updateDOM();
  }
}

// 3D Scanner Simulation & Capture Flow
function initScanner() {
  const captureBtn = document.getElementById('capture-scan-btn');
  const progressBar = document.getElementById('scan-progress-bar');
  const progressText = document.getElementById('scan-progress-text');
  const statusBadge = document.getElementById('scan-status-badge');
  const resultsCard = document.getElementById('scan-results-card');
  const liveVideo = document.getElementById('scanner-live-video');

  // Attempt webcam integration if available
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && liveVideo) {
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then((stream) => {
        liveVideo.srcObject = stream;
        liveVideo.classList.remove('hidden');
      })
      .catch(() => {
        // Fallback to high tech HUD simulation
        if (liveVideo) liveVideo.classList.add('hidden');
      });
  }

  if (!captureBtn) return;

  captureBtn.addEventListener('click', () => {
    playUiChime('scan');
    captureBtn.disabled = true;
    captureBtn.classList.add('opacity-60', 'cursor-not-allowed');

    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      if (progressBar) progressBar.style.width = `${progress}%`;

      if (progress < 30) {
        if (progressText) progressText.textContent = `[1/4] Calibrating Benthic LIDAR Point Mesh... (${progress}%)`;
        if (statusBadge) statusBadge.textContent = 'OPTICAL CALIBRATION';
      } else if (progress < 65) {
        if (progressText) progressText.textContent = `[2/4] Measuring Medial Arch Geometry & Pressure... (${progress}%)`;
        if (statusBadge) statusBadge.textContent = 'TOPOGRAPHY SURFACE MAPPING';
        if (progress % 15 === 0) playUiChime('scan');
      } else if (progress < 90) {
        if (progressText) progressText.textContent = `[3/4] Synthesizing Parametric Algae Lattice Densities... (${progress}%)`;
        if (statusBadge) statusBadge.textContent = 'BIO-SYNTHESIS READY';
      } else if (progress >= 100) {
        clearInterval(interval);
        progress = 100;
        if (progressBar) progressBar.style.width = '100%';
        if (progressText) progressText.textContent = 'Scan Analysis Complete · 99.8% Precision Lock';
        if (statusBadge) {
          statusBadge.textContent = 'BIOMETRICS CALIBRATED';
          statusBadge.classList.replace('text-secondary-fixed', 'text-primary-container');
        }

        playUiChime('success');
        captureBtn.disabled = false;
        captureBtn.classList.remove('opacity-60', 'cursor-not-allowed');

        // Show Results
        state.scanComplete = true;
        state.scanData = {
          archType: 'Dynamic Moderate Arch (Index 0.23)',
          footLength: '274.6 mm (US M 10.5 / W 12)',
          pronation: '+1.8° Neutral Alignment',
          recommendedTier: 'pro',
          recommendedArch: 'neutral'
        };

        if (resultsCard) {
          resultsCard.classList.remove('hidden');
          resultsCard.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 120);
  });
}

// Insole Configurator
function initConfigurator() {
  const tierBtns = document.querySelectorAll('[data-tier-btn]');
  const archBtns = document.querySelectorAll('[data-arch-btn]');
  const colorBtns = document.querySelectorAll('[data-color-btn]');

  const previewImg = document.getElementById('configurator-preview-img');
  const priceDisplay = document.getElementById('configurator-price');
  const titleDisplay = document.getElementById('configurator-title');
  const subtitleDisplay = document.getElementById('configurator-subtitle');
  const reboundDisplay = document.getElementById('configurator-rebound');
  const materialDisplay = document.getElementById('configurator-material');
  const durabilityDisplay = document.getElementById('configurator-durability');

  function updatePreview() {
    const product = state.products[state.activeTier];
    if (!product) return;

    if (priceDisplay) priceDisplay.textContent = `$${product.price}`;
    if (titleDisplay) titleDisplay.textContent = product.name;
    if (subtitleDisplay) subtitleDisplay.textContent = product.subtitle;
    if (reboundDisplay) reboundDisplay.textContent = product.rebound;
    if (materialDisplay) materialDisplay.textContent = product.material;
    if (durabilityDisplay) durabilityDisplay.textContent = product.durability;

    if (previewImg) {
      previewImg.src = product.image;
      previewImg.classList.add('scale-105');
      setTimeout(() => previewImg.classList.remove('scale-105'), 200);
    }
  }

  tierBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiChime('click');
      tierBtns.forEach((b) => b.classList.remove('border-primary-container', 'bg-primary-container/10', 'text-primary'));
      btn.classList.add('border-primary-container', 'bg-primary-container/10', 'text-primary');
      state.activeTier = btn.getAttribute('data-tier-btn');
      updatePreview();
    });
  });

  archBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiChime('click');
      archBtns.forEach((b) => b.classList.remove('border-secondary-container', 'bg-secondary-container/10', 'text-secondary-fixed'));
      btn.classList.add('border-secondary-container', 'bg-secondary-container/10', 'text-secondary-fixed');
      state.archHeight = btn.getAttribute('data-arch-btn');
    });
  });

  colorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiChime('click');
      colorBtns.forEach((b) => b.classList.remove('ring-2', 'ring-primary-container', 'scale-110'));
      btn.classList.add('ring-2', 'ring-primary-container', 'scale-110');
      state.accentColor = btn.getAttribute('data-color-btn');
    });
  });

  const addToCartBtn = document.getElementById('configurator-add-to-cart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const product = state.products[state.activeTier];
      addToCart({
        id: `${product.id}-${state.archHeight}-${state.accentColor}`,
        name: `${product.name} (${state.archHeight.toUpperCase()})`,
        subtitle: `${state.accentColor.toUpperCase()} Accent · Custom Marine Biopolymer`,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    });
  }
}

// Cart Management with Native <dialog>
function initCart() {
  const cartModal = document.getElementById('cart-modal');
  const cartTriggers = document.querySelectorAll('[data-open-cart]');
  const closeCartBtn = document.getElementById('close-cart-btn');

  cartTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      playUiChime('click');
      renderCartItems();
      if (cartModal) cartModal.showModal();
    });
  });

  if (closeCartBtn && cartModal) {
    closeCartBtn.addEventListener('click', () => {
      playUiChime('click');
      cartModal.close();
    });
  }

  // Light dismiss on backdrop click
  if (cartModal) {
    cartModal.addEventListener('click', (e) => {
      if (e.target === cartModal) {
        cartModal.close();
      }
    });
  }

  updateCartBadges();
}

function addToCart(item) {
  playUiChime('success');
  const existingIndex = state.cart.findIndex((i) => i.id === item.id);
  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += 1;
  } else {
    state.cart.push(item);
  }
  localStorage.setItem('aquaarch_cart', JSON.stringify(state.cart));
  updateCartBadges();
  showToast(`Added ${item.name} to your Biopolymer Vault!`);

  const cartModal = document.getElementById('cart-modal');
  if (cartModal) {
    renderCartItems();
    cartModal.showModal();
  }
}

function updateCartBadges() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count-badge').forEach((badge) => {
    badge.textContent = totalCount;
    badge.classList.toggle('hidden', totalCount === 0);
  });
}

function renderCartItems() {
  const listContainer = document.getElementById('cart-items-list');
  const emptyState = document.getElementById('cart-empty-state');
  const subtotalDisplay = document.getElementById('cart-subtotal');
  const shippingDisplay = document.getElementById('cart-shipping');
  const totalDisplay = document.getElementById('cart-total');

  if (!listContainer) return;

  listContainer.innerHTML = '';

  if (state.cart.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    if (subtotalDisplay) subtotalDisplay.textContent = '$0.00';
    if (shippingDisplay) shippingDisplay.textContent = 'FREE';
    if (totalDisplay) totalDisplay.textContent = '$0.00';
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  let subtotal = 0;

  state.cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;
    const itemEl = document.createElement('div');
    itemEl.className =
      'flex items-center gap-4 p-3 bg-surface-container/60 rounded-xl border border-outline-variant/30 backdrop-blur-md';
    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain rounded-lg bg-surface-container-high/40 p-1 border border-primary-container/20">
      <div class="flex-1 min-w-0">
        <h4 class="text-primary font-semibold text-body-md truncate">${item.name}</h4>
        <p class="text-on-surface-variant text-label-sm truncate">${item.subtitle}</p>
        <span class="text-secondary-fixed font-mono text-body-sm font-semibold">$${item.price}</span>
      </div>
      <div class="flex items-center gap-2 bg-surface-container-high/70 px-2 py-1 rounded-lg border border-outline-variant/40">
        <button class="text-on-surface-variant hover:text-primary p-0.5" onclick="changeQuantity(${index}, -1)">-</button>
        <span class="font-mono text-body-sm px-1.5">${item.quantity}</span>
        <button class="text-on-surface-variant hover:text-primary p-0.5" onclick="changeQuantity(${index}, 1)">+</button>
      </div>
      <button class="text-on-surface-variant hover:text-error p-1 transition-colors" onclick="removeCartItem(${index})" title="Remove">
        <span class="material-symbols-outlined text-[18px]">delete</span>
      </button>
    `;
    listContainer.appendChild(itemEl);
  });

  if (subtotalDisplay) subtotalDisplay.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingDisplay) shippingDisplay.textContent = subtotal > 100 ? 'FREE' : '$12.00';
  const shipping = subtotal > 100 ? 0 : 12;
  if (totalDisplay) totalDisplay.textContent = `$${(subtotal + shipping).toFixed(2)}`;
}

window.changeQuantity = function (index, delta) {
  playUiChime('click');
  if (state.cart[index]) {
    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
    }
    localStorage.setItem('aquaarch_cart', JSON.stringify(state.cart));
    updateCartBadges();
    renderCartItems();
  }
};

window.removeCartItem = function (index) {
  playUiChime('click');
  state.cart.splice(index, 1);
  localStorage.setItem('aquaarch_cart', JSON.stringify(state.cart));
  updateCartBadges();
  renderCartItems();
};

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className =
    'flex items-center gap-3 bg-surface-container-high/90 border border-primary-container/40 text-primary px-4 py-3 rounded-xl shadow-[0_0_24px_rgba(0,242,254,0.3)] backdrop-blur-xl animate-fade-in transition-all duration-300';
  toast.innerHTML = `
    <span class="material-symbols-outlined text-secondary-container text-[20px]">check_circle</span>
    <span class="text-body-sm font-medium">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Environmental Impact Calculator
function initImpactCalculator() {
  const rangeInput = document.getElementById('steps-range');
  const filteredWaterDisplay = document.getElementById('impact-filtered-water');
  const plasticDivertedDisplay = document.getElementById('impact-plastic-diverted');
  const co2OffsetDisplay = document.getElementById('impact-co2-offset');

  if (!rangeInput) return;

  rangeInput.addEventListener('input', (e) => {
    const steps = parseInt(e.target.value, 10);
    const stepsLabel = document.getElementById('steps-value-label');
    if (stepsLabel) stepsLabel.textContent = `${(steps / 1000).toFixed(0)}k steps/day`;

    // 10,000 steps = ~5 miles = 54 Liters algae cultivated / 14g microplastic diverted
    const water = Math.round((steps / 10000) * 192); // Liters per year
    const plastic = Math.round((steps / 10000) * 580); // Grams plastic per year
    const co2 = ((steps / 10000) * 4.2).toFixed(1); // kg CO2 sequestered

    if (filteredWaterDisplay) filteredWaterDisplay.textContent = `${water} L`;
    if (plasticDivertedDisplay) plasticDivertedDisplay.textContent = `${plastic} g`;
    if (co2OffsetDisplay) co2OffsetDisplay.textContent = `${co2} kg`;
  });
}

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
  initPlanktonCanvas();
  initScanner();
  initConfigurator();
  initCart();
  initImpactCalculator();

  // Handle Navigation Links
  document.querySelectorAll('[data-nav-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-nav-target');
      navigateToSection(target);
      window.location.hash = target;
    });
  });

  // Handle URL hash on load
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(hash)) {
    navigateToSection(hash);
  } else {
    navigateToSection('home-view');
  }

  // Checkout Button
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Your biopolymer vault is empty. Configure an insole first!');
        return;
      }
      playUiChime('success');
      showToast('Order confirmed! Generating bio-synthetic tracking token...');
      setTimeout(() => {
        state.cart = [];
        localStorage.removeItem('aquaarch_cart');
        updateCartBadges();
        renderCartItems();
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) cartModal.close();
      }, 1500);
    });
  }
});
