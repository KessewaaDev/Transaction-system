import WalletForms from "../Cards"
import TransactionTable from "../Transactions"
import Users from "../Users"
import Transaction from "../Hidden"
import '../App.css'

const Dashboard = () => {
  return (
    <div>
           
    <WalletForms />
    <TransactionTable />
    <Users />
    <Transaction />
    </div>
  )
}

export default Dashboard