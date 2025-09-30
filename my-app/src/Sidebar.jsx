import './App.css'
import { sidebarData } from './data'
import Navbar from './Navbar'
import Sideheader from './Sideheader'
import { header } from './header'


function Sidebar(){
    return(
        <div className="sidebar">
            {header.map((data) => (
                <Sideheader profile={data.profile} profession={data.profession} name={data.name} />
            ))}

            {sidebarData.map((data) =>(
                <Navbar key={data.id} title={data.title} url={data.url} path={data.path}/>
            ))}

            <button>Sign Up</button>


        </div>

    )
}
export default Sidebar