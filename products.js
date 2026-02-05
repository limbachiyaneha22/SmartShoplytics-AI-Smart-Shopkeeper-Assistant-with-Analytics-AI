let products = [];
let editIndex = -1;
let selectedImage = "";

// Load products when page opens
window.onload = function () {
  const stored = localStorage.getItem("products");
  if (stored) {
    products = JSON.parse(stored);
    displayProducts();
    updateDashboardChart(); // Update chart when page loads
  }
};

// Save products to localStorage
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Display products in table
function displayProducts() {
  const table = document.getElementById("productTable");
  table.innerHTML = "";

  products.forEach((p, index) => {
    const row = `
      <tr>
        <td><img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/60'"></td>
        <td>${p.name}</td>
        <td>₹${p.price}</td>
        <td>${p.stock}</td>
        <td>
          <button class="edit-btn" onclick="editProduct(${index})">✏ Edit</button>
          <button class="delete-btn" onclick="deleteProduct(${index})">🗑 Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });

  saveProducts();
  updateDashboardChart(); // Update chart whenever products change
}

// Handle image upload
document.getElementById("imageFile").addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      selectedImage = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Add or Update product
document.getElementById("productForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const product = {
    name: document.getElementById("name").value,
    price: parseFloat(document.getElementById("price").value),
    stock: parseInt(document.getElementById("stock").value),
    image: selectedImage || "https://via.placeholder.com/60",
  };

  if (editIndex === -1) {
    products.push(product);
  } else {
    products[editIndex] = product;
    editIndex = -1;
    document.getElementById("formTitle").textContent = "Add New Product";
    document.getElementById("submitBtn").textContent = "Add Product";
  }

  displayProducts();
  this.reset();
  selectedImage = "";
});

// Edit product
function editProduct(index) {
  const product = products[index];
  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("stock").value = product.stock;
  editIndex = index;
  selectedImage = product.image;
  document.getElementById("formTitle").textContent = "Edit Product";
  document.getElementById("submitBtn").textContent = "Update Product";
}

// Delete product
function deleteProduct(index) {
  products.splice(index, 1);
  displayProducts();
}

// ---------------- UPDATE DASHBOARD CHART ----------------
function updateDashboardChart() {
  if (typeof barChart !== "undefined") {
    const names = products.map(p => p.name || 'Unnamed');
    const stocks = products.map(p => p.stock || 0);

    barChart.updateOptions({
      xaxis: { categories: names },
      series: [{ data: stocks }]
    });
  }
}
