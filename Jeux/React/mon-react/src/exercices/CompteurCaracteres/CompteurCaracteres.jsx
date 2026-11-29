import { useState } from "react";

function CompteurCaracteres(){
        const [text, setText] = useState('');

    return(
        <div>

            <h1>Compteur de caractères</h1>

             <label htmlFor="text">  Saisissez votre texte :</label>
        <textarea value ={text} onChange={(event) => setText(event.target.value)} />
               <p>Nombres de caractères saisies :   {text.length}</p>
               <button type="button" onClick={() => setText('')}>Recommence </button>
        </div>
    );
}

export default CompteurCaracteres;
