import type { Transaction } from "../../lib/mockdata";
import { formatAmount } from "../../lib/utils";
import "./List.scss";
interface TransListProps {
  transactionData: Transaction[];
}

export const TransList = ({ transactionData }: TransListProps) => {
  if (!transactionData || transactionData.length === 0) {
    return <div className="noTransactions">No transactions available.</div>;
  }
  const sortedTransactions = [...transactionData].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  return (
    <div className="transactionList">
      {sortedTransactions.map((transaction) => (
        <div
          key={transaction.id}
          className="transactionItem"
          style={{
            border:
              transaction.type === "income"
                ? "1px solid green"
                : "1px solid red",
            backgroundColor:
              transaction.type === "income" ? "#9bff9b0f" : "#ff525224",
          }}
        >
          <div className="transactionDate">{transaction.date}</div>
          <div className="transactionDescription">
            {transaction.description}
          </div>
          <div className="transactionAmount">
            {formatAmount(transaction.amount)}
          </div>
          <div className="transactionCategory">{transaction.category}</div>
          <div className="transactionType">{transaction.type}</div>
        </div>
      ))}
    </div>
  );
};
