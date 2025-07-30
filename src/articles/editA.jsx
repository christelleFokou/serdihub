import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Home from '../react-crud-lara/home';
import { useParams } from 'react-router-dom';

function EditA({props}) {
    const {id} =useParams();
    const navigate = useNavigate()
    const[nom,setNom]=useState('');
    const[description,setDescription]=useState('');
    const[file,setFile]=useState(null);
    const[currentFile,setCurrentFile]=useState(null);

    useEffect(()=>{
    fetchUser()
    },[id]);

    const fetchUser = async() =>{
      axios.get(`http://localhost:8000/api/articles/${id}/edit`).then((res)=>{
       setNom(res.data.nom);
       setDescription(res.data.description);
       setCurrentFile(res.data.file);
      });  
    }
   //   const handleChange = (event) =>{
  //   const name =event.target.name;
  //   const value =event.target.value;
  //   setInputs(values => ({...values,[name]:value}))
  // }

  const submitForm = async(e) =>{
        e.preventDefault()
        const formData = new FormData();
        formData.append('nom',nom);
        formData.append('description',description);
        formData.append('file',file);

        try {
         await axios.post(`http://localhost:8000/api/articles/${id}?_method=PUT`,formData)
        navigate('/');
        }catch(error){
            if(error.response){
            console.error(error.response.data);
        }else{
            console.error("erreur inconnue",error);
        }
  }}


  return (
    
    <div>
      <Home/>
     <h1 className='text-center'>Edit Categorie</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[50%] m-auto">
        <label htmlFor="">Nom</label>
        <input type="text" name='nom' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={nom || ''} onChange={e => setNom(e.target.value)} required />

        <label htmlFor="">Description</label>
        <textarea type="text" name='description' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={description || ''} onChange={e => setDescription(e.target.value)} required />

        <label htmlFor="">File</label>
        <input accept='image/*' type="file" name='file' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
         onChange={e => setFile(e.target.files[0])} required/>

        <button onClick={submitForm} className='mb-2 w-[20%] h-10 bg-green-500 hover:bg-green-800 border-1 rounded-lg p-[4px]'>update</button>
      </div>
    </div>
  )
}

export default EditA