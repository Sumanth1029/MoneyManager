import { TransList } from "../components/List/List";
import type { Transaction } from "../lib/mockdata";

interface TransactionsProps {
  transactionData: Transaction[];
}

export const Transactions = ({ transactionData }: TransactionsProps) => {
  return (
    <div style={{width: '92%', margin: '0 auto'}}>
        <h1>Transactions</h1>
        <TransList transactionData={transactionData}/>
    </div>
  )
}
