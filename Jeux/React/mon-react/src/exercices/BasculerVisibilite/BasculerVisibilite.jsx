import { useState } from "react";

function BasculerVisibilite(){
     const [click, setClick] = useState(false);

    return(
        <div>
            <h1>Basculer la visibilité</h1>
            {click && <p>Salut !</p>}
            <label htmlFor="text">Click sur ce bouton : </label>
            <button type="button" onClick={() => setClick((prev) => !prev)}>Par ici  </button>
        </div>
    );
}

export default BasculerVisibilite;
