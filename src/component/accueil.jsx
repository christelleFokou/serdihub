import './accueil.css'
import Head from './head'

function Accueil(){
    return(
            <div class='all'>
                 <Head/>
                <div class=" justify-center align-middle pt-[15%]">
                    <h1 class="text-2xl text-fuchsia-700 text-center animation-apparition ">Bienvenue dans l'application de Gestion des pénalités</h1>
                    <p class="text-amber-50 text-2xl text-center ">
                        <span>Suivez, enregistrez et administrez toutes</span> <br />
                        <span>les pénalités de votre équipe simplement.</span>
                        <span>cette plateforme vous permet de garder l'historique ,</span> <br />
                        <span>de modifier , filtrer et gérer  vos membres.</span>
                    </p>
                </div>
            </div>
    )
}
export default Accueil