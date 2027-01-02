// क्रम: [मराठी, हिंदी, English]
const text = {
  title: ["आजचा मेनू निवडा", "आज का मेनू चुनें", "Choose today's menu"],
  cart: ["तुमची ऑर्डर", "आपका ऑर्डर", "Your order"],
  total: ["एकूण", "कुल", "Total"],
  add: ["जोडा", "जोड़ें", "Add"],
  order: ["ऑर्डर करा", "ऑर्डर करें", "Order Now"],
  wait: ["तुमच्या ऑर्डरसाठी 10 मिनिटे थांबा", "अपने ऑर्डर के लिए 10 मिनट प्रतीक्षा करें", "Please wait 10 minutes for your order"]
};

const days = [
  ["सोमवार", "सोमवार", "Monday"], ["मंगळवार", "मंगलवार", "Tuesday"],
  ["बुधवार", "बुधवार", "Wednesday"], ["गुरुवार", "गुरुवार", "Thursday"],
  ["शुक्रवार", "शुक्रवार", "Friday"], ["शनिवार", "शनिवार", "Saturday"],
  ["रविवार", "रविवार", "Sunday"]
];

const food = (mr, hi, en, price, nonveg = false) => ({ name: [mr, hi, en], price, nonveg });

const menu = [
  [ // सोमवार
    food("वरण भात थाळी", "दाल चावल थाली", "Dal Rice Thali", 80),
    food("मटकी उसळ थाळी", "मटकी उसल थाली", "Matki Usal Thali", 90),
    food("अंडा करी थाळी", "अंडा करी थाली", "Egg Curry Thali", 100, true),
    food("चिकन मसाला थाळी", "चिकन मसाला थाली", "Chicken Masala Thali", 160, true)
  ],
  [ // मंगळवार
    food("पिठलं भाकरी", "पिठला रोटी", "Pithla Bhakri", 70),
    food("भरली वांगी थाळी", "भरवां बैंगन थाली", "Stuffed Brinjal Thali", 100),
    food("चिकन थाळी", "चिकन थाली", "Chicken Thali", 150, true),
    food("अंडा बिर्याणी", "अंडा बिरयानी", "Egg Biryani", 110, true)
  ],
  [ // बुधवार
    food("पनीर थाळी", "पनीर थाली", "Paneer Thali", 120),
    food("आलू मटर थाळी", "आलू मटर थाली", "Aloo Matar Thali", 90),
    food("चिकन बिर्याणी", "चिकन बिरयानी", "Chicken Biryani", 140, true),
    food("चिकन कोल्हापुरी थाळी", "चिकन कोल्हापुरी थाली", "Chicken Kolhapuri Thali", 170, true)
  ],
  [ // गुरुवार
    food("शेव भाजी थाळी", "सेव भाजी थाली", "Shev Bhaji Thali", 90),
    food("डाळ खिचडी", "दाल खिचड़ी", "Dal Khichdi", 70),
    food("अंडा भुर्जी थाळी", "अंडा भुर्जी थाली", "Egg Bhurji Thali", 90, true),
    food("चिकन खिमा थाळी", "चिकन कीमा थाली", "Chicken Keema Thali", 160, true)
  ],
  [ // शुक्रवार
    food("मेथी भाजी थाळी", "मेथी सब्जी थाली", "Methi Thali", 80),
    food("चवळी उसळ थाळी", "लोबिया थाली", "Chawli Usal Thali", 90),
    food("फिश थाळी", "फिश थाली", "Fish Thali", 170, true),
    food("कोळंबी मसाला थाळी", "झींगा मसाला थाली", "Prawn Masala Thali", 200, true)
  ],
  [ // शनिवार
    food("छोले थाळी", "छोले थाली", "Chole Thali", 100),
    food("झुणका भाकरी", "झुणका रोटी", "Zunka Bhakri", 70),
    food("मटण थाळी", "मटन थाली", "Mutton Thali", 220, true),
    food("अंडा मसाला थाळी", "अंडा मसाला थाली", "Egg Masala Thali", 110, true)
  ],
  [ // रविवार
    food("पुरणपोळी थाळी", "पूरनपोली थाली", "Puran Poli Thali", 150),
    food("पुरी श्रीखंड थाळी", "पूरी श्रीखंड थाली", "Puri Shrikhand Thali", 140),
    food("चिकन थाळी", "चिकन थाली", "Chicken Thali", 150, true),
    food("मटण बिर्याणी", "मटन बिरयानी", "Mutton Biryani", 220, true)
  ]
];

const drinks = [
  food("कोका कोला", "कोका कोला", "Coca Cola", 20),
  food("स्प्राइट", "स्प्राइट", "Sprite", 20),
  food("थम्स अप", "थम्स अप", "Thums Up", 20),
  food("लिंबू सरबत", "नींबू शरबत", "Lemon Juice", 20),
  food("कोकम सरबत", "कोकम शरबत", "Kokum Sharbat", 25),
  food("जलजीरा", "जलजीरा", "Jaljeera", 20),
  food("ताक", "छाछ", "Buttermilk", 15),
  food("गोड लस्सी", "मीठी लस्सी", "Sweet Lassi", 40),
  food("मसाला दूध", "मसाला दूध", "Masala Milk", 35),
  food("दही", "दही", "Curd", 20),
  food("श्रीखंड", "श्रीखंड", "Shrikhand", 50),
  food("बदाम मिल्कशेक", "बादाम मिल्कशेक", "Badam Milkshake", 60)
];

const el = id => document.getElementById(id);
let cart = [];
let L = 0;

days.forEach((d, i) => el("amDay").add(new Option(d[0], i)));
el("amDay").value = (new Date().getDay() + 6) % 7;

function render() {
  el("amTitle").textContent = text.title[L];
  el("amCartTitle").textContent = text.cart[L];
  el("amTotalLabel").textContent = text.total[L];
  el("amOrder").textContent = text.order[L];
  [...el("amDay").options].forEach((o, i) => o.text = days[i][L]);

  el("amItems").innerHTML = "";
  [...menu[el("amDay").value], ...drinks].forEach(item => {
    const box = document.createElement("div");
    box.className = item.nonveg ? "am-item nonveg" : "am-item";
    box.innerHTML = `<h3>${item.nonveg ? "🔴" : "🟢"} ${item.name[L]}</h3>
      <p>₹${item.price}</p>
      <button type="button" class="am-btn">${text.add[L]}</button>`;
    box.querySelector("button").onclick = () => { cart.push(item); render(); };
    el("amItems").appendChild(box);
  });

  el("amCart").innerHTML = "";
  cart.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name[L]} - ₹${item.price}</span>
      <button type="button">✕</button>`;
    li.querySelector("button").onclick = () => { cart.splice(i, 1); render(); };
    el("amCart").appendChild(li);
  });

  el("amTotal").textContent = cart.reduce((sum, x) => sum + x.price, 0);
  el("amOrder").disabled = cart.length === 0;
}

el("amLang").onchange = () => { L = Number(el("amLang").value); render(); };
el("amDay").onchange = () => { cart = []; render(); };

el("amOrder").onclick = () => {
  el("amMsg").textContent = text.wait[L];
  el("amSummary").textContent = `${text.total[L]}: ₹${el("amTotal").textContent}`;
  el("amPopup").showModal();
  cart = [];
  render();
};

el("amClose").onclick = () => el("amPopup").close();

render();