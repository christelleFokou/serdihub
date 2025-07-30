import React, { useEffect, useState } from 'react'
import http from '../http';
import Home from '../react-crud-lara/home';
import { Link } from 'react-router-dom';
import axios from 'axios';

const api = "http://localhost:8000/api/articles";


function AccueilA() {
  const [articles,setArticles] = useState([])
  useEffect(()=>{
    fetchArticles();
  },[]);

  const fetchArticles = async () => {
    axios.get(api).then(res=>{
      setArticles(res.data);
    }).catch(error => {
      console.error("non reception des données !!",error);
    })
  }

  const deleteArticle = (id) =>{
    axios.delete(`${api}/${id}`).then(() =>{
      fetchArticles();
    })
  }

  return (
    <div>
        <Home/>
        <h2>Différents articles</h2>
        <div className='flex flex-wrap'>
                {articles && articles.length !== 0 ? (
                articles.map((article,index)=>(
                   <div key={article.id} className='h-[400px] w-[300px] border-1 rounded-lg'>

                    <span>
                      <p className='text-center p-[12px] items-center'>
                        <p className='text-2xl font-bold'>{article.nom}</p>
                        <p>{article.description}</p>
                        <img className='h-[40%] object-cover' src={`http://localhost:8000/articles/${article.file}`} alt="article.nom" />
                          <Link className='border-1 bg-black text-white rounded-lg p-[12px]' to={"/edit/" + article.id}>edit</Link>
                          <button type='button' className="border-1 bg-red-600 text-white rounded-lg p-[12px]" onClick={()=>{deleteArticle(article.id)}}>Del</button>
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

export default AccueilA