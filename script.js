// --- LocalStorage helpers ---
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// --- Customers ---
const customerForm = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");

if (customerForm) {
  customerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const acc = document.getElementById("custAcc").value.trim();
    const bal = parseFloat(document.getElementById("custBal").value);

    const customers = getData("customers");
    const exists = customers.find(c => c.acc === acc);
    if (exists) return alert("Account number already exists!");

    customers.push({ id: Date.now(), name, acc, bal });
    setData("customers", customers);

    alert("Customer added successfully!");
    customerForm.reset();
    displayCustomers();
  });
}

function displayCustomers() {
  if (!customerTable) return;
  const customers = getData("customers");
  let html = `<tr><th>Name</th><th>Account No.</th><th>Balance</th></tr>`;
  customers.forEach(c => {
    html += `<tr><td>${c.name}</td><td>${c.acc}</td><td>${c.bal}</td></tr>`;
  });
  customerTable.innerHTML = html;
}
displayCustomers();

// --- Transactions ---
const transactionForm = document.getElementById("transactionForm");
const transactionTable = document.getElementById("transactionTable");

if (transactionForm) {
  const selectCustomer = document.getElementById("selectCustomer");

  function populateCustomers() {
    const customers = getData("customers");
    selectCustomer.innerHTML = `<option value="">Select Customer</option>`;
    customers.forEach(c => {
      selectCustomer.innerHTML += `<option value="${c.acc}">${c.name} (${c.acc})</option>`;
    });
  }
  populateCustomers();

  transactionForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const acc = selectCustomer.value;
    const amt = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    let customers = getData("customers");
    const customer = customers.find(c => c.acc === acc);

    if (!customer) return alert("Invalid account.");
    if (amt <= 0) return alert("Enter valid amount.");

    if (type === "Deposit") {
      customer.bal += amt;
    } else if (type === "Withdraw") {
      if (amt > customer.bal) return alert("Insufficient balance!");
      customer.bal -= amt;
    }

    setData("customers", customers);

    const transactions = getData("transactions");
    transactions.push({
      id: Date.now(),
      acc,
      type,
      amt,
      date: new Date().toLocaleString()
    });
    setData("transactions", transactions);

    alert(`${type} successful!`);
    transactionForm.reset();
    displayTransactions();
  });
}

function displayTransactions() {
  if (!transactionTable) return;
  const transactions = getData("transactions");
  let html = `<tr><th>Account</th><th>Type</th><th>Amount</th><th>Date</th></tr>`;
  transactions.forEach(t => {
    html += `<tr><td>${t.acc}</td><td>${t.type}</td><td>${t.amt}</td><td>${t.date}</td></tr>`;
  });
  transactionTable.innerHTML = html;
}
displayTransactions();
