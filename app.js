// Classe que representa uma transação
class Transaction {
    constructor(description, amount, type) {
        this.id = Date.now();
        this.description = description;
        this.amount = parseFloat(amount);
        this.type = type;
    }
}

// Classe que gerencia toda a lógica do controle financeiro
class FinancialController {
    constructor(balanceElement, listElement) {
        this.balanceElement = balanceElement;
        this.listElement = listElement;
        this.transactions = [];
        this.render();
    }

    addTransaction(description, amount, type) {
        if (description.trim() === '' || isNaN(amount) || amount <= 0) {
            alert('Por favor, preencha todos os campos corretamente.');
            return;
        }

        const newTransaction = new Transaction(description, amount, type);
        this.transactions.push(newTransaction);
        this.render();
    }

    removeTransaction(transactionId) {
        this.transactions = this.transactions.filter(t => t.id !== transactionId);
        this.render();
    }

    calculateBalance() {
        let balance = 0;
        this.transactions.forEach(t => {
            if (t.type === 'income') {
                balance += t.amount;
            } else {
                balance -= t.amount;
            }
        });
        return balance;
    }

    formatCurrency(value) {
        return `R$ ${value.toFixed(2).replace('.', ',')}`;
    }

    render() {
        this.listElement.innerHTML = '';
        this.transactions.forEach(t => {
            const listItem = document.createElement('li');
            listItem.className = `transaction-item ${t.type}`;

            const transactionInfo = document.createElement('div');
            transactionInfo.className = 'transaction-info';

            const transactionDescription = document.createElement('span');
            transactionDescription.className = 'transaction-description';
            transactionDescription.textContent = t.description;

            const transactionAmount = document.createElement('span');
            transactionAmount.className = 'transaction-amount';
            transactionAmount.textContent = this.formatCurrency(t.amount);

            transactionInfo.appendChild(transactionDescription);
            transactionInfo.appendChild(transactionAmount);

            const removeButton = document.createElement('button');
            removeButton.className = 'remove-button';
            removeButton.innerHTML = '&times;'; // Ícone de "X"
            removeButton.addEventListener('click', () => this.removeTransaction(t.id));

            listItem.appendChild(transactionInfo);
            listItem.appendChild(removeButton);
            this.listElement.appendChild(listItem);
        });

        // Atualiza o saldo
        const balance = this.calculateBalance();
        this.balanceElement.textContent = this.formatCurrency(balance);
        this.balanceElement.style.color = balance >= 0 ? '#28a745' : '#dc3545';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const balanceElement = document.getElementById('current-balance');
    const transactionsListElement = document.getElementById('transactions-list');

    const descriptionInput = document.getElementById('description-input');
    const amountInput = document.getElementById('amount-input');
    const typeSelect = document.getElementById('type-select');
    const addButton = document.getElementById('add-transaction-button');

    const financialApp = new FinancialController(balanceElement, transactionsListElement);

    addButton.addEventListener('click', () => {
        financialApp.addTransaction(descriptionInput.value, amountInput.value, typeSelect.value);
        descriptionInput.value = '';
        amountInput.value = '';
        typeSelect.value = 'income';
        descriptionInput.focus();
    });
});


