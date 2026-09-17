import './style.css'

const arrow = '<span aria-hidden="true">&#8599;</span>'
const products = [
  { name: 'The Daily Ritual', type: 'SIGNATURE BLEND', notes: 'Chocolate · Caramel · A little comfort', price: 18, color: 'rust', label: 'DAILY<br>RITUAL', roast: 'MEDIUM ROAST' },
  { name: 'Slow Sunday', type: 'SINGLE ORIGIN · COLOMBIA', notes: 'Stone fruit · Honey · Easy mornings', price: 22, color: 'sage', label: 'SLOW<br>SUNDAY', roast: 'LIGHT ROAST' },
  { name: 'After Hours', type: 'DECAF · ALL THE FLAVOR', notes: 'Dark chocolate · Almond · Sweet dreams', price: 20, color: 'ochre', label: 'AFTER<br>HOURS', roast: 'MEDIUM ROAST' },
]
let cart = []
try { cart = JSON.parse(localStorage.getItem('goodground-cart') || '[]').filter(item => Number.isInteger(item.id) && products[item.id] && Number.isInteger(item.quantity) && item.quantity > 0) } catch { cart = [] }

document.querySelector('#app').innerHTML = `
  <div class="announcement">Good coffee. Good mornings. <span>Free shipping on orders $40+</span> ${arrow}</div>
  <header class="header wrap">
    <a class="brand" href="#" aria-label="Goodground home">goodground<span class="brand-dot">®</span><small>COFFEE & EVERYDAY RITUALS</small></a>
    <nav aria-label="Main navigation"><a href="#coffee">Our coffee</a><a href="#story">Our story</a><a href="#brew">Brew better</a></nav>
    <button class="cart-button" aria-label="Open shopping bag">Bag <span id="cart-count">0</span><svg width="18" height="20" viewBox="0 0 20 22" fill="none" aria-hidden="true"><path d="M3 7h14l1 13H2L3 7Z" stroke="currentColor"/><path d="M6 8V5a4 4 0 0 1 8 0v3" stroke="currentColor"/></svg></button>
  </header>
  <main>
    <section class="hero wrap">
      <div class="hero-copy"><p class="eyebrow"><span class="tiny-sun">&#10035;</span> A LITTLE SLOWER. A LITTLE BETTER.</p><h1>Good days<br>start with<br><em>good coffee.</em></h1><p class="intro">Thoughtfully sourced. Carefully roasted.<br>Made for the moments that make your day.</p><a class="button" href="#coffee">Find your daily ritual ${arrow}</a><div class="hero-foot"><span class="bean">&#10035;</span><p>Small batches. Big heart.<br><span>Always freshly roasted.</span></p></div></div>
      <div class="hero-image"><img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85" alt="A warm cup of coffee surrounded by freshly roasted coffee beans" fetchpriority="high"><div class="round-stamp">SOURCED WITH CARE<span>&#10035;</span>ROASTED WITH LOVE</div><div class="image-caption"><span>YOUR MORNING, MADE BETTER.</span><span>01 — 03</span></div></div>
    </section>
    <div class="values"><span>GOOD COFFEE, NO SHORTCUTS</span><span class="asterisk">&#10035;</span><span>RESPONSIBLY SOURCED</span><span class="asterisk">&#10035;</span><span>ROASTED FRESH, ALWAYS</span><span class="asterisk">&#10035;</span><span>MADE FOR YOUR EVERYDAY</span></div>
    <section class="collection wrap" id="coffee"><div class="section-heading"><div><p class="eyebrow">MEET YOUR MORNING PEOPLE</p><h2>A coffee for every kind of day.</h2></div><a class="text-link" href="#products">Explore the collection ${arrow}</a></div><div class="products" id="products">${products.map((p,i)=>`<article class="product"><div class="product-image ${p.color}">${i===0?'<span class="badge">THE EVERYDAY FAVORITE</span>':''}<div class="coffee-bag"><div class="bag-seam"></div><div class="bag-brand">goodground®<small>GOOD COFFEE. GOOD DAYS.</small></div><div class="bag-label"><span>NO. 0${i+1}</span><strong>${p.label}</strong><span class="bag-flower">&#10035;</span><small>${p.roast}</small></div><div class="bag-bottom">WHOLE BEAN COFFEE <span>250g</span></div></div><button class="add-button" data-add="${i}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-title"><h3>${p.name}</h3><span>$${p.price}</span></div><p class="product-type">${p.type}</p><p class="notes">${p.notes}</p></article>`).join('')}</div></section>
    <section class="story wrap" id="story"><div class="story-image"><img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80" loading="lazy" alt="Roasted coffee beans ready to be ground"></div><div class="story-copy"><p class="eyebrow">ROOTED IN SOMETHING GOOD</p><h2>More than a cup.<br>A moment to yourself.</h2><p>We believe the little things make a good life. A familiar mug. An unhurried morning. Coffee that tastes as good as it feels.</p><p>That’s why we keep things simple: thoughtfully chosen beans, small-batch roasting, and a whole lot of care in every bag.</p><a class="text-link" href="#brew">Make a little time for yourself ${arrow}</a></div></section>
    <section class="brew wrap" id="brew"><p class="eyebrow">YOUR NEXT GREAT CUP</p><h2>A better morning, in three little steps.</h2><div class="steps"><div><span>01</span><h3>Keep it fresh.</h3><p>Grind your beans just before brewing. Start with 18g of coffee for every 300ml of water.</p></div><div><span>02</span><h3>Take your time.</h3><p>Let boiled water rest for a minute, then pour slowly. Give the coffee a little room to bloom.</p></div><div><span>03</span><h3>Make it yours.</h3><p>Find your favorite mug, get comfortable, and enjoy. The best ritual is the one you love.</p></div></div></section>
  </main>
  <footer class="wrap"><a class="brand" href="#">goodground®</a><p>A little good in your everyday.</p><span>© ${new Date().getFullYear()} Goodground Coffee</span></footer>
  <dialog id="bag-dialog"><div class="dialog-heading"><h2>Your bag</h2><button id="close-bag" aria-label="Close bag">×</button></div><div id="bag-items"></div><div id="bag-total"></div><p class="bag-note">This is a demo storefront. Online checkout is coming soon.</p><button class="button" id="continue-shopping">Keep exploring ${arrow}</button></dialog><div id="toast" role="status" aria-live="polite"></div>
