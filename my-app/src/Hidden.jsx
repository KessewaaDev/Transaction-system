import { useState, useEffect } from "react";
import './App.css'


function Transaction(){
const[date, setDate] = useState("")
const[amount, setAmount] = useState("")
const[methodd, setMethod] = useState("")
const[status, setStatus] = useState("")
const[purpose, setPurpose] = useState("")
const[info, setInfo] = useState([])
const[showForm, setShowform] = useState(true)

const handleSubmit = (event) =>{
    event.preventDefault();
      fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    userid: Date.now(),
    date,
    amount,
    methodd,
    status,
    purpose
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
.then(res =>{
    return res.json()
})
.then(data =>{
    setInfo([...info, data])
    setShowform(false)
    

})
.catch(err =>{
    console.log(err)
})

setAmount('')
setDate('')
setMethod('')
setPurpose('')
setStatus('')


}





    return(
        <div>
            <button onClick={()=>setShowform((prev) => !prev)}>
                {showForm ? "Hide Form" : "Add Transaction"}
            </button>
            {showForm &&(
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="date" value={date} placeholder="date" onChange={(e) => setDate(e.target.value)}/>

                </div>
                <div>
                     
                <input type="number" value={amount} placeholder="amount" onChange={(e) => setAmount(e.target.value)}/>

                </div>
                <div>
                     <input type="text" value={methodd} placeholder="method" onChange={(e) => setMethod(e.target.value)}/>
                    
                </div>
                <div>
                    <input type="text" value={status} placeholder="status" onChange={(e) => setStatus(e.target.value)} />

                </div>
                <div>
                    <input type="text" value={purpose} placeholder="purpose" onChange={(e) => setPurpose(e.target.value)}/>

                </div>
                <button type="submit"> Submit</button>
               
               
                
                
            </form>
            )}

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
                    {info.map((data) =>(
                        <tr key={data.userid}>
                            <td>{data.date}</td>
                            <td>{data.amount}</td>
                            <td>{data.methodd}</td>
                          <td className={data.status === "success"?"success" : "failed"}>{data.status}</td>

                            <td>{data.purpose}</td>

                        </tr>
                    ))}

                </tbody>
                </table>
                </div>

        </div>
    )
}

export default Transaction