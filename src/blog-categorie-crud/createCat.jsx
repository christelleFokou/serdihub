import React from 'react'
import { useState } from 'react';
import http from '../http'
import { useNavigate } from 'react-router-dom';
import Home from '../react-crud-lara/home';
import axios from 'axios';
import * as yup from "yup"


const schema = yup.object().shape({
  titre:yup.string().required("Le nom est obligatoire"),
  desc:yup.string().required("La description est obligatoire"),
});

function Create() {

    const navigate = useNavigate()
    const[inputs,setInputs]=useState({'titre': '', 'desc': ''});

    const handleChange = (event) =>{
    const name =event.target.name;
    const value =event.target.value;
    setInputs(values => ({...values,[name]:value}))
  }

  const submitForm = async() =>{
    try{ 
        await schema.validate(inputs, { abortEarly: false });
    http.post('blogs',inputs).then((res) =>{
      navigate('/');
      console.log(res.data)
    }).catch((error =>{
      console.error("big broblem !!!",error);
    }))
  }
    catch (error) {
      alert("Validation failed:", error);
      return;
    }}
    
  return (
    
    <div>
      <Home/>
     <h1 className='text-center text-2xl font-bold'>New Category</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[40%] m-auto">
        <label htmlFor="">Titre</label>
        <input type="text" name='titre' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={inputs.titre || ''} onChange={handleChange} />

        <label htmlFor="">Description</label>
        <textarea type="text" name='desc' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={inputs.desc || ''} onChange={handleChange}/>

        <button onClick={submitForm} className='mb-2 w-[20%] h-10 bg-green-400 hover:bg-green-800 border-1 rounded-lg p-[4px]'>send</button>
      </div>
    </div>
  )
}

export default Create