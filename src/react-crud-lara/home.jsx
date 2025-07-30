import React from 'react'
import { Link } from 'react-router-dom'
function Home() {
  return (
    <div> 
       <nav className="w-[100%] h-[50px] bg-black text-white list-none flex gap-4 p-2">
                  <li><Link to={"/"}>Accueil</Link></li>
                  <li><Link to={"/create"}>Create</Link></li>
            </nav>
    </div>
  )
}

export default Home