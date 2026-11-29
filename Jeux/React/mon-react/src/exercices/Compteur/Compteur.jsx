import { useState } from "react";

function Compteur(){
    const [compteur, setCompteur] = useState(0);

    function increment(){
            setCompteur((prev) => prev + 1);
    }
    return(
        <div>
        <h1>Compteur</h1>
        <p>{compteur}</p>
        <button type="button" onClick={increment}> + </button>
        <button type="button" onClick={() => setCompteur(0)}>Remettre à Zéro</button>
</div>
    );

}

export default Compteur;
