// Developed by Pandurang
// Order: English, Hindi, Marathi
const T = {
  title: ["Order Now", "अभी ऑर्डर करें", "आता ऑर्डर करा"],
  search: ["Search items", "आइटम खोजें", "पदार्थ शोधा"],
  cart: ["Your cart", "आपका कार्ट", "तुमचे कार्ट"],
  total: ["Total", "कुल", "एकूण"],
  add: ["Add to cart", "कार्ट में डालें", "कार्टमध्ये टाका"],
  empty: [
    "Your cart is empty.",
    "आपका कार्ट खाली है।",
    "तुमचे कार्ट रिकामे आहे.",
  ],
  none: [
    "No items found.",
    "कोई आइटम नहीं मिला।",
    "कोणताही पदार्थ सापडला नाही.",
  ],
  address: ["Delivery address", "डिलीवरी का पता", "डिलिव्हरीचा पत्ता"],
  name: ["Full name", "पूरा नाम", "पूर्ण नाव"],
  mobile: ["Mobile number", "मोबाइल नंबर", "मोबाईल नंबर"],
  house: ["House / flat number", "मकान / फ्लैट नंबर", "घर / फ्लॅट नंबर"],
  street: ["Street name", "गली का नाम", "गल्लीचे नाव"],
  road: ["Road name", "सड़क का नाम", "रस्त्याचे नाव"],
  landmark: ["Landmark", "पास की पहचान", "जवळची खूण"],
  city: ["City / village", "शहर / गाँव", "शहर / गाव"],
  tehsil: ["Tehsil", "तहसील", "तालुका"],
  district: ["District", "ज़िला", "जिल्हा"],
  state: ["State", "राज्य", "राज्य"],
  pin: ["PIN code", "पिन कोड", "पिन कोड"],
  payment: ["Payment method", "भुगतान का तरीका", "पेमेंट पद्धत"],
  cod: ["Cash on delivery", "डिलीवरी पर नकद", "डिलिव्हरीवेळी रोख"],
  upi: ["UPI", "यूपीआई", "यूपीआय"],
  card: [
    "Debit / credit card",
    "डेबिट / क्रेडिट कार्ड",
    "डेबिट / क्रेडिट कार्ड",
  ],
  net: ["Net banking", "नेट बैंकिंग", "नेट बँकिंग"],
  place: ["Place order", "ऑर्डर करें", "ऑर्डर द्या"],
  first: [
    "Add at least one item.",
    "कम से कम एक आइटम जोड़ें।",
    "किमान एक पदार्थ निवडा.",
  ],
  done: [
    "Thank you! Your order is placed.",
    "धन्यवाद! आपका ऑर्डर हो गया।",
    "धन्यवाद! तुमची ऑर्डर नोंदवली.",
  ],
};
const cats = [
  ["All", "सभी", "सर्व"],
  ["Food", "खाना", "खाद्यपदार्थ"],
  ["Cold drinks", "कोल्ड ड्रिंक्स", "थंड पेये"],
  ["Milk products", "दूध उत्पाद", "दुग्धजन्य पदार्थ"],
];
// English|Hindi|Marathi|price
const data = [
  `Vada Pav|वड़ा पाव|वडा पाव|20;Samosa|समोसा|समोसा|20;Misal Pav|मिसल पाव|मिसळ पाव|80;Pav Bhaji|पाव भाजी|पाव भाजी|110;Poha|पोहा|पोहे|35;Upma|उपमा|उपमा|35;Sabudana Khichdi|साबूदाना खिचड़ी|साबुदाणा खिचडी|60;Idli Sambar|इडली सांभर|इडली सांबार|50;Medu Vada|मेदु वड़ा|मेदू वडा|60;Plain Dosa|सादा डोसा|साधा डोसा|70;Masala Dosa|मसाला डोसा|मसाला डोसा|90;Uttapam|उत्तपम|उत्तपा|85;Veg Sandwich|वेज सैंडविच|व्हेज सँडविच|60;Grilled Sandwich|ग्रिल्ड सैंडविच|ग्रिल्ड सँडविच|90;Veg Burger|वेज बर्गर|व्हेज बर्गर|80;Cheese Burger|चीज़ बर्गर|चीज बर्गर|110;Margherita Pizza|मार्गेरिटा पिज़्ज़ा|मार्गेरिटा पिझ्झा|180;Veg Pizza|वेज पिज़्ज़ा|व्हेज पिझ्झा|220;French Fries|फ्रेंच फ्राइज़|फ्रेंच फ्राईज|90;Veg Noodles|वेज नूडल्स|व्हेज नूडल्स|120;Fried Rice|फ्राइड राइस|फ्राइड राइस|130;Manchurian|मंचूरियन|मंचुरियन|130;Veg Biryani|वेज बिरयानी|व्हेज बिर्याणी|160;Paneer Biryani|पनीर बिरयानी|पनीर बिर्याणी|200;Dal Khichdi|दाल खिचड़ी|डाळ खिचडी|120;Veg Thali|वेज थाली|व्हेज थाळी|150;Paneer Butter Masala|पनीर बटर मसाला|पनीर बटर मसाला|210;Chole Bhature|छोले भटूरे|छोले भटुरे|120;Butter Naan|बटर नान|बटर नान|45;Gulab Jamun|गुलाब जामुन|गुलाब जाम|50`,
  `Coca-Cola|कोका-कोला|कोका-कोला|40;Pepsi|पेप्सी|पेप्सी|40;Sprite|स्प्राइट|स्प्राइट|40;Fanta|फैंटा|फँटा|40;Thums Up|थम्स अप|थम्स अप|40;Limca|लिम्का|लिम्का|40;Mango Drink|मैंगो ड्रिंक|मँगो ड्रिंक|35;Fresh Lime Soda|नींबू सोडा|लिंबू सोडा|50;Cold Coffee|कोल्ड कॉफ़ी|कोल्ड कॉफी|90;Water Bottle|पानी की बोतल|पाण्याची बाटली|20`,
  `Milk 1 L|दूध 1 लीटर|दूध 1 लिटर|60;Curd 500 g|दही 500 ग्राम|दही 500 ग्रॅम|45;Paneer 200 g|पनीर 200 ग्राम|पनीर 200 ग्रॅम|90;Butter 100 g|मक्खन 100 ग्राम|लोणी 100 ग्रॅम|60;Ghee 500 ml|घी 500 मिली|तूप 500 मिली|350;Cheese Slices|चीज़ स्लाइस|चीज स्लाइस|140;Buttermilk|छाछ|ताक|20;Sweet Lassi|मीठी लस्सी|गोड लस्सी|50;Shrikhand 250 g|श्रीखंड 250 ग्राम|श्रीखंड 250 ग्रॅम|80;Basundi 250 g|बासुंदी 250 ग्राम|बासुंदी 250 ग्रॅम|100`,
];

