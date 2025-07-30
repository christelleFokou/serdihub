import React from 'react'
import Home from './home'
import { Link } from 'react-router-dom';
import http from '../http';
import { useState,useEffect } from 'react'

function Accueil() {
    const tableh ="p-[12px] border-1 border-1-black"
    const [users, setUsers] =useState([]);
    useEffect(()=>{
        fetchAllusers();
    },[]);

    const fetchAllusers = () =>{
        http.get('/users').then(res=>{
            setUsers(res.data);
        })
    }

    const deleteUser = (id) =>{
        http.delete('/users/' + id).then(res=>{
             fetchAllusers();
        })
    }
  return (
    <div>
        <Home/>
        <h2>Users listing...</h2>
        <table>
            <thead>
                <tr>
                   <th className={tableh}>id</th>
                   <th className={tableh}>Name</th>
                   <th className={tableh}>Email</th>
                   <th className={tableh}>Filière</th>
                   <th className={tableh}>Action</th> 
                </tr>
            </thead>
            <tbody>
                {users.map((user,index)=>(
                   <tr key={user.id}>
                    <td className={tableh}>{index}</td>
                    <td className={tableh}>{user.name}</td>
                    <td className={tableh}>{user.email}</td>
                    <td className={tableh}>{user.filiere}</td>
                    <td className={tableh}>
                        <Link className='border-1 bg-black text-white rounded-lg p-[12px]' to={"/edit/" +user.id}>edit</Link>
                        <Link className='border-1 bg-gray-700 text-white rounded-lg p-[12px]' to={"/view/" +user.id}>view</Link>
                        <button type='button' className="border-1 bg-red-600 text-white rounded-lg p-[12px]" onClick={()=>{deleteUser(user.id)}}>Del</button>
                    </td>
                   </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default Accueil