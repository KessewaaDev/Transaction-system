import './App.css'

function Navbar ({title, url }){
    return(
        <div className="navbar">
            <img src={url}></img>
            <ul>
                <li><a href="#">{title}</a></li>
            </ul>
        </div>

    )
}
export default Navbar