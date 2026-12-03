/* =========================================================
   THE AMAZING JAWLINE SNOW REMOVAL - COMPACT INTERACTIVE SCRIPT
   ========================================================= */

(function () {
  'use strict';

  const sfxWords = [
    'SHRRRK! ズバッ',
    'ゴゴゴ MENACING!',
    'CHISEL! シャキーン',
    'GLINT! キラッ',
    'KRA-KOOM! ドドド'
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

  // ---- 1. Hero Cover SFX Popper & Menacing Aura Toggle ----
  const sfxBtn = document.getElementById('portrait-sfx-btn');
  if (sfxBtn) {
    sfxBtn.addEventListener('click', function (e) {
      const word = sfxWords[sfxIndex % sfxWords.length];
      sfxIndex += 1;
      spawnSfxPop(e.clientX, e.clientY, word);
    });
  }

  const auraBtn = document.getElementById('aura-toggle-btn');
  const heroFrame = document.getElementById('hero-frame');
  if (auraBtn && heroFrame) {
    auraBtn.addEventListener('click', function (e) {
      const isOn = heroFrame.classList.toggle('menacing-active');
      auraBtn.classList.toggle('active', isOn);
      auraBtn.textContent = isOn ? 'ゴゴゴ AURA: ON' : 'ゴゴゴ AURA: OFF';
      spawnSfxPop(e.clientX, e.clientY, isOn ? 'ゴゴゴゴ!' : 'CALM...');
    });
  }

  // ---- 2. Mini Drift Scouter ----
  const depthInput = document.getElementById('snow-depth');
  const depthReadout = document.getElementById('depth-readout');
  const outSfx = document.getElementById('calc-sfx');
  const outPasses = document.getElementById('calc-passes');
  const outTime = document.getElementById('calc-time');
  const outPrice = document.getElementById('calc-price');

  function updateScouter() {
    if (!depthInput) return;
    const depth = Number(depthInput.value);
    depthReadout.textContent = depth + ' INCHES';

    const passes = Math.max(1, Math.round(depth / 3.5));
    const seconds = Math.max(4, Math.round(passes * 3.5));
    const price = Math.round(35 + depth * 1.25);

    let sfx = 'SWOOSH! シュッ';
    if (depth >= 30) {
      sfx = 'KRA-KOOM! ドドド';
    } else if (depth >= 12) {
      sfx = 'SHRRRK! ズバッ';
    } else if (depth <= 5) {
      sfx = 'GLINT! キラッ';
    }

    outSfx.textContent = sfx;
    outPasses.textContent = passes + (passes === 1 ? ' JAW PASS' : ' JAW PASSES');
    outTime.textContent = seconds + ' SEC';
    outPrice.textContent = 'EST. $' + price;
  }

  if (depthInput) {
    depthInput.addEventListener('input', updateScouter);
    updateScouter();
  }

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

      stampDetails.textContent =
        'TICKET #JAW-' + Math.floor(1000 + Math.random() * 9000) +
        ' FOR ' + name.toUpperCase() + ' AT ' + addr.toUpperCase() +
        ' (' + tier.toUpperCase() + '). PUT YOUR SHOVEL AWAY. THE CHIN IS EN ROUTE.';

      stampBox.classList.add('visible');

      const rect = couponForm.getBoundingClientRect();
      spawnSfxPop(rect.left + rect.width / 2, Math.max(90, rect.top + 30), 'DISPATCHED! ゴゴゴ');
    });
  }
})();
