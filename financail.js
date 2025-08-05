document.addEventListener('DOMContentLoaded', function() {
  setTimeout(initializeDashboard, 1000);
  setupEventListeners();
});

function initializeDashboard() {
  animateValue('.balance-card .amount', 0, 32872.99, 2000);
  animateStatsBars();
  updateHeaderDate();
  simulateLiveTransactions();
}

function setupEventListeners() {
  // Card click effects
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('click', function() {
      this.classList.toggle('active');
    });
  });
}
function animateValue(selector, start, end, duration) {
  const element = document.querySelector(selector);
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = progress * (end - start) + start;
    element.textContent = '$' + value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}
function animateStatsBars() {
  const bars = document.querySelectorAll('.bar');
  bars.forEach(bar => {
    const targetHeight = bar.style.height;
    bar.style.height = '0%';
    setTimeout(() => {
      bar.style.height = targetHeight;
    }, 500);
  });
}
function updateHeaderDate() {
  const header = document.querySelector('.header');
  const dateElement = document.createElement('p');
  dateElement.className = 'current-date';
  dateElement.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  header.appendChild(dateElement);
}
function simulateLiveTransactions() {
  setInterval(() => {
    const transactions = [
      { name: 'Amazon', date: '9 Mar 2025', amount: -89.99, status: 'success' },
      { name: 'Salary', date: '9 Mar 2025', amount: 4200.00, status: 'success' },
      { name: 'Electric Bill', date: '10 Mar 2025', amount: -120.50, status: 'pending' }
    ];
    const randomTransaction = transactions[Math.floor(Math.random() * transactions.length)];
    addTransactionToTable(randomTransaction);
  }, 10000); 
}
function addTransactionToTable(transaction) {
  const tbody = document.querySelector('.transactions-card tbody');
  const row = document.createElement('tr');
  
  row.innerHTML = `
    <td>${transaction.name}</td>
    <td>${transaction.date}</td>
    <td>${transaction.amount > 0 ? '+' : ''}$${Math.abs(transaction.amount).toFixed(2)}</td>
    <td class="${transaction.status}">${transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}</td>
  `;
  row.classList.add('new-transaction');
  tbody.insertBefore(row, tbody.firstChild);
  setTimeout(() => {
    row.classList.remove('new-transaction');
  }, 1000);
  if (tbody.children.length > 5) {
    tbody.removeChild(tbody.lastChild);
  }
  updateBalance(transaction.amount);
}
function updateBalance(amount) {
  const balanceElement = document.querySelector('.balance-card .amount');
  const currentBalance = parseFloat(balanceElement.textContent.replace(/[^0-9.-]+/g, ''));
  const newBalance = currentBalance + amount;
  balanceElement.style.transform = 'scale(1.1)';
  balanceElement.style.color = amount > 0 ? '#27ae60' : '#e74c3c';
  setTimeout(() => {
    balanceElement.style.transform = 'scale(1)';
    balanceElement.textContent = '$' + newBalance.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }, 300);
}
function animateStatsBars() {
  const bars = document.querySelectorAll('.bar');
  bars.forEach(bar => {
    bar.style.height = '0%';
    setTimeout(() => {
      bar.style.height = bar.style.getPropertyValue('--final-height');
      bar.style.animation = 'grow 1s ease-out forwards';
    }, 500);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const scheduleList = document.querySelector(".schedule-list");
  const addScheduleBtn = document.createElement("button");
  addScheduleBtn.textContent = "Add Payment";
  addScheduleBtn.className = "add-schedule-btn";
  document.querySelector(".schedule-card").appendChild(addScheduleBtn);

  addScheduleBtn.addEventListener("click", () => {
    const name = prompt("Enter Payment Name:");
    const date = prompt("Enter Date (e.g., 20 Mar 2025):");
    const amount = prompt("Enter Amount (e.g., $50.00):");

    if (name && date && amount) {
      const newItem = document.createElement("li");

      newItem.innerHTML = `
        <span class="icon">🆕</span>
        <div>
          <strong>${name}</strong>
          <div class="schedule-date">${date}</div>
        </div>
        <span class="amount">${amount}</span>
      `;

      scheduleList.appendChild(newItem);
      alert("New payment added successfully!");
    } else {
      alert("Please fill all fields!");
    }
  });
});

 const tenants = [
      { 
        id: 1,
        name: "Ronald Richards", 
        phone: "+1 (888) 888-8888", 
        properties: 5, 
        unit: 10, 
        lease: "Multi manual", 
        status: "Active",
        type: "Residential",
        propertyId: 1,
        email: "ronald@example.com",
        moveInDate: "2022-05-15",
        image: "user/13.jpg" 
      },
      { 
        id: 2,
        name: "Leslie Alexander", 
        phone: "+1 (888) 777-7777", 
        properties: 3, 
        unit: 5, 
        lease: "Single", 
        status: "Active",
        type: "Commercial",
        propertyId: 2,
        email: "leslie@example.com",
        moveInDate: "2023-01-10",
        image: "user/9.jpg" 
      },
      { 
        id: 3,
        name: "Darlene Robertson", 
        phone: "+1 (888) 666-6666", 
        properties: 2, 
        unit: 8, 
        lease: "Annual", 
        status: "Pending",
        type: "Residential",
        propertyId: 1,
        email: "darlene@example.com",
        moveInDate: "2023-03-22",
        image: "user/8.jpg" 
      },
      { 
        id: 4,
        name: "Jenny Wilson", 
        phone: "+1 (888) 555-5555", 
        properties: 1, 
        unit: 3, 
        lease: "Multi manual", 
        status: "Active",
        type: "Residential",
        propertyId: 3,
        email: "jenny@example.com",
        moveInDate: "2022-11-30",
        image: "user/11.jpg" 
      },
      { 
        id: 5,
        name: "Arlene McCoy", 
        phone: "+1 (888) 444-4444", 
        properties: 4, 
        unit: 7, 
        lease: "Single", 
        status: "Expired",
        type: "Commercial",
        propertyId: 2,
        email: "arlene@example.com",
        moveInDate: "2021-09-15",
        image: "user/12.jpg" 
      },
      { 
        id: 6,
        name: "Esther Howard", 
        phone: "+1 (888) 333-3333", 
        properties: 2, 
        unit: 12, 
        lease: "Annual", 
        status: "Active",
        type: "Residential",
        propertyId: 1,
        email: "esther@example.com",
        moveInDate: "2023-02-18",
        image: "user/10.jpg" 
      }
    ];

    const tenantGrid = document.getElementById('tenantGrid');
    const searchInput = document.getElementById('searchInput');
    const tenantTypeFilter = document.getElementById('tenantTypeFilter');
    const propertyFilter = document.getElementById('propertyFilter');
    const leaseFilter = document.getElementById('leaseFilter');
    const statusFilter = document.getElementById('statusFilter');

    function renderTenants(data) {
      tenantGrid.innerHTML = '';
      
      if (data.length === 0) {
        tenantGrid.innerHTML = `
          <div class="no-results">
            <i class="fas fa-search" style="font-size: 24px; margin-bottom: 10px;"></i>
            <p>No tenants found matching your criteria</p>
          </div>
        `;
        return;
      }
      
      data.forEach(t => {
        tenantGrid.innerHTML += `
          <div class="card" data-id="${t.id}">
            <img src="${t.image}" alt="${t.name}" />
            <h3>${t.name}</h3>
            <p><i class="fas fa-phone"></i> ${t.phone}</p>
            <p><i class="fas fa-envelope"></i> ${t.email}</p>
            <div class="property-info">
              <span><i class="fas fa-building"></i> ${t.properties}</span>
              <span><i class="fas fa-door-open"></i> ${t.unit}</span>
            </div>
            <p><strong>Lease:</strong> ${t.lease}</p>
            <p><strong>Status:</strong> <span class="status-${t.status.toLowerCase()}">${t.status}</span></p>
            <div class="btn-container">
              <button class="btn btn-message" onclick="messageTenant(${t.id})">
                <i class="fas fa-comment-dots"></i> Message
              </button>
              <button class="btn btn-view" onclick="viewProfile(${t.id})">
                <i class="fas fa-user"></i> Profile
              </button>
            </div>
          </div>
        `;
      });
    }

    function filterTenants() {
      const searchValue = searchInput.value.toLowerCase();
      const tenantTypeValue = tenantTypeFilter.value;
      const propertyValue = propertyFilter.value;
      const leaseValue = leaseFilter.value;
      const statusValue = statusFilter.value;
      
      const filtered = tenants.filter(t => {
        return (t.name.toLowerCase().includes(searchValue) || 
                t.phone.includes(searchValue) ||
                t.email.toLowerCase().includes(searchValue)) &&
               (tenantTypeValue === '' || t.type === tenantTypeValue) &&
               (propertyValue === '' || t.propertyId.toString() === propertyValue) &&
               (leaseValue === '' || t.lease === leaseValue) &&
               (statusValue === '' || t.status === statusValue);
      });
      
      renderTenants(filtered);
    }

    function messageTenant(id) {
      const tenant = tenants.find(t => t.id === id);
      alert(`Opening messaging for ${tenant.name}\nPhone: ${tenant.phone}\nEmail: ${tenant.email}`);
    }

    function viewProfile(id) {
      const tenant = tenants.find(t => t.id === id);
      alert(`Viewing profile for ${tenant.name}\nProperty: ${tenant.properties}\nUnit: ${tenant.unit}\nLease: ${tenant.lease}\nStatus: ${tenant.status}`);
    
    }
    searchInput.addEventListener('input', filterTenants);
    tenantTypeFilter.addEventListener('change', filterTenants);
    propertyFilter.addEventListener('change', filterTenants);
    leaseFilter.addEventListener('change', filterTenants);
    statusFilter.addEventListener('change', filterTenants);

    renderTenants(tenants);
        let products = JSON.parse(localStorage.getItem('products')) || [];
        let currentProductId = null;
        let productToDelete = null;
        
        // ធាតុ DOM
        const productForm = document.getElementById('productForm');
        const productTableBody = document.getElementById('productTableBody');
        const searchInpu = document.getElementById('searchInput');
        const resetBtn = document.getElementById('resetBtn');
        const modal = document.getElementById('confirmModal');
        const closeModal = document.getElementsByClassName('close')[0];
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');

        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const product = {
                id: currentProductId || Date.now().toString(),
                name: document.getElementById('productName').value,
                category: document.getElementById('productCategory').value,
                price: parseFloat(document.getElementById('productPrice').value),
                quantity: parseInt(document.getElementById('productQuantity').value),
                description: document.getElementById('productDescription').value
            };
            
            if (currentProductId) {
                const index = products.findIndex(p => p.id === currentProductId);
                products[index] = product;
            } else {
                products.push(product);
            }
            
            saveProducts();
            renderProductTable();
            resetForm();
        });
        resetBtn.addEventListener('click', resetForm);
        searchInpu.addEventListener('input', function() {
            renderProductTable(this.value.toLowerCase());
        });
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
        
        confirmDeleteBtn.addEventListener('click', function() {
            if (productToDelete) {
                deleteProduct(productToDelete);
                productToDelete = null;
                modal.style.display = 'none';
            }
        });
        
        cancelDeleteBtn.addEventListener('click', function() {
            productToDelete = null;
            modal.style.display = 'none';
        });
      
        function saveProducts() {
            localStorage.setItem('products', JSON.stringify(products));
        }
        function renderProductTable(filter = '') {
            productTableBody.innerHTML = '';
            
            const filteredProducts = filter 
                ? products.filter(p => 
                    p.name.toLowerCase().includes(filter) || 
                    p.category.toLowerCase().includes(filter))
                : products;
            
            if (filteredProducts.length === 0) {
                const row = document.createElement('tr');
                row.innerHTML = `<td colspan="6" style="text-align: center;">មិនមានផលិតផលណាមួយទេ</td>`;
                productTableBody.appendChild(row);
                return;
            }
            
            filteredProducts.forEach((product, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${product.name}</td>
                    <td>${product.category}</td>
                    <td>$${product.price.toFixed(2)}</td>
                    <td>${product.quantity}</td>
                    <td class="action-buttons">
                        <button class="edit-btn" onclick="editProduct('${product.id}')">កែសម្រួល</button>
                        <button class="delete-btn" onclick="showDeleteModal('${product.id}')">លុប</button>
                    </td>
                `;
                productTableBody.appendChild(row);
            });
        }
        window.editProduct = function(id) {
            const product = products.find(p => p.id === id);
            if (product) {
                currentProductId = product.id;
                document.getElementById('productName').value = product.name;
                document.getElementById('productCategory').value = product.category;
                document.getElementById('productPrice').value = product.price;
                document.getElementById('productQuantity').value = product.quantity;
                document.getElementById('productDescription').value = product.description;
                
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };
        window.showDeleteModal = function(id) {
            productToDelete = id;
            modal.style.display = 'block';
        };
        function deleteProduct(id) {
            products = products.filter(p => p.id !== id);
            saveProducts();
            renderProductTable();
            if (currentProductId === id) {
                resetForm();
            }
        }

        function resetForm() {
            currentProductId = null;
            productForm.reset();
        }
        renderProductTable();

        // ------------------------------
const orderForm1 = document.getElementById("orderForm1");
const orderTableBody = document.querySelector("#orderTable tbody");
const grandTotalSpan = document.getElementById("grandTotal");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

orderForm1.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("productName").value;
  const price = parseFloat(document.getElementById("productPrice").value);
  const qty = parseInt(document.getElementById("productQty").value);
  const total = price * qty;

  orders.push({ name, price, qty, total });
  saveOrders();
  renderTable();
  orderForm.reset();
});

function renderTable() {
  orderTableBody.innerHTML = "";
  let grandTotal = 0;

  orders.forEach((order, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${order.name}</td>
      <td>$${order.price.toFixed(2)}</td>
      <td>${order.qty}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td><button onclick="removeOrder(${index})">Delete</button></td>
    `;

    orderTableBody.appendChild(row);
    grandTotal += order.total;
  });

  grandTotalSpan.textContent = grandTotal.toFixed(2);
}

function removeOrder(index) {
  orders.splice(index, 1);
  saveOrders();
  renderTable();
}

function saveOrders() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

// Export to CSV
function exportToCSV() {
  if (orders.length === 0) {
    alert("No orders to export!");
    return;
  }

  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Product,Price,Quantity,Total\n";

  orders.forEach(order => {
    const row = `${order.name},${order.price},${order.qty},${order.total}`;
    csvContent += row + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "orders.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
renderTable();

// ===----------------------------
function myorder(){
  const notti1= document.getElementById('notti1');
  notti1.classList.toggle('myorder');
}
function Notification(){
  const Notification= document.getElementById('Notification');
  Notification.classList.toggle('myorder');
}
function User(){
  const User= document.getElementById('User');
  User.classList.toggle('myorder');
}
function notti(){
  const manu= document.getElementById('manu');
  manu.classList.toggle('myorder');

}


  const checkbox = document.getElementById('alwaysChecked');
  checkbox.addEventListener('click', function(e) {
    e.preventDefault(); 
    checkbox.checked = true; 
  });
