const WA = "8801859534208";

// Each cow uses its own cropped image file: images/cow1.jpg to cow15.jpg
const cattle = [
  { id:1,  name:"Black Bull",          img:"images/cow1.jpg",  category:"large",  breed:"Local Deshi",   weight:"22+ মণ", desc:"Massive black bull. Excellent muscle build & weight.",    status:"available" },
  { id:2,  name:"Spotted White Bull",  img:"images/cow2.jpg",  category:"large",  breed:"Sahiwal Cross", weight:"18 মণ",  desc:"Unique white & black spotted coat. Calm temperament.",   status:"available" },
  { id:3,  name:"Dalmatian Bull",      img:"images/cow3.jpg",  category:"large",  breed:"Sahiwal Mix",   weight:"20 মণ",  desc:"Striking spotted pattern. Strong, healthy & active.",    status:"available" },
  { id:4,  name:"Cream Bull",          img:"images/cow4.jpg",  category:"medium", breed:"Deshi Cross",   weight:"14 মণ",  desc:"Light cream coat. Well-fed and good condition.",         status:"available" },
  { id:5,  name:"Fawn Bull",           img:"images/cow5.jpg",  category:"medium", breed:"Deshi",         weight:"12 মণ",  desc:"Fawn colored, active and healthy. Good for Qurbani.",   status:"available" },
  { id:6,  name:"White Cow",           img:"images/cow6.jpg",  category:"medium", breed:"Local White",   weight:"11 মণ",  desc:"Pure white, gentle and well-nourished.",                status:"available" },
  { id:7,  name:"Light Deshi Cow",     img:"images/cow7.jpg",  category:"small",  breed:"Deshi",         weight:"8 মণ",   desc:"Light colored deshi cow. Perfect Qurbani size.",         status:"available" },
  { id:8,  name:"Black Bengal Goat",   img:"images/cow8.jpg",  category:"goat",   breed:"Black Bengal",  weight:"—",      desc:"Healthy Black Bengal goat. Vet certified & vaccinated.", status:"available" },
  { id:9,  name:"Brown Bull",          img:"images/cow9.jpg",  category:"large",  breed:"Brahman Mix",   weight:"19 মণ",  desc:"Solid brown, muscular frame. Top quality animal.",       status:"available" },
  { id:10, name:"Dark Brown Bull",     img:"images/cow10.jpg", category:"large",  breed:"Deshi Cross",   weight:"17 মণ",  desc:"Dark brown coat, strong and well-built.",               status:"available" },
  { id:11, name:"Red-Brown Cow",       img:"images/cow11.jpg", category:"medium", breed:"Deshi",         weight:"13 মণ",  desc:"Reddish brown, healthy and well-nourished.",             status:"available" },
  { id:12, name:"Large Dark Bull",     img:"images/cow12.jpg", category:"large",  breed:"Shahiwal Mix",  weight:"21 মণ",  desc:"Deep dark coat, large premium bull. Top pick.",          status:"available" },
  { id:13, name:"Tan Bull",            img:"images/cow13.jpg", category:"medium", breed:"Deshi Cross",   weight:"15 মণ",  desc:"Tan colored, calm and easy to handle.",                 status:"available" },
  { id:14, name:"Ginger Cow",          img:"images/cow14.jpg", category:"small",  breed:"Deshi",         weight:"9 মণ",   desc:"Ginger colored, perfect small Qurbani cow.",            status:"available" },
  { id:15, name:"Cream Small Cow",     img:"images/cow15.jpg", category:"small",  breed:"Local Deshi",   weight:"7 মণ",   desc:"Light cream, healthy small cow. Great value.",           status:"available" },
];

function renderCattle(filter = "all") {
  const grid = document.getElementById("cattle-grid");
  grid.innerHTML = "";
  const list = filter === "all" ? cattle : cattle.filter(c => c.category === filter);

  if (!list.length) {
    grid.innerHTML = `<p style="text-align:center;color:#999;grid-column:1/-1;padding:40px">No cattle in this category right now.</p>`;
    return;
  }

  list.forEach((cow, i) => {
    const tagClass = cow.status === "sold" ? "tag-sold" : cow.status === "booked" ? "tag-booked" : "tag-available";
    const tagLabel = cow.status === "sold" ? "Sold Out" : cow.status === "booked" ? "Booked" : "Available";
    const waMsg = `Assalamu Alaikum! I'm interested in: *${cow.name}* (${cow.weight}).\nPlease share price & details.\n_(Found on your website)_`;
    const waLink = `https://wa.me/${WA}?text=${encodeURIComponent(waMsg)}`;

    const card = document.createElement("div");
    card.className = "cattle-card";
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <img src="${cow.img}" alt="${cow.name}" loading="lazy"
           onerror="this.src='';this.style.cssText='height:200px;display:flex;align-items:center;justify-content:center;font-size:4rem;background:#f5ebe0;';this.outerHTML='<div style=\\'height:200px;display:flex;align-items:center;justify-content:center;font-size:4rem;background:#f5ebe0;\\'>🐄</div>'"/>
      <div class="cattle-body">
        <span class="cattle-tag ${tagClass}">${tagLabel}</span>
        <h3 class="cattle-name">${cow.name}</h3>
        <div class="cattle-details">
          ⚖️ Est. Weight: ${cow.weight}<br/>
          🐄 Breed: ${cow.breed}<br/>
          📝 ${cow.desc}
        </div>
        <div class="cattle-price">💰 Call or WhatsApp for Price</div>
        ${cow.status === "available" ? `
          <div class="card-btns">
            <a href="tel:01859534208" class="btn-call">📞 Call</a>
            <a href="${waLink}" target="_blank" class="btn-call wa">💬 WhatsApp</a>
          </div>` : `<button class="btn-call disabled">${tagLabel}</button>`}
      </div>`;
    grid.appendChild(card);
  });
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCattle(btn.dataset.filter);
  });
});

// Contact form → WhatsApp
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name     = document.getElementById("fname").value;
  const phone    = document.getElementById("fphone").value;
  const interest = document.getElementById("finterest").value || "Not specified";
  const message  = document.getElementById("fmessage").value || "No extra message";
  const text = `Assalamu Alaikum! New inquiry from website:\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n🐄 Interest: ${interest}\n💬 Message: ${message}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank");
  this.reset();
});

// Hamburger
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("open");
});

// Init
renderCattle();
