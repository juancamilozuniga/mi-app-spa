import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function Home() {
    const codigo = useParams();
    const navigate = useNavigate();

    const irProductos = () => {
        navigate('/Home')
    };

    return (
        <div>
            <h1>home</h1>
            <p codigo>:codigo</p>
            <button onClick={irProductos}>producto</button>

            
        </div>
    );
}

export default Home;