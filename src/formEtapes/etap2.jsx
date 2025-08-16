import React from 'react'
import * as yup from 'yup'
import { useFormContext } from 'react-hook-form'


export const schema2 = yup.object().shape({
    email : yup.string().required("l'email est requis").email().matches(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.(fr|com|net|org|edu|gov|io)$/i, "l'email doit être valide"),
    mot_de_passe : yup.string().required("Le mot de passe est requis").min(8,"le mot de passe doit contenir au moins 8 caractères")
    .matches(/[$]/, "le mot de passse doit contenir au moins un symbol")
    .matches(/[0-9]/, " le mot de passe doit contenir au moins un chiffre")
    .matches(/[A-Za-z]/,"le mot de passe doit contenir au moins une lettre majuscule et minuscule"),
    confirmation : yup.string().required("La confirmation est requise").oneOf([yup.ref('mot_de_passe')],"les mots de passe doivent etre identiques !"),

})
function Etap2() {
     const {register,formState:{errors} } = useFormContext()

  return (
    <form>
        <div>
             <label className="block text-slate-900 font-medium mb-1" htmlFor="email">
              Email
            </label>
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
              placeholder="exemple@email.com"
              {...register("email")}
              name="email"
              type="email"
            />
            {errors?.email && <p className='text-red-600'>{errors.email.message}</p> }
          </div>
          <div>
            <label className="block text-slate-900 font-medium mb-1" htmlFor="password">
              Mot de passe
            </label>
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
              placeholder="Votre mot de passe"
               {...register("mot_de_passe")}
              name="mot_de_passe"
              type="password"
            />
            {errors?.mot_de_passe && <p className='text-red-600'>{errors.mot_de_passe.message}</p> }
          </div>
          <div>
            <label className="block text-slate-900 font-medium mb-1" htmlFor="password">
              Confirmer mot de passe
            </label>
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
              placeholder="Votre mot de passe"
              {...register("confirmation")}
              name="confirmation"
              type="password"
            />
            {errors?.confirmation && <p className='text-red-600'>{errors.confirmation.message}</p> }
          </div>
         
    </form>
  )
}

export default Etap2