const expenses = [
  { id: 1, date: '2025-11-01', description: 'Groceries', category: 'Food', estimated: 100, final: 105, charged: true, bank: 'Bank A', notes: '' },
  { id: 2, date: '2025-11-02', description: 'Electricity Bill', category: 'Utilities', estimated: 75, final: 75, charged: false, bank: 'Bank B', notes: 'Due on the 15th' },
];

const incomes = [
  { id: 1, date: '2025-11-01', description: 'Salary', category: 'Job', estimated: 5000, final: 5000, received: true, bank: 'Bank A', notes: '' },
];

const debts = [
  { id: 1, name: 'Car Loan', startDate: '2024-01-01', totalAmount: 20000, paidAmount: 5000, remainingAmount: 15000, paymentsMade: 10, notes: '' },
];

const balances = [
    { date: '2025-11-01', cash: 1200, bank: 8700, notes: "Doesn't include open check" },
];


module.exports = {
  expenses,
  incomes,
  debts,
  balances,
};
