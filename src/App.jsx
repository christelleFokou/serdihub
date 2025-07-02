import Accueil from './component/accueil.jsx'
import Admin from './component/admin.jsx'
import Personnel from './component/personnel.jsx'
import './index.css'
import './admin.css'
export function App(){

return (
    <div>
         <Admin/>
    </div>
           
//     <Router>
//         <div>
//         <Link to="/Admin">Admin</Link> 
//         </div> 

//         <Routes>
//             <Route path="/AddPenalité" element={<AddPenalité onAdd={laFonctionPenalité}/>}/>
//             <Route path='/Admin' element ={<Admin/>}/>
//             <Route path='/Personnel' element={<Personnel/>}/>
//             <Route path='/' element={<Accueil/>}/>
//         </Routes>
//     </Router>

)}
export default App