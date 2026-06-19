let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateUI() {

    let income = 0;
    let expense = 0;

    const list =
    document.getElementById("transactionList");

    list.innerHTML = "";

    transactions.forEach((item,index) => {

        if(item.type === "income"){
            income += item.amount;
        } else {
            expense += item.amount;
        }

        list.innerHTML += `
        <div class="transaction">

            <span>
                ${item.desc}
                (${item.type})
                ₹${item.amount}
            </span>

            <button
            class="delete-btn"
            onclick="deleteTransaction(${index})">
                Delete
            </button>

        </div>
        `;
    });

    let balance = income - expense;

    document.getElementById("income").innerText =
    "₹" + income;

    document.getElementById("expense").innerText =
    "₹" + expense;

    document.getElementById("balance").innerText =
    "₹" + balance;

    saveData();
}

function addTransaction() {

    let desc =
    document.getElementById("desc").value;

    let amount =
    parseFloat(
        document.getElementById("amount").value
    );

    let type =
    document.getElementById("type").value;

    if(desc === "" || isNaN(amount)){
        alert("Please enter valid details");
        return;
    }

    transactions.push({
        desc: desc,
        amount: amount,
        type: type
    });

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

function deleteTransaction(index){

    transactions.splice(index,1);

    updateUI();
}

updateUI();