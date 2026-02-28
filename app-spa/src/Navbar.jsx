import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div>
            <nav>
                <ul>
                    <h1>
                        <li>
                        <Link to="/Portafolio">Portafolio</Link>
                        </li>
                        <li>
                        <Link to="/Home">Home</Link>
                        </li>
                        <li> 
                        <Link to="/Servicios">servicios</Link>
                    
                        </li>
                         <li>
                        <Link to="/Soporte">Soporte</Link>
                        </li>
                    </h1>
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;