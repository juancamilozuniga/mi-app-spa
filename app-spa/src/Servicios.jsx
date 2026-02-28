import { useNavigate } from "react-router-dom";

function Servicios() {
    const navigate = useNavigate();

    const irServicios = () => {
        navigate("/Servicios");
    };

    return (
        <div>
            <h2>Servicios</h2>
            <button onClick={irServicios}>Servicios</button>
        </div>
    );
}

export default Servicios;