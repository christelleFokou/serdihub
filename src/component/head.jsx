import './head.css'

function Head(){
    const liste="p-[12px] hover:text-fuchsia-600 hover:border-b-fuchsia-500 hover:border-b-3 hover:text-[1.1em] hover:cursor-pointer transition duration-300 ease-in-out";
    return(
        <div>
             <header class="flex justify-between">
                    <img src="/fontawesome-free-6.7.2-web/balance6.jpg" alt="logo" class="w-[50px] h-[50px] rounded-full"/>
                    <nav>
                        <ul class='text-white flex '>
                            <p className={liste}><i className='fa fa-home'> Accueil</i></p>
                            <p className={liste}><i className='fa fa-user' >Personnel</i></p>
                            <p className={liste}><i className='fa fa-gavel'>Nouvelle pénalité</i></p>
                            <p className={liste}><i className='fa fa-book'>Historique</i></p>
                            <p className={liste}><i className='fa fa-pen.lib'>Actualisation</i></p>
                        </ul>
                    </nav >
                </header>
        </div>
    )
}
export default Head