import { useEffect,useState } from 'react'
import React from 'react'
import Head from './head'

function Admin(){
    const granDiv="flex flex-row"
    const smallDiv="border-1 border-amber-10 bg-blue-200 w-[60%] h-[100px] p-[12px] m-[30px] text-center text-xl"
    const second=" w-[30%] h-[100px] bg-amber-50  p-[12px] border-l-1"
    const [heureActuelle,setHeureActuelle]=useState(new Date().toLocaleTimeString());
    const [dateActuelle,setDateActuelle]=useState(new Date().toLocaleDateString());
    useEffect (()=>{
        const timer =setInterval(()=>{
            setHeureActuelle(new Date().toLocaleTimeString());
            setDateActuelle(new Date().toLocaleDateString());
            },1000);
            return()=> clearInterval(timer);
            },[]);
    return(
        <div className='all'>
            <span class="border-amber-700 bg-amber-100 w-[20%] h-[40px] "></span>
            <Head/>
            <div class="border-1 bg-fuchsia-300 rounded w-[80%] h-[500px] flex flex-row m-auto 
                        ">
                <h1 class="w-[20%] h-[100%] text-amber-50 bg-blue-900 text-[20px] font-bold border-1 border-r-fuchsia-950  
                text-center align-middle justify-center mb-[12px] p-[12px]">
                    Tableau de bord administrateur
                </h1>
                <div class="flex flex-col w-80%">
                    <span class="grid grid-cols-2 gap-0.5 ">  
                        <div class={smallDiv}>{dateActuelle}</div>
                        <div class={smallDiv}>{heureActuelle}</div>
                    </span> 
                    
                    <span class={granDiv}>
                        <div class={second}>
                            Stagiaire concerné
                        </div>
                        <div class={second}>Nom de l'encadreur</div>
                        <div class={second}>Type de pénalité</div>
                        <div class={second}>Heure d'enregistrement</div>
                        <div class={second}>Date d'enregistrement</div>
                        <div class={second}>Date limite de réalisation</div>
                        <div class={second}>heure limite de realisation</div>
                        <div class={second}>etat</div>

                    </span> 
                </div>
            </div>
        </div>
    )
}
export default Admin