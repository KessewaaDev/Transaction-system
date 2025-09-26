import { useState, useEffect } from "react";
import './App.css'
import Usertable from "./Usertable";

const url = "https://jsonplaceholder.typicode.com/users";




function Users(){
const [users, setUsers] = useState([]);
useEffect(() =>{
    fetch(url)
       .then(res =>{
        if(!res.ok)throw new Error("was not a valid response")
        console.log(res)
        return res.json();
       })
       .then(data =>{
        setUsers(data)
       }

       )
       .catch(err =>{
        console.warn(err.message)
       })
}, [])
    return(
        <div>
            <Usertable data={users}/>
        </div>


    )


}
export default Users