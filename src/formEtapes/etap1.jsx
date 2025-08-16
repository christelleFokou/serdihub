import React from 'react'
import * as yup from 'yup'
import { useFormContext } from 'react-hook-form'

 export const schema1 = yup.object().shape({
    name : yup.string().required("Le nom est requis").max(20,"Maximun 20 caractères").matches(/^[a-zA-Z]+$/, "Le nom doit contenir uniquement des lettres"),
    prenom : yup.string().required("Le prenom est requis").max(20,"Maximun 20 caractères").matches(/^[a-zA-Z ]+$/, "Le prenom doit contenir uniquement des lettres"),
    sexe : yup.string().required("Le sexe est requis").trim().lowercase().matches(/^(masculin|feminin)$/, "Le sexe doit être masculin ou féminin"),
    age : yup.number("l'age doit etre un nombre").required("l'age est requis").min(12,"l'age doit etre supérieur ou égal à 12 ans").max(100,"l'age doit etre inférieur ou égal à 100 ans"),

})
function Etap1() {
    const {register,formState:{errors} } = useFormContext()

  return (

    <form>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="name">
                Nom
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="Votre nom"
                {...register('name')}
                name="name"
                type="text"
                />
                {errors?.name && <p className='text-red-600'>{errors.name.message}</p> }
            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="nom">
                Prénom
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="Votre prénom"
                {...register("prenom")}
                name="prenom"
                type="text"
                />
                {errors?.prenom && <p className='text-red-600'>{errors.prenom.message}</p> }

            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="nom">
                age
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="Votre age"
                {...register("age")}
                name="age"
                type="number"
                />
                {errors?.age && <p className='text-red-600'>{errors.age.message}</p> }

            </div>
            <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="nom">
                Sexe
                </label>
                <input
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="feminin"
                {...register("sexe")}
                name="sexe"
                type="text"
                />
                {errors?.sexe && <p className='text-red-600'>{errors.sexe.message}</p> }

            </div>
    </form>

  )
}

export default Etap1