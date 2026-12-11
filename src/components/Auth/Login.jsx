import { useState } from "react"

export const Login=({handleLogin})=>{
  // console.log(handleLogin);
    const[user,setUser]=useState({
        email:"",
        password:"",
    });

    const handleformSubmit=(event)=>{
        event.preventDefault();
        console.log(user);
        handleLogin(user.email,user.password);
        setUser({
            email:"",
            password:"",
        })
    }

    const handleChangeData=(e)=>{
       const{name,value}=e.target;
       setUser((prev)=>({...prev,[name]:value}));
    }
    return(
       <div className='flex items-center justify-center h-screen w-screen'>
        <div className='border-2 border-emerald-600 p-20 rounded-xl'>
             <form onSubmit={handleformSubmit} className='flex flex-col items-center justify-center'>
                <label htmlFor="email"></label>
                <input className='border-2 border-emerald-600 text-xl px-3 py-3 rounded-full text-black outLine-none
                 bg-transparent placeholder:text-gray-400'
                type="text" id="email" name="email" placeholder="Email"
                 required autoComplete="off" value={user.email} onChange={handleChangeData}
                  />

                <label htmlFor="password"></label>
                <input 
                 className='border-2 border-emerald-600 text-xl px-3 py-3 rounded-full text-black outLine-none
                 bg-transparent placeholder:text-gray-400 mt-3'
                 type="password" id="password" name="password" required 
                 placeholder="Password" autoComplete="off" value={user.password} onChange={handleChangeData}/>

                <div className="flex flex-col items-start text-sm gap-2">
                  <label className="flex items-center gap-2 text-gray-400">
                    <input type="checkbox" className="accent-red-400" />
                    Remember me
                  </label>
                
                  <a href="#" className="text-red-400 hover:underline">
                    Forget Password
                  </a>
                </div>


                <button  className='border-none bg-emerald-600 text-2xl px-3 py-3 rounded-full text-white outLine-none
               placeholder:text-black mt-5 w-full'
                type="submit">Log In</button>
             </form>
        </div>
       </div>
    )
}