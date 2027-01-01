// Load header and footer
function loadPart(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    })
    .catch(error => console.log(error));
}

loadPart("header", "common/header.html");
loadPart("footer", "common/footer.html");

// ---------- Search ----------
// Add your real plan and dish names here.
// name = shown in results, url = page to open, keys = extra search words
const siteItems = [
  { name: "Home", url: "index.html", keys: "मुख्यपृष्ठ होम" },
  { name: "Menu", url: "menu.html", keys: "food jevan मेनू जेवण" },
  { name: "Plans", url: "plan.html", keys: "price monthly प्लॅन" },
  { name: "Feedback", url: "feedback.html", keys: "review अभिप्राय" },
  { name: "Login", url: "login.html", keys: "account लॉगिन" },

  // Sample entries: change these
  { name: "Veg Thali", url: "menu.html", keys: "थाळी" },
  { name: "Poha", url: "menu.html", keys: "breakfast nashta पोहे" },
  { name: "Monthly Plan", url: "plan.html", keys: "mahina मासिक" },
  { name: "Weekly Plan", url: "plan.html", keys: "athavda साप्ताहिक" },
  { name: "Feedback", url: "feedback.html", keys: "review अभिप्राय" },
  { name: "Address", url: "feedback.html", keys: "contact संपर्क करा" }
];

// Events are attached to document, so they work even though header.html loads later
function showResults() {
  const input = document.getElementById("searchInput");
  const box = document.getElementById("searchResults");
  const text = input.value.trim().toLowerCase();
  box.innerHTML = "";
  if (!text) return;

  const matches = siteItems.filter(item =>
    (item.name + " " + item.keys).toLowerCase().includes(text));

  if (matches.length === 0) {
    box.innerHTML = '<div class="list-group-item">No results found</div>';
    return;
  }

  matches.forEach(item => {
    const link = document.createElement("a");
    link.className = "list-group-item list-group-item-action";
    link.href = item.url;
    link.textContent = item.name;
    box.appendChild(link);
  });
}

document.addEventListener("input", e => {
  if (e.target.id === "searchInput") showResults();
});

document.addEventListener("submit", e => {
  if (e.target.id === "searchForm") {
    e.preventDefault();
    showResults();
  }
});

document.addEventListener("click", e => {
  const box = document.getElementById("searchResults");
  if (box && !e.target.closest("#searchForm")) box.innerHTML = "";
});

document.addEventListener("keydown", e => {
  const box = document.getElementById("searchResults");
  if (box && e.key === "Escape") box.innerHTML = "";
});