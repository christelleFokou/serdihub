import React, { useEffect } from 'react'
import { useState } from 'react';
import http from '../http'
import { useNavigate, useParams } from 'react-router-dom';
import Home from './home'

function Edit(props) {

    const navigate = useNavigate()
    const[inputs,setInputs]=useState({});
    const {id} =useParams();

    useEffect(()=>{
    fetchUser()
    },[]);

    const fetchUser = () =>{
      http.get('/users/' + id + '/edit').then((res)=>{
        setInputs({
          name:res.data.name,
          email: res.data.email,
          filiere: res.data.filiere,
        });
      });  
    }

    const handleChange = (event) =>{
    const name =event.target.name;
    const value =event.target.value;
    setInputs(values => ({...values,[name]:value}))
    }

  const submitForm = () =>{
    http.put('/users/'+id,inputs).then((res) =>{
      navigate('/');
      console.log(res.data)
    }).catch((error =>{
      console.error("big broblem !!!",error);
    }))
  }
    
  return (
    
    <div>
      <Home/>
     <h1 className='text-center'>Edit user</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[50%] m-auto">
        <label htmlFor="">name</label>
        <input type="text" name='name' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]'
        value={inputs.name || ''} onChange={handleChange} />

        <label htmlFor="">Email</label>
        <input type="email" name='email' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={inputs.email || ''} onChange={handleChange}/>

        <label htmlFor="">Fiière</label>
        <input type="text" name='filiere' className='mb-2 w-[50%] border-1 rounded-lg p-[4px]' 
        value={inputs.filiere || ''} onChange={handleChange}/>

        <button onClick={submitForm} className='mb-2 w-[20%] h-10 bg-green-500 hover:bg-green-800 border-1 rounded-lg p-[4px]'>update</button>
      </div>
    </div>
  )
}

export default Edit