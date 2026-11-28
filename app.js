// ===== Config (replace with your real checkout URLs) =====
const GUMROAD_URL = "https://gumroad.com/l/ultimate-reels-shorts-pack";
const PAYPAL_URL  = "https://www.paypal.com/paypalme/YOURNAME/5"; // PayPal.me or Smart Button link
const STRIPE_URL  = "https://buy.stripe.com/YOUR_LINK";        // Stripe Payment Link
const PAYHIP_URL  = "https://payhip.com/b/YOUR_LINK";           // Payhip
const WHOP_URL    = "https://whop.com/YOUR_LINK";               // Whop

const CATEGORIES = [
  { id:"01_Famous_Characters", visual:"v1", icon:"⭐", name:"Famous Characters", count:111, size:"80 MB",
    benefit:"Add instant personality and storytelling to any Reel.",
    desc:"Transparent PNG characters to drop over your footage for instant personality and storytelling.",
    use:"Overlay on top of clips; scale/position; add shadow for depth.", exts:["PNG"] },
  { id:"02_Transitions", visual:"v2", icon:"🎬", name:"Transitions", count:171, size:"389 MB",
    benefit:"Keep viewers watching past the cut.",
    desc:"Ready-to-drop transition clips (zoom, swipe, glitch, whoosh-style) for seamless cuts.",
    use:"Place on a track above the cut; align the middle to the cut point.", exts:["MP4","MOV"] },
  { id:"03_Effects", visual:"v3", icon:"✨", name:"Effects & Overlays", count:136, size:"93 MB",
    benefit:"Add premium polish in one click.",
    desc:"Light leaks, particles, glitch, HUD overlays to make edits feel premium.",
    use:"Overlay track with blend mode (Screen/Add) and adjust opacity.", exts:["MP4"] },
  { id:"04_Fonts", visual:"v4", icon:"🔤", name:"Fonts", count:500, size:"44 MB",
    benefit:"Captions that stop the scroll.",
    desc:"250 English + 250 Arabic fonts for captions, titles and lower thirds.",
    use:"Install at OS level, then select in your editor.", exts:["TTF","OTF"] },
  { id:"05_Backgrounds", visual:"v5", icon:"🖼️", name:"Backgrounds", count:44, size:"571 MB",
    benefit:"Instant pro backdrop for talking heads.",
    desc:"Looping backgrounds and grid overlays for green-screen / talking-head setups.",
    use:"Use as base layer; key or mask as needed.", exts:["MP4","PNG"] },
  { id:"06_Subscribe_Chromas", visual:"v6", icon:"🟢", name:"Subscribe Chromas", count:10, size:"29 MB",
    benefit:"Grow your channel with subscribe pops.",
    desc:"Green-screen subscribe animations to grow your channel.",
    use:"Chroma key the green, place over your video.", exts:["MP4"] },
  { id:"07_SFX", visual:"v7", icon:"🔊", name:"Sound Effects", count:413, size:"88 MB",
    benefit:"Make every edit hit harder.",
    desc:"Whooshes, hits, UI, transitions and ambient sounds to lift retention.",
    use:"Drag onto timeline; trim and level to taste.", exts:["WAV","MP3","M4A"] },
  { id:"08_Memes", visual:"v8", icon:"😂", name:"Memes", count:118, size:"265 MB",
    benefit:"Relatable humor that keeps viewers watching.",
    desc:"Viral meme clips, GIFs and audio for humor and relatability.",
    use:"Drop in for punchlines; keep audio balanced.", exts:["MP4","GIF","MP3"] },
];

const grid = document.getElementById('catGrid');
const detail = document.getElementById('catDetail');
const titleEl = document.getElementById('catTitle');
const descEl = document.getElementById('catDesc');
const metaEl = document.getElementById('catMeta');
const closeBtn = document.getElementById('catClose');

function renderCategories(){
  grid.innerHTML = CATEGORIES.map(c => `
    <article class="cat-card" data-id="${c.id}" role="button" tabindex="0">
      <div class="cat-head">
        <div class="cat-icon">${c.icon}</div>
        <div class="cat-head-text">
          <h4>${c.name}</h4>
          <div class="cat-count">${c.count} files · ${c.size}</div>
        </div>
      </div>
      <p class="cat-benefit">${c.benefit}</p>
      <div class="cat-tags">
        ${c.exts.map(e=>`<span>${e}</span>`).join('')}
      </div>
    </article>`).join('');
  grid.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => showDetail(card.dataset.id));
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' ') showDetail(card.dataset.id); });
  });
}

function showDetail(id){
  const c = CATEGORIES.find(x=>x.id===id);
  if(!c) return;
  titleEl.textContent = c.icon + ' ' + c.name;
  descEl.textContent = c.desc;
  metaEl.innerHTML = [
    `<span>${c.count} files</span>`,
    `<span>${c.size}</span>`,
    ...c.exts.map(e=>`<span>${e}</span>`),
    `<span>How to use: ${c.use}</span>`,
  ].join('');
  detail.hidden = false;
  detail.scrollIntoView({behavior:'smooth',block:'nearest'});
  track('category_view', { category: c.id });
}
closeBtn.addEventListener('click', ()=>{ detail.hidden = true; });

// ===== Checkout =====
const PAYMENT_URLS = {
  gumroad: GUMROAD_URL + '?wanted=true',
  paypal:  PAYPAL_URL,
  stripe:  STRIPE_URL,
  payhip:  PAYHIP_URL,
  whop:    WHOP_URL,
};
function openCheckout(method){
  const url = PAYMENT_URLS[method];
  if(!url){ return; }
  track('checkout_start', { value: 5, currency: 'USD', method });
  window.open(url, '_blank', 'noopener');
}
const checkoutBtn = document.getElementById('checkoutBtn');
if(checkoutBtn){
  checkoutBtn.addEventListener('click', (e)=>{ e.preventDefault(); openCheckout('gumroad'); });
}
document.querySelectorAll('[data-pay]').forEach(el => {
  el.addEventListener('click', (e)=>{ e.preventDefault(); openCheckout(el.dataset.pay); });
});
document.querySelectorAll('[data-cta]').forEach(el => {
  el.addEventListener('click', () => track('cta_click', { location: el.dataset.cta }));
});

// ===== Thank-you handling =====
const params = new URLSearchParams(location.search);
if (params.get('success') === '1' || params.get('order') === 'success') {
  showToast('🎉 Payment received! Your download link is on the way.');
  track('order_completed', { value: 5, currency: 'USD' });
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  setTimeout(()=> t.hidden = true, 6000);
}

renderCategories();
