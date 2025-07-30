import React, { useEffect } from 'react'
import { useState } from 'react';
import http from '../http'
import { useNavigate, useParams } from 'react-router-dom';
import Home from '../react-crud-lara/home';

function EditCat(props) {

    const navigate = useNavigate()
    const[inputs,setInputs]=useState({});
    const {id} =useParams();

    useEffect(()=>{
    fetchUser()
    },[]);

    const fetchUser = () =>{
      http.get('/blogs/' + id + '/edit').then((res)=>{
        setInputs({
          titre:res.data.titre,
          desc: res.data.desc,
        });
      });  
    }

    const handleChange = (event) =>{
    const name =event.target.name;
    const value =event.target.value;
    setInputs(values => ({...values,[name]:value}))
    }

  const submitForm = () =>{
    http.put('/blogs/'+id,inputs).then((res) =>{
      navigate('/');
      console.log(res.data)
    }).catch((error =>{
      console.error("big broblem !!!",error);
    }))
  }
    
  return (
    
    <div>
      <Home/>
     <h1 className='text-center'>Edit Categorie</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[50%] m-auto">
        <label htmlFor="">Titre</label>
        <input type="text" name='titre' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={inputs.titre || ''} onChange={handleChange} />

        <label htmlFor="">Description</label>
        <input type="text" name='desc' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={inputs.desc || ''} onChange={handleChange}/>

        <button onClick={submitForm} className='mb-2 w-[20%] h-10 bg-green-500 hover:bg-green-800 border-1 rounded-lg p-[4px]'>update</button>
      </div>
    </div>
  )
}

export default EditCat