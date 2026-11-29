import { useState } from "react";
import styles from './ListeGlisserDeposer.module.css';

const LISTES = [
    'PC',
    'Ecran',
    'Souris',
    'Bureau',
    'Robe',
    'Jeans',
    'Escarpin',
    'Echarpe',
    'Voiture',
    'Vélo',
    'Moto',
    'Trotinette',
];
function ListeGlisserDeposer(){
    const [liste, setListe] = useState (LISTES);

    function handleDrop(event, index){
        event.preventDefault();
        const startIndex = Number(
            event.dataTransfer.getData('text/plain')
        );
        setListe((prev) => {
            const newListe = [...prev];

            const [item] = newListe.splice(startIndex, 1);
            newListe.splice(index, 0, item);
            return newListe;
        });

    }
    return(
        <div className={styles.container}>
        <h1>Liste glisser-déposer</h1>
            <ul 	className={styles.list}>
    {liste.map((item, index) => (
        <li className={styles.item}
            key={item}
            draggable={true}
            onDragStart={(event) =>
                event.dataTransfer.setData('text/plain', String(index))
            }
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(event, index)}
        >
            <span>⠿</span>
<span>{item}</span>
        </li>
    ))}
</ul>
            </div>
    );
}

export default ListeGlisserDeposer;
