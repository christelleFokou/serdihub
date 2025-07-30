import React, { useEffect, useState } from 'react'
import http from '../http';
import * as yup from "yup"
import Home from '../react-crud-lara/home';
import { Link } from 'react-router-dom';



function AccueilCat() {
  const [categories,setCategories] = useState([])

  useEffect(()=>{
    fetchCategories();
  },[]);

  const fetchCategories = () => {
    http.get('/blogs').then(res=>{
      setCategories(res.data);
    }).catch(error => {
      console.error("non reception des données !!",error);
    })
  }

  

  const deleteCategorie = (id) =>{
    http.delete(`/blogs/${id}`).then(res =>{
      fetchCategories();
    })
  }

  return (
    <div>
        <Home/>
        <h2>Différentes catégories d'articles</h2>
        <div className='flex flex-wrap justify-center gap-4'>
                {categories && categories.length !== 0 ? (
                categories.map((categorie,index)=>(
                   <div key={categorie.id} className='h-[300px] w-[300px] border-1 rounded-lg'>
                    <span>
                      <p>{index}</p>
                      <p className='text-center p-[12px] items-center'>
                        <p className='text-2xl font-bold'>{categorie.titre}</p>
                        <p>{categorie.desc}</p>
                          <Link className='border-1 bg-black text-white rounded-lg p-[12px]' to={"/edit/" + categorie.id}>edit</Link>
                          <button type='button' className="border-1 bg-red-600 text-white rounded-lg p-[12px]" onClick={()=>{deleteCategorie(categorie.id)}}>Del</button>
                      </p>
                    </span>
                   </div>
                  
                )
              ) ) : (
                <p className='text-green-600 text-lg'>Aucune catégorie enregistrée pour l'instant !!</p>
              )
            }
             </div>
    </div>
  )
}

export default AccueilCat