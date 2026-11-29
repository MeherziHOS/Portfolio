import { useState } from "react";

function Champ(){
    const [text, setText] = useState('');

    return(
        <section>
        <h1>Champ d'entrée contrôlé</h1>
        <label htmlFor="text">Tapez votre texte ici : </label>
        <input id="text" type="text" value={text} onChange={(event) => setText(event.target.value)}/>
        <p>{text}</p>
        <button type="button" onClick={() => setText('')}>Effacer</button>

</section>
    );
}

export default Champ;
