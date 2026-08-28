export const totalByType = (transaction, type) => {
  return transaction
    .filter((transaction) => transaction.type === type) //filter method used to create a new array containing only the transactions of the specified type (credit or debit).
    .reduce((sum, { amount }) => sum + amount, 0); //reduce method used to calculate the total amount of transactions of a specific type (credit or debit) by summing up the amounts of the filtered transactions. The initial value of sum is set to 0.
};

export const formatReceipts = (transaction) => {
  return transaction.map(
    ({ customer, amount, type }) => `${customer} - ${amount} ETB - ${type}`,
  );
};
