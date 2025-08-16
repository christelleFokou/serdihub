import React from 'react'
import { useFormContext } from 'react-hook-form'
import * as yup from "yup"

  export const schema3 = yup.object().shape({
    religion: yup.string().required("la religion est requise"),
    interest: yup.string().required("les diverstissements sont requis"),
    notification: yup.string().required("la decision est requise"),

  })
function Etap3() {

const {register, formState:{errors}} = useFormContext();

  return (
    <div>
           <div>
            <label className="block text-slate-900 font-medium mb-1" htmlFor="password">
             Réligion
            </label>
            <select name="religion" {...register("religion")}>
              <option value="chrétienne">chrétienne</option>
              <option value="musulmane">musulmane</option>
            </select>
            {errors?.religion && <p className='text-red-600'>{errors.religion.message}</p>}
          </div>
        <div>
            <label className="block text-slate-900 font-medium mb-1" htmlFor="email">
              Divertissements
            </label>
            <select name="interest" {...register("interest")} >
                <option value="sport">Sport</option>
                <option value="cinéma">Cinéma</option>
                <option value="livres">Livres</option>
            </select>
            {errors?.interest && <p className='text-red-600'>{errors.interest.message}</p>}

          </div>
          <div>
            <label className="block text-slate-900 font-medium mb-1" htmlFor="password">
              Recevoir des notifications ?
            </label>
            
            <span>
                <label htmlFor="oui"><input type="radio" className='w-6 text-xl' name='notification' value='oui' {...register("notification")}/> oui </label>
                <label htmlFor="non"><input type="radio" className='w-6 text-xl' name='notification' value='non' {...register("notification")}/> non </label>
            </span>
            {errors?.notification && <p className='text-red-600'>{errors.notification.message}</p>}
          </div>
    </div>
  )
}

export default Etap3