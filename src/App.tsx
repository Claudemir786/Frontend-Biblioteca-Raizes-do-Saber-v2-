import { BrowserRouter,Route,Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Create from "./Pages/Create";
import Home from "./Pages/User/Home";
import UserLoans from "./Pages/User/UserLoans";
import UserAccount from "./Pages/User/UserAccount";
import HistoricUser from "./Pages/User/HistoricUser";
import Navbar from "./Components/Navbar";
import { useContext } from "react";
import { UserContext } from "./Context/UserContext";


export const App = () => {

  //utiliza o contexto criado
  const context = useContext(UserContext);
  if(!context){
    throw new Error("UserContext não encontrado");
  }

  const {id} = context;
  console.log("Id do usuário");


  return (
    
      <BrowserRouter>

          <div>

            {id != null &&  <Navbar/>}
           
          </div>
          
        <main>
           <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/create" element={<Create/>}/>
            <Route path="/home" element={ id !=null ? <Home/> : <Login/>} />
            <Route path="/user/loans" element={  id !=null ?<UserLoans/> : <Login/>}/>
            {/*<Route path="/user" element={ id !=null ?<UserAccount/> : <Login/>}/>*/}
            <Route path="/user" element={<UserAccount/>}/>
            <Route path="/historic" element={ id !=null ?<HistoricUser/> : <Login/>}/>
            <Route path="/historic" element={ id !=null ?<HistoricUser/> : <Login/>}/>
          </Routes>
        </main>
       
      
      </BrowserRouter>
  

  
  )
}
