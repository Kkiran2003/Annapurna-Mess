// Sample data. To add a page or a column, just edit this object.
const pages = {
  "Dashboard":      { color: "#ff6b6b" },
  "Members details": { color: "#ffb703", add: "Add member", cols: ["Name", "Phone", "Plan", "Joined"],
    rows: [["Rahul Patil", "9876500001", "Monthly Full", "2026-12-01"], ["Sneha Jadhav", "9876500002", "Monthly Lunch", "2026-12-10"]] },
  "Plans":          { color: "#4cd98b", add: "Add plan", cols: ["Plan", "Meals", "Price (₹)"],
    rows: [["Monthly Full", "60", "3000"], ["Monthly Lunch", "30", "1700"]] },
  "Token details":  { color: "#4dd4e8", add: "Add token", cols: ["Token no", "Member", "Meal", "Date"],
    rows: [["101", "Rahul Patil", "Lunch", "2026-12-31"]] },
  "Item Details":   { color: "#8ab4ff", add: "Add item", cols: ["Item", "Category", "Price (₹)"],
    rows: [["Chapati", "Bread", "10"], ["Dal Tadka", "Dal", "60"]] },
  "Menu details":   { color: "#c99bff", add: "Add menu", cols: ["Day", "Lunch", "Dinner"],
    rows: [["Thursday", "Chapati, Bhaji, Dal, Rice", "Pithla Bhakri"]] },
  "Billing":        { color: "#ff8fd0", add: "Add bill", cols: ["Member", "Amount (₹)", "Status", "Date"],
    rows: [["Rahul Patil", "3000", "Paid", "2026-12-01"], ["Sneha Jadhav", "1700", "Pending", "2026-12-10"]] },
  "Report":         { color: "#ff9f5a" }
};

const $ = (id) => document.getElementById(id);
let current = "Dashboard";

// Dashboard shows the members table, like your drawing
const dataPage = () => (current === "Dashboard" ? "Members details" : current);

const total = (status) => pages["Billing"].rows
  .filter((r) => r[2] === status)
  .reduce((sum, r) => sum + Number(r[1]), 0);

// Sidebar buttons
for (const name in pages) {
  const btn = document.createElement("button");
  btn.textContent = name;
  btn.style.setProperty("--c", pages[name].color);
  btn.onclick = () => { current = name; $("search").value = ""; render(); };
  $("nav").appendChild(btn);
}

function render() {
  const page = pages[dataPage()];

  document.querySelectorAll("#nav button").forEach((b) =>
    b.classList.toggle("active", b.textContent === current));
  document.documentElement.style.setProperty("--accent", pages[current].color);
  $("title").textContent = current;

  // Summary cards
  let cards = [];
  if (current === "Dashboard") {
    cards = [["Members", pages["Members details"].rows.length],
             ["Plans", pages["Plans"].rows.length],
             ["Tokens", pages["Token details"].rows.length]];
  } else if (current === "Report") {
    cards = [["Pending", "₹" + total("Pending")],
             ["Collected", "₹" + total("Paid")],
             ["Members", pages["Members details"].rows.length]];
  }
  $("cards").innerHTML = cards
    .map(([label, value]) => `<div class="card">${label}<strong>${value}</strong></div>`)
    .join("");

  // Report has no table
  const isReport = current === "Report";
  $("addBtn").hidden = $("search").hidden = isReport;
  document.querySelector(".table-box").hidden = isReport;
  if (!isReport) {
    $("addBtn").textContent = page.add;
    renderTable();
  }
}

function renderTable() {
  const page = pages[dataPage()];
  const text = $("search").value.toLowerCase();

  $("thead").innerHTML = "<tr>" + page.cols.map((c) => `<th>${c}</th>`).join("") + "<th></th></tr>";
  $("tbody").innerHTML = "";

  page.rows
    .filter((row) => row.join(" ").toLowerCase().includes(text))
    .forEach((row) => {
      const tr = $("tbody").insertRow();
      row.forEach((value) => (tr.insertCell().textContent = value));

      const del = document.createElement("button");
      del.textContent = "Delete";
      del.className = "delete";
      del.onclick = () => {
        // First click asks, second click deletes
        if (del.textContent === "Delete") return (del.textContent = "Confirm delete");
        page.rows.splice(page.rows.indexOf(row), 1);
        render();
      };
      tr.insertCell().appendChild(del);
    });
}

// Build the right input for each column
function makeField(col) {
  let options;
  if (col === "Status") options = ["Paid", "Pending"];
  if (col === "Meal") options = ["Breakfast", "Lunch", "Dinner"];
  if (col === "Member") options = pages["Members details"].rows.map((r) => r[0]);
  if (col === "Plan" && current !== "Plans") options = pages["Plans"].rows.map((r) => r[0]);

  const field = document.createElement(options ? "select" : "input");
  if (options) options.forEach((o) => field.add(new Option(o)));
  else if (col === "Date" || col === "Joined") field.type = "date";
  else if (/Price|Amount|Meals|Token/.test(col)) { field.type = "number"; field.min = 0; }
  field.required = true;

  const label = document.createElement("label");
  label.append(col, field);
  return label;
}

$("addBtn").onclick = () => {
  const page = pages[dataPage()];
  $("formTitle").textContent = page.add;
  $("fields").replaceChildren(...page.cols.map(makeField));
  $("dialog").showModal();
};

$("form").onsubmit = (e) => {
  e.preventDefault();
  const inputs = $("fields").querySelectorAll("input, select");
  pages[dataPage()].rows.push([...inputs].map((i) => i.value.trim()));
  $("dialog").close();
  render();
};

$("cancel").onclick = () => $("dialog").close();
$("search").oninput = renderTable;

render();