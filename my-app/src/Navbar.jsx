import './App.css'
import { Link } from 'react-router-dom'


function Navbar ({title, url, path }){
    return(
        <nav className="navbar">
            
            <ul>
                <li>
                    <Link to={path}>
                        <img src={url}></img>
                        
                    {title}
                    </Link>
                </li>
            </ul>
        </nav>

    )
}
export default Navbar