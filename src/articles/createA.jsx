import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Home from '../react-crud-lara/home';
import axios from 'axios';

function Create() {

    const navigate = useNavigate()
    const[nom,setNom]=useState('');
    const[description,setDescrition]=useState('');
    const[file,setFile]=useState(null);

  //   const handleChange = (event) =>{
  //   const name =event.target.name;
  //   const value =event.target.value;
  //   setInputs(values => ({...values,[name]:value}))
  // }

  const submitForm = async() =>{

    const formData = new FormData();
    formData.append('nom',nom);
    formData.append('description',description);
    formData.append('file',file);
    console.log(file)
    console.log({nom,description,file})
    try {
     await axios.post("http://localhost:8000/api/articles",formData);
      navigate('/');
    }catch(error){
      if(error.response){
        console.error("erreur laravel :", error.response.data);
      }else{
      console.error("erreur inconnue",error);
    };
  }}
    
  return (
    
    <div>
      <Home/>
     <h1 className='text-center text-2xl font-bold'>New Articles</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[40%] m-auto">
        <label htmlFor="">Nom</label>
        <input type="text" name='nom' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={nom || ''} onChange={e => setNom(e.target.value)} required/>

        <label htmlFor="">Description</label>
        <textarea type="text" name='description' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={description || ''} onChange={e => setDescrition(e.target.value)} required/>

        <label htmlFor="">file</label>
        <input type="file" accept="image/*" name='file' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        onChange={e => setFile(e.target.files[0])} required/>

        <button onClick={submitForm} className='mb-2 w-[20%] h-10 bg-green-400 hover:bg-green-800 border-1 rounded-lg p-[4px]'>Créer</button>
      </div>
    </div>
  )
}

export default Create