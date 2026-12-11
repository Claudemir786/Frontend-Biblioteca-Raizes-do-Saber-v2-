import { BrowserRouter,Route,Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Create from "./Pages/Create";


export const App = () => {



  return (
    
      <BrowserRouter>

        <main>
           <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/create" element={<Create/>}/>
            
          </Routes>
        </main>
       
      
      </BrowserRouter>
  


  )
}
