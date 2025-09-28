// Tab switching
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    tabContents.forEach(tc => tc.classList.remove("active"));
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Toggle expandable cards
document.querySelectorAll(".card.expandable").forEach(card => {
  const options = card.querySelector(".options");
  if (options) options.style.display = "none"; // hide by default
  card.addEventListener("click", () => {
    if (options) {
      options.style.display = options.style.display === "block" ? "none" : "block";
    }
  });
});

// Add registration times (00:00, 00:05, 00:10 ... 23:55)
const regGrid = document.getElementById("reg-grid");
for (let h = 0; h < 24; h++) {
  for (let m = 0; m < 60; m += 5) {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}`;
    regGrid.appendChild(btn);
  }
}

// Toggle extra map input
const customBtn = document.getElementById("custom-map-btn");
const customExtra = document.getElementById("custom-map-extra");
customBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  customExtra.style.display = customExtra.style.display === "block" ? "none" : "block";
});

// Add priority row
const addPriorityBtn = document.getElementById("add-priority");
const priorityContainer = document.getElementById("priority-container");

addPriorityBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const row = document.createElement("div");
  row.className = "priority-row";
  row.innerHTML = `
    <select>
      <option>VIP</option>
      <option>Streamer</option>
      <option>Player</option>
    </select>
  `;
  priorityContainer.appendChild(row);
});