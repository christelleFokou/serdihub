import React from 'react'
import { useState } from 'react';
import http from '../http'
import { useNavigate } from 'react-router-dom';
import Home from './home'

function Create() {

    const navigate = useNavigate()
    const[inputs,setInputs]=useState({});

    const handleChange = (event) =>{
    const name =event.target.name;
    const value =event.target.value;
    setInputs(values => ({...values,[name]:value}))
  }

  const submitForm = () =>{
    http.post('/users',inputs).then((res) =>{
      navigate('/');
      console.log(res.data)
    }).catch((error =>{
      console.error("big broblem !!!",error);
    }))
  }
    
  return (
    
    <div>
      <Home/>
     <h1 className='text-center text-2xl font-bold'>New student</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[40%] m-auto">
        <label htmlFor="">name</label>
        <input type="text" name='name' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={inputs.name || ''} onChange={handleChange} />

        <label htmlFor="">Email</label>
        <input type="email" name='email' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={inputs.email || ''} onChange={handleChange}/>

        <label htmlFor="">Filière</label>
        <input type="text" name='filiere' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={inputs.filiere || ''} onChange={handleChange}/>

        <label htmlFor="">Password</label>
        <input type="password" name='password' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={inputs.password || ''} onChange={handleChange} />

        <button onClick={submitForm} className='mb-2 w-[20%] h-10 bg-green-400 hover:bg-green-800 border-1 rounded-lg p-[4px]'>send</button>
      </div>
    </div>
  )
}

export default Create