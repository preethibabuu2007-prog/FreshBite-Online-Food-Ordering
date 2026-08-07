const foods=[
{id:1,name:"Truffle Margherita",cat:"Pizza",cuisine:"Italian",price:349,diet:"Veg",rating:4.9,img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",desc:"Wood-fired pizza with San Marzano tomato, fresh mozzarella, basil and truffle oil.",ingredients:"Tomato, mozzarella, basil, truffle oil, flour",nutrition:"620 kcal • Protein 24g"},
{id:2,name:"Smoky BBQ Burger",cat:"Burger",cuisine:"American",price:299,diet:"Non-Veg",rating:4.8,img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",desc:"Juicy grilled chicken patty with smoky BBQ sauce, lettuce and caramelised onions.",ingredients:"Chicken, brioche bun, BBQ sauce, lettuce, onion",nutrition:"710 kcal • Protein 32g"},
{id:3,name:"Paneer Tikka Bowl",cat:"Indian",cuisine:"Indian",price:279,diet:"Veg",rating:4.7,img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",desc:"Tandoori paneer served with fragrant rice, crunchy vegetables and mint chutney.",ingredients:"Paneer, basmati rice, peppers, spices, mint",nutrition:"540 kcal • Protein 22g"},
{id:4,name:"Creamy Alfredo Pasta",cat:"Pizza",cuisine:"Italian",price:329,diet:"Veg",rating:4.6,img:"https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=80",desc:"Silky parmesan Alfredo sauce tossed with pasta and roasted mushrooms.",ingredients:"Pasta, cream, parmesan, mushroom, garlic",nutrition:"680 kcal • Protein 19g"},
{id:5,name:"Veggie Sushi Platter",cat:"Asian",cuisine:"Asian",price:399,diet:"Vegan",rating:4.8,img:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=700&q=80",desc:"Colourful sushi rolls with avocado, cucumber, carrot and sesame.",ingredients:"Sushi rice, nori, avocado, cucumber, carrot",nutrition:"430 kcal • Protein 9g"},
{id:6,name:"Mango Cheesecake",cat:"Dessert",cuisine:"American",price:199,diet:"Veg",rating:4.9,img:"https://images.unsplash.com/photo-1542826438-1f5c4f7d4a10?auto=format&fit=crop&w=700&q=80",desc:"Creamy cheesecake topped with fresh Alphonso mango and biscuit crumble.",ingredients:"Cream cheese, mango, biscuit, sugar",nutrition:"390 kcal • Protein 7g"},
{id:7,name:"Masala Dosa",cat:"Indian",cuisine:"Indian",price:149,diet:"Vegan",rating:4.8,img:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80",desc:"Crispy South Indian dosa filled with spiced potato, served with chutney.",ingredients:"Rice, lentils, potato, mustard, curry leaves",nutrition:"320 kcal • Protein 8g"},
{id:8,name:"Iced Mocha",cat:"Drinks",cuisine:"American",price:159,diet:"Veg",rating:4.5,img:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80",desc:"Chilled espresso, chocolate and milk topped with a soft coffee foam.",ingredients:"Espresso, milk, cocoa, ice",nutrition:"210 kcal • Protein 6g"},
{id:9,name:"Chicken Biryani",cat:"Indian",cuisine:"Indian",price:329,diet:"Non-Veg",rating:4.9,img:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80",desc:"Aromatic basmati rice layered with tender chicken, saffron and warm spices.",ingredients:"Basmati rice, chicken, saffron, herbs, spices",nutrition:"720 kcal • Protein 34g"}
];
const restaurants=[
{name:"The Rustic Oven",cuisine:"Italian",rating:4.9,price:300,delivery:"25–30 min",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"},
{name:"Spice Route",cuisine:"Indian",rating:4.8,price:250,delivery:"30–35 min",img:"https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=700&q=80"},
{name:"Burger Lab",cuisine:"American",rating:4.7,price:200,delivery:"20–25 min",img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=700&q=80"},
{name:"Tokyo Bowl",cuisine:"Asian",rating:4.8,price:450,delivery:"30–40 min",img:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"},
{name:"Sweet Theory",cuisine:"American",rating:4.6,price:300,delivery:"20–25 min",img:"https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=80"},
{name:"Wok & Roll",cuisine:"Asian",rating:4.7,price:350,delivery:"25–35 min",img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80"}
];
let cart=JSON.parse(localStorage.getItem("freshbiteCart")||"[]"), couponActive=false, wishlist=JSON.parse(localStorage.getItem("freshbiteWishlist")||"[]");

const foodGrid=document.getElementById("foodGrid"), restaurantGrid=document.getElementById("restaurantGrid");
const money=n=>"₹"+n.toLocaleString("en-IN");
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function renderRestaurants(){
 const c=document.getElementById("cuisineFilter").value,r=+document.getElementById("ratingFilter").value,p=+document.getElementById("priceFilter").value;
 const data=restaurants.filter(x=>(c==="All"||x.cuisine===c)&&x.rating>=r&&(p===0||x.price<=p));
 restaurantGrid.innerHTML=data.map(x=>`<article class="restaurant-card"><img class="restaurant-img" src="${x.img}" alt="${x.name}"><div class="restaurant-content"><div class="restaurant-top"><h3>${x.name}</h3><span class="rating">★ ${x.rating}</span></div><p class="muted">${x.cuisine} • ₹${x.price} for two</p><div class="food-bottom"><span class="muted">🚴 ${x.delivery}</span><button class="view-btn" onclick="filterCuisine('${x.cuisine}')">View menu</button></div></div></article>`).join("")||"<p>No restaurants match your filters.</p>";
}
function renderFoods(){
 const q=document.getElementById("searchInput").value.toLowerCase(),d=document.getElementById("dietFilter").value;
 const active=document.querySelector(".category-card.active")?.dataset.category||"All";
 const data=foods.filter(x=>(active==="All"||x.cat===active)&&(!q||x.name.toLowerCase().includes(q))&&(d==="All"||x.diet===d));
 foodGrid.innerHTML=data.map(x=>`<article class="food-card"><img class="food-img" src="${x.img}" alt="${x.name}"><div class="food-content"><div class="food-top"><h3>${x.name}</h3><span class="rating">★ ${x.rating}</span></div><p class="muted">${x.desc}</p><div class="food-meta"><span class="tag ${x.diet.toLowerCase().replace("-","")}">${x.diet}</span><span class="tag">${x.cat}</span></div><div class="food-bottom"><span class="price">${money(x.price)}</span><div><button class="view-btn" onclick="showProduct(${x.id})">View</button><button class="add-btn" onclick="addToCart(${x.id})">+ Add</button></div></div></div></article>`).join("")||"<p>No dishes found.</p>";
}
function addToCart(id){const f=foods.find(x=>x.id===id),item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();toast(`${f.name} added to cart`);openCart()}
function save(){localStorage.setItem("freshbiteCart",JSON.stringify(cart));updateCart()}
function updateCart(){
 const items=document.getElementById("cartItems"),empty=document.getElementById("cartEmpty"),summary=document.getElementById("cartSummary");
 document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);
 if(!cart.length){items.innerHTML="";empty.classList.add("show");summary.style.display="none";return}
 empty.classList.remove("show");summary.style.display="block";
 items.innerHTML=cart.map(x=>{const f=foods.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${f.img}" alt="${f.name}"><div><h4>${f.name}</h4><div class="qty"><button onclick="changeQty(${f.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${f.id},1)">+</button></div></div><b>${money(f.price*x.qty)}</b></div>`}).join("");
 const sub=cart.reduce((a,x)=>a+foods.find(y=>y.id===x.id).price*x.qty,0),disc=couponActive?Math.min(150,Math.round(sub*.2)):0,total=sub+(sub?40:0)-disc;
 document.getElementById("subtotal").textContent=money(sub);document.getElementById("discount").textContent="-"+money(disc);document.getElementById("total").textContent=money(total);
}
function changeQty(id,n){const x=cart.find(y=>y.id===id);x.qty+=n;if(x.qty<=0)cart=cart.filter(y=>y.id!==id);save()}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
function filterCuisine(c){document.getElementById("cuisineFilter").value=c;renderRestaurants();document.getElementById("menu").scrollIntoView({behavior:"smooth"})}
function applyCoupon(code){if(code==="FRESH20"){couponActive=true;toast("Coupon applied: 20% off!");updateCart();document.getElementById("coupon").value=code;}}
function showProduct(id){const f=foods.find(x=>x.id===id);document.getElementById("productDetail").innerHTML=`<img src="${f.img}" alt="${f.name}"><span class="eyebrow">${f.cat.toUpperCase()}</span><h2>${f.name}</h2><div class="rating">★ ${f.rating} &nbsp; • &nbsp; ${money(f.price)}</div><p>${f.desc}</p><p><b>Ingredients:</b> ${f.ingredients}</p><p><b>Nutrition:</b> ${f.nutrition}</p><button class="primary-btn" onclick="addToCart(${f.id});document.getElementById('productModal').classList.remove('show')">Add to Cart →</button>`;document.getElementById("productModal").classList.add("show")}
function openCheckout(){
 if(!cart.length){toast("Your cart is empty");return}
 closeCart();renderCheckout();document.getElementById("checkoutModal").classList.add("show")
}
function renderCheckout(){
 const sub=cart.reduce((a,x)=>a+foods.find(y=>y.id===x.id).price*x.qty,0),disc=couponActive?Math.min(150,Math.round(sub*.2)):0,total=sub+40-disc;
 document.getElementById("checkoutItems").innerHTML=cart.map(x=>{const f=foods.find(y=>y.id===x.id);return `<div><span>${f.name} × ${x.qty}</span><b>${money(f.price*x.qty)}</b></div>`}).join("");
 document.getElementById("checkoutSubtotal").textContent=money(sub);document.getElementById("checkoutDiscount").textContent="-"+money(disc);document.getElementById("checkoutTotal").textContent=money(total);
}
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderFoods()}));
["cuisineFilter","ratingFilter","priceFilter"].forEach(id=>document.getElementById(id).addEventListener("change",renderRestaurants));
document.getElementById("searchInput").addEventListener("input",renderFoods);document.getElementById("dietFilter").addEventListener("change",renderFoods);
document.getElementById("cartBtn").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;document.getElementById("checkoutBtn").onclick=openCheckout;
document.getElementById("loginBtn").onclick=()=>document.getElementById("loginModal").classList.add("show");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).classList.remove("show"));
document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const orderId="FB"+Math.floor(100000+Math.random()*900000);cart=[];couponActive=false;save();document.getElementById("checkoutModal").classList.remove("show");toast(`🎉 Order ${orderId} placed successfully!`);});
document.getElementById("loginForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("loginModal").classList.remove("show");toast("Welcome back! Demo login successful.");});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();e.target.reset();toast("Thanks! Your message has been sent.");});
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>document.getElementById("mainNav").classList.remove("open"));
document.getElementById("wishlistBtn").onclick=()=>toast("Wishlist is ready — add items from the menu.");
renderRestaurants();renderFoods();updateCart();