`
const dialog = document.querySelector('#bag-dialog')
function renderCart() {
  document.querySelector('#cart-count').textContent = cart.reduce((sum,item)=>sum+item.quantity,0)
  document.querySelector('#bag-items').innerHTML = cart.length ? cart.map(item=>`<div class="bag-row"><div><strong>${products[item.id].name}</strong><p>${item.quantity} × $${products[item.id].price}</p></div><button data-remove="${item.id}" aria-label="Remove ${products[item.id].name}">Remove</button></div>`).join('') : '<p class="empty-bag">Your next good morning starts here.<br>Add a coffee to make it yours.</p>'
  document.querySelector('#bag-total').textContent = cart.length ? `Subtotal: $${cart.reduce((sum,item)=>sum+products[item.id].price*item.quantity,0)}` : ''
  try { localStorage.setItem('goodground-cart',JSON.stringify(cart)) } catch {}
}
let toastTimer
 document.addEventListener('click',event=>{
  const add = event.target.closest('[data-add]')
  const remove = event.target.closest('[data-remove]')
  if(add){const id=Number(add.dataset.add);const existing=cart.find(item=>item.id===id);if(existing)existing.quantity++;else cart.push({id,quantity:1});renderCart();const toast=document.querySelector('#toast');toast.textContent=`${products[id].name} added to your bag`;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),3000)}
  if(remove){cart=cart.filter(item=>item.id!==Number(remove.dataset.remove));renderCart()}
})
document.querySelector('.cart-button').addEventListener('click',()=>dialog.showModal())
document.querySelector('#close-bag').addEventListener('click',()=>dialog.close())
document.querySelector('#continue-shopping').addEventListener('click',()=>dialog.close())
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}})
renderCart()


