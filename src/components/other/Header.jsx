//import { useState } from "react"

export const Header=(props)=>{
   // const[userName,setUserName]=useState("");

    // if(!data){
    //     setUserName('admin');
    // }
    // else{
    //     setUserName(data.firstname)
    // }

    const logOutUser=()=>{
        localStorage.setItem("loggedInUser","");
        props.changeUser('');
    }
    return(
        <div className="flex items-end justify-between text-white">
            <h1 className="text-2xl font-medium">Hello <br /> 
            <span className="text-3xl font-semibold"> {props.data?.firstname || "Admin"} 👋</span></h1>
            <button onClick={logOutUser} className="bg-red-600 text-lg px-5 py-2 font-medium rounded-sm">Log Out</button>
        </div>
    )
}