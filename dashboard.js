// ---------- LOGIN CHECK ----------
const username = localStorage.getItem("username");

if (!username) {
  window.location.href = "index.html"; // send back to login
} else {
  document.addEventListener("DOMContentLoaded", () => {
    const userSpan = document.getElementById("welcome-user");
    if (userSpan) userSpan.textContent = `Hi, ${username} 👋`;
    updateChartsFromProducts(); // ✅ Load charts dynamically
  });
}

// SIDEBAR TOGGLE
let sidebarOpen = false;
const sidebar = document.getElementById("sidebar");

function openSidebar() {
  if (!sidebarOpen) {
    sidebar.classList.add("sidebar-responsive");
    sidebarOpen = true;
  }
}

function closeSidebar() {
  if (sidebarOpen) {
    sidebar.classList.remove("sidebar-responsive");
    sidebarOpen = false;
  }
}

// ---------- CHART FUNCTIONS ----------

// ✅ New function: Update charts dynamically from saved products
function updateChartsFromProducts() {
  const storedProducts = JSON.parse(localStorage.getItem("products")) || [];

  // Prepare chart data
  const names = storedProducts.map((p) => p.name);
  const stocks = storedProducts.map((p) => parseInt(p.stock) || 0);

  // If no products exist, use demo data
  const categories = names.length ? names : ["Laptop", "Phone", "Monitor", "Headphones", "Camera"];
  const stockData = stocks.length ? stocks : [10, 8, 6, 4, 2];

  // ---------- BAR CHART ----------
  const barChartOptions = {
    series: [{ data: stockData, name: "Products" }],
    chart: {
      type: "bar",
      background: "transparent",
      height: 350,
      toolbar: { show: false },
    },
    colors: ["#2962ff", "#d50000", "#2e7d32", "#ff6d00", "#583cb3"],
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 4,
        horizontal: false,
        columnWidth: "40%",
      },
    },
    dataLabels: { enabled: false },
    grid: {
      borderColor: "#55596e",
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: true } },
    },
    legend: {
      labels: { colors: "#f5f7ff" },
      show: true,
      position: "top",
    },
    stroke: { colors: ["transparent"], show: true, width: 2 },
    tooltip: { shared: true, intersect: false, theme: "dark" },
    xaxis: {
      categories: categories,
      title: { style: { color: "#f5f7ff" } },
      axisBorder: { show: true, color: "#55596e" },
      axisTicks: { show: true, color: "#55596e" },
      labels: { style: { colors: "#f5f7ff" } },
    },
    yaxis: {
      title: { text: "Stock", style: { color: "#f5f7ff" } },
      axisBorder: { color: "#55596e", show: true },
      axisTicks: { color: "#55596e", show: true },
      labels: { style: { colors: "#f5f7ff" } },
    },
  };

  document.querySelector("#bar-chart").innerHTML = "";
  const barChart = new ApexCharts(document.querySelector("#bar-chart"), barChartOptions);
  barChart.render();

  // ---------- AREA CHART ----------
const areaChartOptions = {
  series: [
    {
      name: 'Purchase Orders',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      name: 'Sales Orders',
      data: [11, 32, 45, 32, 34, 52, 41],
    },
  ],
  chart: {
    type: 'area',
    background: 'transparent',
    height: 350,
    stacked: false,
    toolbar: { show: false },
  },
  colors: ['#00ab57', '#d50000'],
  // ✅ Keep months instead of product names
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  dataLabels: { enabled: false },
  fill: {
    gradient: {
      opacityFrom: 0.4,
      opacityTo: 0.1,
      shadeIntensity: 1,
      stops: [0, 100],
      type: 'vertical',
    },
    type: 'gradient',
  },
  grid: {
    borderColor: '#55596e',
    yaxis: { lines: { show: true } },
    xaxis: { lines: { show: true } },
  },
  legend: {
    labels: { colors: '#f5f7ff' },
    show: true,
    position: 'top',
  },
  markers: {
    size: 6,
    strokeColors: '#1b2635',
    strokeWidth: 3,
  },
  stroke: { curve: 'smooth' },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], // ✅ added explicitly
    axisBorder: { color: '#55596e', show: true },
    axisTicks: { color: '#55596e', show: true },
    labels: {
      offsetY: 5,
      style: { colors: '#f5f7ff' },
    },
  },
  yaxis: [
    {
      title: {
        text: 'Purchase Orders',
        style: { color: '#f5f7ff' },
      },
      labels: { style: { colors: ['#f5f7ff'] } },
    },
    {
      opposite: true,
      title: {
        text: 'Sales Orders',
        style: { color: '#f5f7ff' },
      },
      labels: { style: { colors: ['#f5f7ff'] } },
    },
  ],
  tooltip: { shared: true, intersect: false, theme: 'dark' },
};

const areaChart = new ApexCharts(
  document.querySelector('#area-chart'),
  areaChartOptions
);
areaChart.render();
}

// ---------- ACCOUNT MENU ----------
document.getElementById("account-btn").addEventListener("click", function () {
  const dropdown = document.getElementById("account-dropdown");
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
});

window.addEventListener("click", function (event) {
  if (!event.target.matches("#account-btn")) {
    document.getElementById("account-dropdown").style.display = "none";
  }
});

function viewProfile() {
  alert("Profile page coming soon!");
}

function openSettings() {
  alert("Settings page coming soon!");
}

function openHelp() {
  alert("Help section coming soon!");
}

function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}


// 🧠 AI Assistant Chat Logic
const chatToggle = document.getElementById("chatToggle");
const aiChat = document.getElementById("aiAssistant");
const closeChat = document.getElementById("closeChat");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

chatToggle.addEventListener("click", () => aiChat.style.display = "flex");
closeChat.addEventListener("click", () => aiChat.style.display = "none");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  // Display user message
  chatMessages.innerHTML += `<div class="user-msg">${text}</div>`;
  userInput.value = "";

  // Create typing indicator
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("bot-msg", "typing");
  typingDiv.innerHTML = `<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>`;
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate AI response after delay
  setTimeout(() => {
    typingDiv.remove(); // remove typing dots
    const reply = getAIResponse(text);
    chatMessages.innerHTML += `<div class="bot-msg">${reply}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000 + Math.random() * 1000); // 1-2 seconds delay

}

function getAIResponse(input) {
  input = input.toLowerCase();

  // ✅ Basic AI Responses (later connected to real data)
  if (input.includes("hello") || input.includes("hi")) return "Hey Neha 👋! How can I help you today?";
  if (input.includes("stock")) return "You can check low stock in your Products section 📦.";
  if (input.includes("sales")) return "Your sales graph is updated in real-time on the dashboard 📊.";
  if (input.includes("predict")) return "I'm working on predicting next month's sales trend 📈.";
  if (input.includes("product")) return "You can add, edit, or delete products easily from the Products tab 🛒.";
  
  return "Hmm 🤔 I didn't get that. Try asking about 'sales', 'stock', or 'prediction'.";
}
