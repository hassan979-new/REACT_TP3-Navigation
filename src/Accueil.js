import LecteurAudio from "./LecteurAudio";
import ListeTaches from "./ListeTaches";
import Logo from "./Logo";

function Accueli(){
    return (
    <div className="card">
        <h2>Page d'accueil</h2>
        <Logo/>
        <ListeTaches/>
        <LecteurAudio/>
    </div>
    );
}

export default Accueli;