const items = data.flatMap((list, i) =>
  list.split(";").map((entry) => {
    const p = entry.split("|");
    return { cat: i + 1, names: p.slice(0, 3), price: Number(p[3]) };
  }),
);

const icons = (
  "🍔 🥟 🍲 🍛 🍚 🥣 🥘 🍘 🍩 🌯 🌯 🥞 🥪 🥪 🍔 🍔 🍕 🍕 🍟 🍜 🍚 🧆 🍛 🍛 🍲 🍱 🥘 🫓 🫓 🍮 " +
  "🥤 🥤 🥤 🥤 🥤 🥤 🥭 🍋 ☕ 💧 " +
  "🥛 🥣 🧀 🧈 🫙 🧀 🥛 🥛 🍨 🍮"
).split(" ");

// "Vada Pav" -> images/vada-pav.jpg
const picture = (id) => {
  const file = items[id].names[0].toLowerCase().replaceAll(" ", "-");
  return `<div class="pic">${icons[id]}
        <img src="images/${file}.jpg" alt="${items[id].names[L]}" onerror="this.remove()">
    </div>`;
};

const $ = (id) => document.getElementById(id);
const cart = {};
let L = 0,
  selected = 0;

function showMenu() {
  const q = $("search").value.trim().toLowerCase();
  $("filters").innerHTML = cats
    .map(
      (c, i) =>
        `<button type="button" class="${i === selected ? "active" : ""}" data-cat="${i}">${c[L]}</button>`,
    )
    .join("");
  $("menu").innerHTML =
    items
      .map((item, id) =>
        (!selected || item.cat === selected) &&
        item.names.join(" ").toLowerCase().includes(q)
          ? `<div class="item">${picture(id)}<strong>${item.names[L]}</strong><span>₹${item.price}</span>
               <button type="button" data-id="${id}" data-step="1">${T.add[L]}</button></div>`
          : "",
      )
      .join("") || `<p>${T.none[L]}</p>`;
}

