
import './App.css'

function Sideheader({profile, name, profession}){
    

    return(
        <div className="header">
            <div className='pic'>
            <a href="#"><img src= {profile}/></a>
           </div>

           <div className='lists'>
            <ul>
                <li><a href="#"><b>{name}</b></a></li>
                <li>{profession}</li>
            </ul>
            </div>

        </div>

    )
}

export default Sideheader