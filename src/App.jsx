import { useContext, useState,useEffect } from "react";
import { Login } from "./components/Auth/Login";
import { AdminDashboard } from "./components/Dashboard/AdminDashboard";
import EmployeDashboard from "./components/Dashboard/EmployeDashboard";
import { AuthContext } from "./context/AuthProvider";
import { setLocalStorage } from './utils/localStorage';


const APP=()=>{
   
  const[user,setUser]=useState(null); 
  const[loggedInUserData,setLoggedInUserData]=useState(null);
   const [userData,setUserData]= useContext(AuthContext);

   useEffect(()=>{
    const loggedInUser=localStorage.getItem("loggedInUser");
    if(loggedInUser){
       const userData=JSON.parse(loggedInUser);
       setUser(userData.role);
       setLoggedInUserData(userData.data);
    }
   },[]);

  const handleLogin=(email,password)=>{
    if(email=='admin@me.com'&& password=="123"){

     setUser('admin');
     localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
     console.log(user);
    }
    else if(userData)
    {
      const employee=userData.find((e)=> e.email==email && e.password==password);
      if(employee){
           setUser('employee');
           setLoggedInUserData(employee);
           localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
           console.log(user);
      }
    }
    else{
        alert("Invalid Credentials");
    }

  }
  useEffect(() => {
  setLocalStorage();
   }, []);

  return(
    <>
         {!user?<Login handleLogin={handleLogin}/>:''}
         {user=='admin' ?<AdminDashboard changeUser={ setUser} data={loggedInUserData}/> 
         :(user=='employee'?<EmployeDashboard changeUser={ setUser} data={loggedInUserData}/>:null)}
    </>
  )
};


export default APP;