import { useState } from 'react'
import Head from './head'
import './personnel.css'
import './accueil.css'
import React, {Component} from 'react'

function Personnel(){
    const [msgErreur,setMsgErreur]=useState("");
    const [nom,setNom]=useState("");
    const [addMember,setAddMember]=useState([]);
    const [poste,setPoste]=useState("stagiaire");
    const [editIndex, setEditIndex] = useState(null);

// --------------------------------------Aucun nom entré----------------------------------------------------------
    const MessageErreur=()=>{
        if(nom.trim()===""){
            setMsgErreur(["Entrez un nom !"]);
        
            setTimeout(()=>{
                setMsgErreur("")
            },2000)
                return;
        }else{
            setAddMember((prev)=>[...prev,{nom,poste}])
            setNom("");
            setPoste("stagiaire");
            return;
        }
    }
    const Suppression=(index)=>{
        setAddMember(addMember.filter((member,i)=>i!==index));
        return;
        }
    const ModifierMembre=(index)=>{
        setNom(addMember[index].nom);
        setPoste(addMember[index].poste);
        setEditIndex(index);
    }
    const ValidModif=()=>{ 
        const copie=[...addMember];
        copie[editIndex]={nom,poste};
        setAddMember(copie);
        setNom("");
        setPoste("Stagiaire");
        setEditIndex(null);
    };

// --------------------------------------------------------------------------------------------------------

    return(
        <div className='all'>
            <Head/>
            <div class="border-1 w-[50%] justify-center bg-fuchsia-200 m-auto flex flex-col p-[12px] text-center rounded-md ">
                <h1 class="p-[20px] text-center  text-2xl font-bold"> GESTION DU PERSONNEL</h1>
                <p class="text-red-600">{msgErreur}</p>
                <label htmlFor="nom" class="p-[20px]">Ajouter un membre du personnel</label>
                <i className='fa fa-user' ><input type="text"  maxLength={40} value={nom} onChange={(e)=>setNom(e.target.value)} class="w-[40%] border-b-2 border-b-fuchsia-500 h-[30px] pl-[10px] ml-[12px] -p-[20%] "/></i> <br />
                <label htmlFor="poste" class="p-[20px]">Sélectionnner son poste</label>
                    <div class=" flex justify-center  bg-fuchsia-200">
                        <select name="poste" id="" class="w-[40%] pl-[10px] ml-[12px] -p-[20%] rounded-lg focus:ring-green-400 text-center border-b-2 border-b-fuchsia-500 pb-0.5 mb-4 text-[20px]"
                         value={poste} onChange={(e)=>setPoste(e.target.value)}>
                            <option>Stagiaire</option>
                            <option >Agent d'entretien</option>
                        </select>
                    </div>
                <span><button class="p-[20px]" onClick={editIndex !== null ? ValidModif : MessageErreur}> {editIndex !== null ? "Modifier" : "Ajouter"}</button></span>
                <span ><h2>Liste du personnel</h2><button>voir</button></span>

                {/* ------------------------------------------liste des membres--------------------------------------------- */}

                <div class="border-0 border-amber-500 justify-center p-[12px] text-center w-full">
                   
                    {addMember.map ((member,index)=>(
                            <span key={index} class="w-[80%] border-none bg-fuchsia-700 flex justify-between ml-[8%] m-[12px]"> 
                                <span class="flex justify-end w-[20%]">{member.nom}:{member.poste}</span>
                                <button className='btn1' onClick={()=>Suppression(index)}>del</button>
                                <button className='btn2' onClick={()=>{ModifierMembre(index)}}>upd</button>
                            </span>
                    ))}

                </div>

            </div>
           
        </div>
    )
}
export default Personnel