/* =========================================================
   THE AMAZING JAWLINE SNOW REMOVAL - INTERACTIVE SCRIPT
   ========================================================= */

(function () {
  'use strict';

  // ---- 1. Anime Portrait Sound-Effect Popper ----
  const sfxWords = [
    'SHHHHH!',
    'CHISEL!',
    'GLINT!',
    'SHRRRK!',
    'MEW-SLASH!',
    'CRUNCH!',
    'RAZOR-EDGE!'
  ];
  let sfxIndex = 0;

  function spawnSfxPop(x, y, text) {
    const el = document.createElement('div');
    el.className = 'sfx-pop';
    el.textContent = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    window.setTimeout(function () {
      el.remove();
    }, 760);
  }

  const portraitBtn = document.getElementById('portrait-sfx-btn');
  if (portraitBtn) {
    portraitBtn.addEventListener('click', function (e) {
      const word = sfxWords[sfxIndex % sfxWords.length];
      sfxIndex += 1;
      spawnSfxPop(e.clientX, e.clientY, word);
    });
  }

  // ---- 2. Interactive Jaw-Pass Calculator ----
  const depthInput = document.getElementById('snow-depth');
  const depthReadout = document.getElementById('depth-readout');
  const surfaceButtons = document.querySelectorAll('[data-surface]');
  const densityButtons = document.querySelectorAll('[data-density]');

  const outSfx = document.getElementById('calc-sfx');
  const outPasses = document.getElementById('calc-passes');
  const outTime = document.getElementById('calc-time');
  const outFrost = document.getElementById('calc-frost');
  const outPrice = document.getElementById('calc-price');
  const outVerdict = document.getElementById('calc-verdict');

  const state = {
    depth: 14,
    surface: 'driveway',
    density: 'wet'
  };

  const surfaceMult = {
    walkway: { passes: 1, price: 25, label: 'front walkway' },
    driveway: { passes: 2.2, price: 45, label: '2-car driveway' },
    culdesac: { passes: 4.5, price: 85, label: 'entire cul-de-sac' },
    roof: { passes: 3.1, price: 70, label: 'roofline icicle shelf' }
  };

  const densityMult = {
    powder: { factor: 0.8, frost: 'Light Dusting', extra: 0 },
    wet: { factor: 1.25, frost: 'Heroic Icicles', extra: 10 },
    glacier: { factor: 1.8, frost: 'Sub-Zero Stache Armor', extra: 25 }
  };

  function updateCalculator() {
    if (!depthInput) return;
    const s = surfaceMult[state.surface];
    const d = densityMult[state.density];

    depthReadout.textContent = state.depth + ' INCHES';

    const rawPasses = Math.max(1, Math.round((state.depth / 6) * s.passes * d.factor));
    const seconds = Math.max(4, Math.round(rawPasses * 3.4));
    const price = Math.round(s.price + d.extra + Math.max(0, state.depth - 8) * 1.15);

    let sfx = 'SWOOSH!';
    let verdict = 'One casual left-profile stroll clears your ' + s.label + ' to bare concrete. Zero sweat.';

    if (state.depth >= 30 || state.density === 'glacier') {
      sfx = 'KRA-KOOM!';
      verdict = 'Heavy winter boss battle detected! Deploying maximum 91.4-degree chin bevel and dramatic anime wind.';
    } else if (state.depth >= 16 || state.density === 'wet') {
      sfx = 'SHRRRK!';
      verdict = 'Classic two-pass jawline carve. Neighbors will drop their plastic shovels and applaud.';
    } else if (state.depth <= 6) {
      sfx = 'SHHHHH!';
      verdict = 'Warm-up territory. Cleared with a single confident head turn and a complimentary wink.';
    }

    outSfx.textContent = sfx;
    outPasses.textContent = rawPasses + (rawPasses === 1 ? ' JAW PASS' : ' JAW PASSES');
    outTime.textContent = seconds + ' SECONDS';
    outFrost.textContent = d.frost;
    outPrice.textContent = '$' + price;
    outVerdict.textContent = verdict;
  }

  if (depthInput) {
    depthInput.addEventListener('input', function () {
      state.depth = Number(depthInput.value);
      updateCalculator();
    });
  }

  surfaceButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      surfaceButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.surface = btn.getAttribute('data-surface');
      updateCalculator();
    });
  });

  densityButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      densityButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.density = btn.getAttribute('data-density');
      updateCalculator();
    });
  });

  updateCalculator();

  // ---- 3. Clip-Out Dispatch Coupon ----
  const couponForm = document.getElementById('dispatch-form');
  const stampBox = document.getElementById('dispatch-stamp');
  const stampDetails = document.getElementById('stamp-details');

  if (couponForm) {
    couponForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('cust-name').value || 'NEIGHBOR').trim();
      const addr = (document.getElementById('cust-address').value || 'SNOWY LANE').trim();
      const tier = document.getElementById('cust-tier').value;
      const notes = (document.getElementById('cust-notes').value || 'Standard blizzard burial.').trim();

      stampDetails.textContent =
        'DISPATCH TICKET #JAW-' + Math.floor(1000 + Math.random() * 9000) +
        ' CONFIRMED FOR ' + name.toUpperCase() + ' AT ' + addr.toUpperCase() +
        '. PACKAGE: ' + tier.toUpperCase() + '. FIELD NOTE: ' + notes +
        ' PUT YOUR PLASTIC SHOVEL AWAY. THE CHIN IS EN ROUTE.';

      stampBox.classList.add('visible');

      const rect = couponForm.getBoundingClientRect();
      spawnSfxPop(rect.left + rect.width / 2, Math.max(90, rect.top + 40), 'DISPATCHED!');
    });
  }
})();
