const balance = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const category = document.getElementById('category');
const themeToggle = document.getElementById('themeToggle');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

form.addEventListener('submit', addTransaction);
themeToggle.addEventListener('click', toggleTheme);

function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value,
    category: category.value
  };

  transactions.push(transaction);
  updateLocalStorage();
  init();

  text.value = '';
  amount.value = '';
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  init();
}

function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts.filter(a => a > 0).reduce((acc, item) => acc + item, 0);
  const expense = amounts.filter(a => a < 0).reduce((acc, item) => acc + item, 0);

  balance.innerText = `₹${total}`;
  incomeEl.innerText = `₹${income}`;
  expenseEl.innerText = `₹${Math.abs(expense)}`;
}

function addTransactionDOM(t) {
  const sign = t.amount < 0 ? '-' : '+';
  const item = document.createElement('li');

  item.classList.add(t.amount < 0 ? 'minus' : 'plus');

  // ✅ FIX: backticks used instead of single quotes
  item.innerHTML = `
    <span>${t.text} (${t.category})</span>
    <span>${sign}₹${Math.abs(t.amount)}</span>
    <button class="delete-btn" onclick="removeTransaction(${t.id})">✖</button>
  `;

  list.appendChild(item);
}

function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function toggleTheme() {
  document.body.classList.toggle('dark');
}

let chart;

function updateChart() {
  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById('chart'), {
    type: 'doughnut',
    data: {
      labels: ['Income', 'Expense'],
      datasets: [{
        data: [income, expense],
        backgroundColor: ['#22c55e', '#ef4444']
      }]
    }
  });
}

function init() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues();
  updateChart();
}

init()