
// Demo data
const products = [
  {id:1, title:'AstraBook X1', category:'Laptops', price:79999, rating:4.6, stock:true, year:2025, tags:['16GB','512GB','Ryzen 7']},
  {id:2, title:'PixelNova S', category:'Mobiles', price:34999, rating:4.3, stock:true, year:2024, tags:['AMOLED','5G']},
  {id:3, title:'AstraBook Pro 14', category:'Laptops', price:109999, rating:4.8, stock:true, year:2025, tags:['32GB','1TB','OLED']},
  {id:4, title:'Orbit Buds', category:'Accessories', price:4999, rating:4.0, stock:false, year:2023, tags:['ANC','Bluetooth 5.3']},
  {id:5, title:'VoltCharge 65W', category:'Accessories', price:1999, rating:4.2, stock:true, year:2024, tags:['GaN','Type‑C']},
  {id:6, title:'PixelNova XL', category:'Mobiles', price:55999, rating:4.5, stock:true, year:2025, tags:['Periscope','8K']},
  {id:7, title:'AstraBook Air 13', category:'Laptops', price:69999, rating:4.4, stock:true, year:2024, tags:['16GB','512GB']},
  {id:8, title:'Nimbus Keyboard', category:'Accessories', price:2999, rating:4.1, stock:true, year:2024, tags:['Mechanical','RGB']}
];
let wishlist = new Set(JSON.parse(localStorage.getItem('wishlist')||'[]'));

// Render helpers
const catalogEl = document.getElementById('catalog');
function render(items){
  catalogEl.innerHTML = '';
  items.forEach(p=>{
    const card = document.createElement('a');
    card.href = 'course.html'; // demo linking to course page
    card.className = 'card product';
    card.innerHTML = `
      <div class="thumb"><span>${p.category}</span></div>
      <div class="body">
        <div class="title">${p.title}</div>
        <div class="chips">${p.tags.map(t=>`<span class="badge">${t}</span>`).join('')}</div>
        <div class="meta">
          <div>₹${p.price.toLocaleString('en-IN')}</div>
          <div>★ ${p.rating}</div>
        </div>
        <div class="meta">
          <button class="wish" onclick="event.preventDefault(); toggleWish(${p.id})">${wishlist.has(p.id)?'♥':'♡'} Wishlist</button>
          <span class="badge">${p.stock? 'In stock':'Out of stock'}</span>
        </div>
      </div>
    `;
    catalogEl.appendChild(card);
  });
  document.getElementById('resultCount').textContent = `${items.length} products`;
  document.getElementById('wishCount').textContent = wishlist.size;
}
function getChecked(name){
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x=>x.value);
}
function applyFilters(){
  const q = document.getElementById('q').value.trim().toLowerCase();
  const cats = getChecked('cat');
  const price = +document.getElementById('price').value;
  const inStock = document.getElementById('inStock').checked;
  const sort = document.getElementById('sort').value;

  let list = products
    .filter(p=>cats.includes(p.category))
    .filter(p=>p.price <= price)
    .filter(p=>!inStock || p.stock)
    .filter(p=>!q || p.title.toLowerCase().includes(q) || p.tags.join(' ').toLowerCase().includes(q));

  switch(sort){
    case 'priceAsc': list.sort((a,b)=>a.price-b.price); break;
    case 'priceDesc': list.sort((a,b)=>b.price-a.price); break;
    case 'new': list.sort((a,b)=>b.year-a.year); break;
    default: list.sort((a,b)=>b.rating-a.rating);
  }
  render(list);
}
function toggleWish(id){
  if(wishlist.has(id)) wishlist.delete(id); else wishlist.add(id);
  localStorage.setItem('wishlist', JSON.stringify([...wishlist]));
  applyFilters();
}
function toggleWishlist(){
  if(wishlist.size===0){ alert('Wishlist is empty'); return; }
  const list = products.filter(p=>wishlist.has(p.id));
  render(list);
}
window.addEventListener('DOMContentLoaded', applyFilters);
