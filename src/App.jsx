import Home from './react-crud-lara/home.jsx'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
import CreateCat from './blog-categorie-crud/createCat.jsx'
import AccueilCat from './blog-categorie-crud/accueilCat.jsx'
import EditCat from './blog-categorie-crud/editCat.jsx'
import AccueilA from './articles/accueilA.jsx'
import CreateA from './articles/createA.jsx'
import EditA from './articles/editA.jsx'
import Form from './mailJS/form.jsx'
import AccueilEtap from './formEtapes/accueilEtap.jsx'
import Inscription from './formEtapes/Inscription.jsx'
import InscriptionEtapesTemplate from './temp.jsx'
import Visiteur from './component/serdiFront/visiteur.jsx'
import Commentaire from './component/serdiFront/commentaires.jsx'
import SerdiHubQR from './component/serdiFront/serdiHubQR.jsx'

export function App(){

return (
    <div>
    <Router>
        <Routes>
            <Route path='/serdihub' element={<SerdiHubQR/>}/>
            <Route path='/' element={<AccueilEtap/>}/>
            {/* <Route path='/visiteur' element={<Visiteur/>}/>
            <Route path='/inscription' element={<Inscription/>}/>
            <Route path='/commentaire' element={<Commentaire />}/> */}
          
        </Routes>
    </Router>

    {/* <Form/> */}
        {/* <Router>
            <Routes>
                <Route path='/Create' element={<CreateA/>}/>
                <Route path='/' element={<AccueilA/>}/>
                <Route path='/edit/:id' element={<EditA/>}/>
            </Routes>
        </Router> */}

{/* 
        <Router>
            <Routes>
                <Route path='/Create' element={<CreateCat/>}/>
                <Route path='/' element={<AccueilCat/>}/>
                <Route path='/edit/:id' element={<EditCat/>}/>
            </Routes>
        </Router> */}


        {/* <Router>
            <Routes>
                <Route path='/Create' element={<Create/>}/>
                <Route path='/' element={<Accueil/>}/>
                <Route path='/edit/:id' element={<Edit/>}/>
                <Route path='/view/:id' element={<View/>}/>
            </Routes>
        </Router> */}
</div>
/* <ListeUsers/> */
/* <Todofront/> */
)}
export default App