function showCart() {
  let total = 0,
    count = 0;
  const btn = "width:34px;height:34px;padding:0;flex:none";

  $("cartItems").innerHTML =
    Object.entries(cart)
      .map(([id, qty]) => {
        const item = items[id];
        const amount = item.price * qty;
        total += amount;
        count += qty;
        return `<div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px dashed #ccc">
            <span style="flex:1">${item.names[L]}<br><small>₹${item.price} × ${qty}</small></span>
            <button type="button" style="${btn}" data-id="${id}" data-step="-1">−</button>
            <span style="width:24px;text-align:center">${qty}</span>
            <button type="button" style="${btn}" data-id="${id}" data-step="1">+</button>
            <b style="width:64px;text-align:right">₹${amount}</b>
        </div>`;
      })
      .join("") || `<p>${T.empty[L]}</p>`;

  $("total").textContent = total;
  $("count").textContent = count;

  if (checkout) {
    localStorage.setItem(
      "cardCart",
      JSON.stringify(
        Object.fromEntries(
          Object.entries(cart).map(([id, qty]) => [
            items[id].names[0],
            { price: items[id].price, qty },
          ]),
        ),
      ),
    );
  }
}

function setLanguage(value) {
  L = Number(value);
  document.documentElement.lang = ["en", "hi", "mr"][L];
  document
    .querySelectorAll("[data-t]")
    .forEach((el) => (el.textContent = T[el.dataset.t][L]));
  document.querySelectorAll("[data-ph]").forEach((el) => {
    el.placeholder = T[el.dataset.ph][L];
    el.setAttribute("aria-label", el.placeholder);
  });
  $("message").textContent = "";
  showMenu();
  showCart();
}

document.addEventListener("click", (e) => {
  const { cat, id, step } = e.target.dataset;
  if (cat) {
    selected = Number(cat);
    showMenu();
  }
  if (id) {
    cart[id] = (cart[id] || 0) + Number(step);
    if (cart[id] <= 0) delete cart[id];
    $("message").textContent = "";
    showCart();
  }
});

$("search").addEventListener("input", showMenu);
$("lang").addEventListener("change", (e) => setLanguage(e.target.value));

$("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!Object.keys(cart).length) {
    $("message").textContent = T.first[L];
    return;
  }
  const pay = T[new FormData(e.target).get("pay")][L];
  const amount = $("total").textContent;
  $("message").textContent = `${T.done[L]} ₹${amount} (${pay})`;
  Object.keys(cart).forEach((id) => delete cart[id]);
  e.target.reset();
  showCart();
});

const checkout = location.hash === "#checkout";

if (checkout) {
  const saved = JSON.parse(localStorage.getItem("cardCart") || "{}");
  Object.entries(saved).forEach(([name, v]) => {
    const id =
      items.push({ cat: 1, names: [name, name, name], price: v.price }) - 1;
    cart[id] = v.qty;
  });
  document.querySelector("main > section").hidden = true;
  document.querySelector("main").classList.add("only");
}

setLanguage($("lang").value);
