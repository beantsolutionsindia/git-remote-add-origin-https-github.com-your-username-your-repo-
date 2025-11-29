// Simple demo data and behavior (replace with your data)
const products = [
  { id:1, name:"HC-3209SR 2D Scanner", short:"Bluetooth / 2.4G / USB", desc:"Handheld 2D wireless scanner with long battery life and multi-mode connection.", img:"assets/p1.jpg" },
  { id:2, name:"HC-4208R 2D Wireless", short:"1D/2D / Rugged", desc:"Rugged industrial 2D scanner for warehouse & logistics.", img:"assets/p2.jpg" },
  { id:3, name:"HC-666N Desktop", short:"High speed decoding", desc:"Fixed mount desktop barcode scanner with high throughput.", img:"assets/p3.jpg" },
  { id:4, name:"Module M-200", short:"OEM Module", desc:"Compact barcode engine for integration into handheld devices.", img:"assets/p4.jpg" },
  { id:5, name:"HC-300R Mini BT", short:"Pocket Bluetooth scanner", desc:"Portable pocket-sized Bluetooth barcode reader.", img:"assets/p5.jpg" },
  { id:6, name:"Scanner Dock", short:"Charging cradle", desc:"Universal charging and data cradle for handheld scanners.", img:"assets/p6.jpg" }
];

function el(q){return document.querySelector(q)}
function renderProducts(){
  const grid = el('#productGrid');
  grid.innerHTML = products.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p class="muted">${p.short}</p>
      <div class="card-foot">
        <button class="btn btn-sm" data-id="${p.id}">View</button>
        <small class="muted">Inquiry</small>
      </div>
    </article>
  `).join('');
  grid.querySelectorAll('button[data-id]').forEach(b=>{
    b.addEventListener('click', ()=> openModal(b.dataset.id));
  });
}

function openModal(id){
  const p = products.find(x=>x.id==id);
  const modal = el('#productModal');
  const body = el('#modalBody');
  body.innerHTML = `
    <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap">
      <div style="flex:1;min-width:240px"><img style="width:100%;border-radius:10px" src="${p.img}" alt=""></div>
      <div style="flex:2;min-width:240px">
        <h2>${p.name}</h2>
        <p class="muted">${p.short}</p>
        <p>${p.desc}</p>
        <p><strong>Model:</strong> ${p.id}</p>
        <p><a href="#contact" class="btn">Request Quote</a></p>
      </div>
    </div>
  `;
  modal.setAttribute('aria-hidden','false');
}
function closeModal(){ document.querySelector('#productModal').setAttribute('aria-hidden','true'); }

document.addEventListener('DOMContentLoaded', ()=>{
  renderProducts();
  document.querySelector('#modalClose').addEventListener('click', closeModal);
  document.querySelector('#productModal').addEventListener('click', e=>{
    if(e.target===document.querySelector('#productModal')) closeModal();
  });

  // small nav toggle for mobile
  document.querySelector('#navToggle').addEventListener('click', ()=>{
    document.querySelector('#mainNav').classList.toggle('open');
  });

  // contact form demo: replace with your backend or Formspree/Wix backend
  document.querySelector('#contactForm').addEventListener('submit', async (ev)=>{
    ev.preventDefault();
    const data = new FormData(ev.target);
    try{
      document.querySelector('#formMessage').textContent = "Message sent (demo). We will contact you shortly.";
      ev.target.reset();
    }catch(err){
      document.querySelector('#formMessage').textContent = "Failed to send — try again later.";
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
});
