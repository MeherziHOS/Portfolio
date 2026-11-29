import { useState } from "react";

function SelecteurCouleurs(){
    const[ color, setColor] = useState('');
    return(
        <div>
            <h1>Sélecteur de couleurs</h1>
            <p>Choisir une couleur dans la liste : </p>
            <select  id="color" name="color" value={color} onChange={(event) => setColor(event.target.value) } style={{
        backgroundColor: color,
        color: ['blue', 'red', 'green'].includes(color)
            ? 'white'
            : 'black',
        padding: '10px',
        borderRadius: '6px'
    }}>
                 <option value="" style={{ backgroundColor: 'white', color: 'black' }}>Sélectionner</option>
                 <option value="blue" style={{ backgroundColor: 'blue', color: 'white' }}>Bleu</option>
                 <option value="red" style={{ backgroundColor: 'red', color: 'white' }}>Rouge</option>
                 <option value="green" style={{ backgroundColor: 'green', color: 'white' }}>Vert</option>
                 <option value="white" style={{ backgroundColor: 'white', color: 'black' }}>Blanc</option>
                 <option value="yellow" style={{ backgroundColor: 'yellow', color: 'black' }}>Jaune</option>
            </select>
        </div>


    );
}

export default SelecteurCouleurs;
