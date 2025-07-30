import React, { useRef } from 'react'
import emailjs from '@emailjs/browser'

function Form() {
    const REACT_APP_TEMPLATE_ID = "template_deav";
    const REACT_APP_SERVICE_ID = "service_zq47tr3";
    const REACT_APP_PUBLIC_KEY = "F8ycM4UtSumiShr70";
    const form = useRef();

    const sendMessage = (e) =>{
        e.preventDefault()
        emailjs.sendForm(REACT_APP_SERVICE_ID, REACT_APP_TEMPLATE_ID, form.current, REACT_APP_PUBLIC_KEY)
        .then((result) => {
            console.log(result.text);
            alert("Message envoyé avec succès !");
        }).catch((error) => {
            console.log(error.text);
            alert("Erreur lors de l'envoi du message.");
        }); 
    }

  return (
    <form onSubmit={sendMessage} ref={form} className='border-1 flex flex-col m-auto items-center p-[12px] w-[50%] text-center' >
        <h1 className='text-center text-2xl font-bold'>Formulaire</h1>
        <h2>Nom</h2>
        <input name='name' className='p-[12px] m-[5px] border-1' type="text" placeholder='le nom' />
        <h2>Adresse mail</h2>
        <input name='email' className='p-[12px] m-[5px] border-1' type="email" placeholder='le mail'/>
        <button type='submit' className='w-[40%] h-[40px] text-white bg-blue-500 rounded-md '>Soumettre</button>
    </form>
  )
}

export default Form