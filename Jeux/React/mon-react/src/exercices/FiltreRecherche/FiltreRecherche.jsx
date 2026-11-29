import { useState } from "react";
import styles from './FiltreRecherche.module.css';

function FiltreRecherche(){
const [text, setText] = useState('');
const FRUITS = [
    'Pomme',
    'Banane',
    'Orange',
    'Fraise',
    'Ananas',
    'Citron',
    'Mangue',
    'Cerise'
];
const filteredFruits = FRUITS.filter((fruit) =>
    fruit.toLowerCase().includes(text.toLowerCase())
);
    return(
<div 	className={styles.container}>
    <h1> Filtre de recherche</h1>
    <label htmlFor="text">Tapez votre texte ici : </label>
        <input 	className={styles.input} type="text" value={text} id="recherche" onChange={(event) => setText(event.target.value)}/>
        <ul 	className={styles.list}>
            {filteredFruits.map((fruit) =>(<li 	className={styles.item} key={fruit}>{fruit}</li>))}
        </ul>
</div>
    );
}

export default FiltreRecherche;
