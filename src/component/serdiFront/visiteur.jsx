import React, { useState } from 'react'
import { useEffect } from 'react'
import http from '../../http'
import {Schema} from './validation'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link } from 'react-router-dom'

function Visiteur() {

     const methods = useForm({
         resolver: yupResolver(Schema), mode : "onBlur",
     });
     const {handleSubmit,getValues,register, formState:{errors}} = methods;

 

    const [visitMan,setVisitMan] = useState([]);

    const FetchVisiteurs = () =>{
        http.get('/visiteurs').then(res=>{
            setVisitMan(res.data)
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
                    http.post('visiteurs',allValues).then(res =>{
                    setVisitMan(prev => [...prev, res.data]);
                    console.log("resultat du post : ",res.data)
                }).catch(error=>{
                    console.error("voici l'erreur : ",error)
        })}
        catch(error){
            console.error("pas de post",error)
        }
     }


    useEffect(() =>{
        FetchVisiteurs()
    },[])

  return (
     <div className="min-h-screen bg-emerald-50 flex flex-col justify-center items-center px-2">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <form onSubmit={handleSubmit(onSubmit)} className='flex'>
            <div >
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="name">
                Nom
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="Votre nom"
                {...register("nom")}
                name="nom"
                type="text"
                />
                {errors.nom && <p className='text-sm text-red-600'>{errors.nom.message}</p>}
            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="nom">
                Prénom
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="Votre prénom"
                name="prenom"
                type="text"
                {...register('prenom')}
                />
                {errors.prenom && <p className='text-sm text-red-600'>{errors.prenom.message}</p>}


            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="adresseMail">
                adresseMail
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="Votre email"
                name="adresseMail"
                type="email"
                {...register('adresseMail')}
                />
                {errors.adresseMail && <p className='text-sm text-red-600'>{errors.adresseMail.message}</p>}


            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="adresse">
                adresse
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="feminin"
                name="adresse"
                type="text"
                {...register('adresse')}
                />
                {errors.adresse && <p className='text-sm text-red-600'>{errors.adresse.message}</p>}


            </div>
            </div>
            <div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="telephone">
                telephone
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="telephone"
                name="telephone"
                type="text"
                {...register('telephone')}
                />
                {errors.telephone && <p className='text-sm text-red-600'>{errors.telephone.message}</p>}


            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="role">
                role
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="role"
                name="role"
                type="text"
                {...register('role')}
                />
                {errors.role && <p className='text-sm text-red-600'>{errors.role.message}</p>}


            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="commentaire">
                commentaire
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="commentaire"
                name="commentaire"
                type="text"
                {...register('commentaire')}
                />
                {errors.commentaire && <p className='text-sm text-red-600'>{errors.commentaire.message}</p>}
            </div>
                <button
                
                className="w-[30%] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold  py-2 ml-[30%] rounded-lg shadow mt-4 transition"
                 type='submit'>send</button>

            </div>

    </form>

    </div>
    
        <h1>Visiteurs</h1>
        {visitMan && visitMan.length !== 0 ?
        (visitMan.map((visiteur,index) =>
            (
                    <li key={index}>{visiteur.prenom}</li>
            )
        )) : (
            <p>Aucun visiteur pour cette publication !</p>
        )}
    </div>
  )
}


export default Visiteur