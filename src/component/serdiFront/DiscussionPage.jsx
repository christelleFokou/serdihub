// src/components/DiscussionPage.js
import React from 'react';
import { useRef } from 'react';
import "./fichierCss.css"
import * as yup from 'yup'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ValidationSchema } from './validationDiscussion';
import emailjs from '@emailjs/browser'

const COLORS = {
  blue: "#3BA4DC",
  green: "#66D3B4",
  yellow: "#FFF3C2",
  dark: "#1D1D1D",
  light: "#F7F9FA",
};

const fontFamily =  "Poppins, Montserrat, Roboto";

function DiscussionPage() {

const {register, handleSubmit, formState: { errors }} = useForm({resolver: yupResolver(ValidationSchema), mode: "onBlur"});

// Fonction de soumission du formulaire
const onSubmit = data =>{
  console.log(data)
  sendMessage()
}

// --------------------------email---------------------------------------

    const REACT_APP_TEMPLATE_ID = "template_serdi";
    const REACT_APP_SERVICE_ID = "service_w0tq1hj";
    const REACT_APP_PUBLIC_KEY = "kW2Gef4-wijknYGJ7";
    const form = useRef();

    const sendMessage = () =>{
        emailjs.sendForm(REACT_APP_SERVICE_ID, REACT_APP_TEMPLATE_ID, form.current, REACT_APP_PUBLIC_KEY)
        .then((result) => {
            console.log(result.text);
            alert("Message envoyé avec succès !");
        }).catch((error) => {
            console.log(error.text);
            alert("Erreur lors de l'envoi du message.");
        }); 
    }

    // ----------------------------------------------------end email-----------------------------------------

  return (
    <section className="w-full py-12 ">
      <div className="m-4 justify-between flex">
        {/* ------------------------------Message------------------*/}

        <div id='message' className='mt-[20px] w-[40%] items-center text-center'>

          <h1 id='titleBlog' className='text-3xl font-bold'>Prêt à donner vie à votre projet ?</h1>
          <p className={` pt-5 text-lg ${fontFamily}`}>Contactez-nous dès aujourd'hui pour discuter de vos besoins et découvrir comment notre expertise peut vous aider à atteindre vos objectifs.</p>
          <div id="image1">
            <img id='titleBlog' src="projets1.jpg" alt="une idée, un projet" />
          </div>
        </div>

        <div className="max-w-lg w-[60%] bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Parlez-nous de votre projet</h2>

        {/* -----------------------formulaire--------------------------------------------- */}
          <form ref={form} onSubmit={handleSubmit(onSubmit)} className=''>
            <div id="totale" className='flex gap-3'>
            <div id="sousform1">
            <div className="mb-2">
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                Nom :
              </label>
              <input
                type="text"
                {...register("name")}
                name="name"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {errors.name && <p className="text-red-500 text-xs italic">{errors.name.message}</p>}
            </div>

            <div className="mb-2">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email :
              </label>

              <input
                type="email"
                name="email"
                {...register("email")}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {errors.email && <p className="text-red-500 text-xs italic">{errors.email.message}</p>}
            </div>

            <div className="mb-2">
              <label htmlFor="sujet" className="block text-gray-700 text-sm font-bold mb-2">
                Sujet : 
              </label>
              <input
                type="text"
                name="sujet"
                {...register("sujet")}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {errors.sujet && <p className="text-red-500 text-xs italic">{errors.sujet.message}</p>}

            </div>
            </div>
            <div id="sousform2">
                <div className="mb-2">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Prenom :
              </label>
              <input
                type="text"
                name="prenom"
                {...register("prenom")}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {errors.prenom && <p className="text-red-500 text-xs italic">{errors.prenom.message}</p>}

            </div>
                <div className="mb-2">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Téléphone :
              </label>
              <input
                type="number"
                name="telephone"
                {...register("telephone")}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              {errors.telephone && <p className="text-red-500 text-xs italic">{errors.telephone.message}</p>}

            </div>
                <div className="mb-2">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                budget :
              </label>
              <select
              {...register("budget")}
                name="budget"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              >
                <option value="choisir">Choisissez votre budget </option>
                <option value="basique">[100k, 500k[</option>
                <option value="moyen">[500k, 1000k[</option>
                <option value="basique">[1000k, 10000k[</option>
                <option value="inconnu">Je ne connais pas</option>
              </select>
              {errors.budget && <p className="text-red-500 text-xs italic">{errors.budget.message}</p>}

            </div>
          
            </div>
            </div>
              <div className="mb-4">
              <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
                Description du projet :
              </label>
              <textarea
                {...register("description")}
                name="description"
                rows="5"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              ></textarea>
              {errors.description && <p className="text-red-500 text-xs italic">{errors.description.message}</p>}

            </div>
              <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                type="submit"
              >
                Envoyer
              </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default DiscussionPage;