import React, { useState } from 'react'
import { useEffect } from 'react'
import http from '../../http'
import {Schema} from './validation'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

function Commentaire() {

     const methods = useForm({
         resolver: yupResolver(Schema), mode : "onBlur",
     });
     const {handleSubmit,getValues,register, formState:{errors}} = methods;

 

    const [comments,setComments] = useState([]);

    const FetchComments = () =>{
        http.get('/commentaires/{contenu}').then(res=>{
            setComments(res.data)
            console.log("Données recues",res.data)
        }).catch(error=>{
            console.log("erreur lors de la recupération",error)
        })
    }

        const onSubmit =async(data,e) =>{   
            e.preventDefault();
            try{
                    console.log("les data",data);
                    const allValues = getValues();
                    console.log("juste les values",allValues);
                    http.post('commentaires',allValues).then(res =>{
                    setComments(prev => [...prev, res.data]);
                    console.log("resultat du post : ",res.data)
                }).catch(error=>{
                    console.error("voici l'erreur : ",error)
        })}
        catch(error){
            console.error("pas de post",error)
        }
     }


    useEffect(() =>{
        FetchComments()
    },[])

  return (
     <div className="min-h-screen bg-emerald-50 flex flex-col justify-center items-center px-2">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <form onSubmit={handleSubmit(onSubmit)} className='flex'>
            <div >
         
                <label className="block text-slate-900 font-medium mb-1" htmlFor="adresseMail">
                contenu
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="contenu"
                name="contenu"
                type="text"
                {...register('contenu')}
                />
                {errors.contenu && <p className='text-sm text-red-600'>{errors.contenu.message}</p>}
            </div>

            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="adresse">
                visibilité
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="visibilité"
                name="visibilité"
                type="text"
                {...register('visibilité')}
                />
                {errors.visibilité && <p className='text-sm text-red-600'>{errors.visibilité.message}</p>}


            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="telephone">
                idpublicationcible
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="idpublicationcible"
                name="idpublicationcible"
                type="text"
                {...register('idpublicationcible')}
                />
                {errors.idpublicationcible && <p className='text-sm text-red-600'>{errors.idpublicationcible.message}</p>}


            </div>
            
                <button
                className="w-[30%] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold  py-2 ml-[30%] rounded-lg shadow mt-4 transition"
                 type='submit'>send</button>


    </form>

    </div>
    
        <h1>Visiteurs</h1>
        {comments && comments.length !== 0 ?
        (comments.map((comment,index) =>
            (
                    <li key={index}>{comment.prenom}</li>
            )
        )) : (
            <p>Aucun comment pour cette publication !</p>
        )}
    </div>
  )
}


export default Commentaire