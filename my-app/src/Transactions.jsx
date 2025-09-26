import './App.css'

function TransactionTable(){
    const transactions = [

         { id: "T1926142B8", date: "09 Sept 2025 06:55 pm", amount: "KES 200", method: "mpesa", status: "success", purpose: "withdrawal" },
         { id: "T151IPP3B9", date: "05 Sept 2025 03:35 pm", amount: "KES 800", method: "mpesa", status: "success", purpose: "withdrawal" },
          { id: "T143DQC753", date: "04 Sept 2025 04:42 pm", amount: "KES 200", method: "mpesa", status: "success", purpose: "withdrawal" }
    ]
    return(
        <div className='tableContainer'>
            <h2> Transaction History</h2>
            <table className='transactionTable'>
                <thead>
                    <tr>
                         <th>Date</th>
                        <th>Amount</th>
                        <th>Method</th>
                        <th>Status</th>
                        <th>Purpose</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map(t => (
                        <tr key={t.id}>
                            <td>{t.date}</td>
                            <td>{t.amount}</td>
                            <td>{t.method}</td>
                            <td className={t.status === "success"?"success" : "failed"}>{t.status}</td>
                            <td>{t.purpose}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}
export default TransactionTable