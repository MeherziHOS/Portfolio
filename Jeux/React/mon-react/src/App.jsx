
import Compteur from './exercices/Compteur/Compteur.jsx';
import Champ from './exercices/ChampControle/Champ.jsx';
import BasculerVisibilite from './exercices/BasculerVisibilite/BasculerVisibilite.jsx';
import CompteurCaracteres from './exercices/CompteurCaracteres/CompteurCaracteres.jsx';
import SelecteurCouleurs from './exercices/SelecteurCouleurs/SelecteurCouleurs.jsx';
import  FiltreRecherche from './exercices/FiltreRecherche/FiltreRecherche.jsx';
import ListeGlisserDeposer from './exercices/ListeGlisserDeposer/ListeGlisserDeposer.jsx';



function App(){
    return(
    <main>
        <Compteur />
        <div><hr></hr><hr /><hr /></div>
        <Champ />
        <div><hr></hr><hr /><hr /></div>
        <BasculerVisibilite/>
        <div><hr></hr><hr /><hr /></div>
        <CompteurCaracteres />
        <div><hr></hr><hr /><hr /></div>
        <SelecteurCouleurs />
        <div><hr></hr><hr /><hr /></div>
        <FiltreRecherche />
        <div><hr></hr><hr /><hr /></div>
        <ListeGlisserDeposer />

    </main>
    );
}

export default App;
