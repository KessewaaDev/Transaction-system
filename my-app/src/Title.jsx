import Sideheader from "./Sideheader"
import { header } from "./header"
import './App.css'

function Title(){
    return(
        <div className="details">
            <ul div className="de">
                
                <li className="notif">
                    <a href="#"><img src="bell-solid-full.svg"/></a>
                </li>
                

                
                <li className="prof">
                    {header.map(data => (
                    <Sideheader profession={data.profession} profile={data.profile} name={data.name}/>
                ))}</li>
                
                


            </ul>
        </div>
    )

}
export default Title