import React, { useEffect } from 'react'
import { useState } from 'react';
import http from '../http'
import {useParams } from 'react-router-dom';
import Home from './home'

function View(props) {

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
    
  return (
    
    <div>
      <Home/>
     <h1 className='text-center font-bold'>View Student</h1>
      <div className="bg-black rounded-2xl items-center text-white text-lg border-1 p-2 flex flex-col justify-center w-[50%] m-auto">
        <h2>✔Name</h2>
        <p>{inputs.name}</p>
        <h2>✔Email</h2>
        <p>{inputs.email}</p>
         <h2>✔Filière</h2>
        <p>{inputs.filiere}</p>

      </div>
    </div>
  )
}

export default View