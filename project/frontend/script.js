let totalIncome = 0;
let totalExpense = 0;

const pieCtx = document.getElementById('financeChart').getContext('2d');
// dark theme
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.innerText = "☀️";
    } else {
        themeToggle.innerText = "🌙";
    }
});

const financeChart = new Chart(pieCtx, {
    type: 'pie',
    data: {
        labels: ['Income', 'Expenses'],
        datasets: [{
            data: [0, 0],
            backgroundColor: ['#2ecc71', '#e74c3c']
        }]
    }
});

function addTransaction() {

    const title = document.getElementById('title').value.trim();
    const amount = Number(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (!title || amount <= 0) return alert("Invalid Input");

    fetch("http://localhost:5000/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, amount, type })
    })
    .then(res => res.json())
    .then(() => {
        clearFields();
        loadTransactions();
    })
    .catch(err => console.error(err));
}

function clearFields() {
    document.getElementById('title').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('type').value = 'income';
}


function loadTransactions() {

    fetch("http://localhost:5000/api/transactions")
        .then(res => res.json())
        .then(data => {

            const table = document.getElementById('transactions');
            table.innerHTML = "";

            totalIncome = 0;
            totalExpense = 0;

            data.forEach(t => {

                table.innerHTML += `
                    <tr>
                        <td>${t.title}</td>
                        <td>${t.type}</td>
                        <td>₹${t.amount}</td>
                        <td>${t.date ? new Date(t.date).toLocaleDateString() : ""}</td>
                    </tr>
                `;

                if (t.type === "income") totalIncome += t.amount;
                else totalExpense += t.amount;
            });

            updateSummary();
        });
}


function updateSummary() {

    document.getElementById('income').innerText = `₹${totalIncome}`;
    document.getElementById('expense').innerText = `₹${totalExpense}`;
    document.getElementById('balance').innerText = `₹${totalIncome - totalExpense}`;

    financeChart.data.datasets[0].data = [totalIncome, totalExpense];
    financeChart.update();
}


window.onload = loadTransactions;
