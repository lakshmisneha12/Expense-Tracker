const form = document.getElementById("expense-form");
const list = document.getElementById("expense-list");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const ctx = document.getElementById("expenseChart").getContext("2d");

let chart;

// Add Expense
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  const expense = {
    id: Date.now(),
    title,
    amount: Number(amount),
    category
  };

  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  form.reset();
  renderExpenses();
  renderChart();
});

// Render Expense List
function renderExpenses() {
  list.innerHTML = "";

  expenses.forEach(exp => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${exp.title} (${exp.category}) - ₹${exp.amount}</span>
      <span class="delete" onclick="deleteExpense(${exp.id})">✖</span>
    `;

    list.appendChild(li);
  });
}

// Delete Expense
function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
  renderChart();
}

// Render Chart
function renderChart() {
  const categories = {};
  
  expenses.forEach(exp => {
    categories[exp.category] =
      (categories[exp.category] || 0) + exp.amount;
  });

  const data = {
    labels: Object.keys(categories),
    datasets: [{
      data: Object.values(categories),
    }]
  };

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data,
  });
}

// Initial Load
renderExpenses();
renderChart();
