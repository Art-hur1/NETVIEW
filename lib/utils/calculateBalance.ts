import { Transaction } from "@/types";

/**
 * Calculates the total balance from a list of transactions.
 * Credits (subscription, tip, purchase) add to the balance.
 * Debits (payout) subtract from the balance.
 * Only 'succeeded' transactions are included in the calculation.
 */
export function calculateBalance(transactions: Transaction[]): number {
  return transactions.reduce((total, txn) => {
    if (txn.status !== 'succeeded' && txn.status !== 'completed') return total;

    switch (txn.type) {
      case 'subscription':
      case 'tip':
      case 'purchase':
      case 'credit':
        return total + txn.amount;
      case 'payout':
        return total - txn.amount;
      default:
        return total;
    }
  }, 0);
}
