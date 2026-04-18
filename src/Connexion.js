import { useState } from "react";

function Connexion() {
    const [connect, setConnecte] = useState(false);

    return(
        <div className="status-box">
            {connect ? (
                <h3>Connecté</h3>
            ) : (
                <h3>Deconnecté</h3>
            )}
            <button onClick={()=>setConnecte(!connect)}>
                Changer l'etat
            </button>
        </div>
    );
}

export default Connexion;