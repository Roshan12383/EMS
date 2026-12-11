import { useContext } from "react"
import { AuthContext } from "../../context/AuthProvider";

export const AllTask=()=>{
      const [userData,setUserData]=useContext(AuthContext);
      console.log(userData); 
      
     return(
        <div className="bg-[#1c1c1c] p-5 mt-7 rounded  ">
              <div className="bg-red-400 py-2 px-4 flex justify-between rounded mb-2 ">
                    <h3 className="text-lg font-medium w-1/5">EmployeeName</h3>
                    <h5 className="text-lg font-medium w-1/5">New Task</h5>
                    <h2 className="text-lg font-medium w-1/5">Active Task</h2>
                    <h5 className="text-lg font-medium w-1/5">Failed</h5>
                    <h5 className="text-lg font-medium w-1/5">Completed</h5>
              </div>
                <div  >
                   {userData.map(function(elem,idx){
                         return (
                  <div key={idx} className="border-1 border-emerald-500 py-2 px-4 flex justify-between rounded mb-2  ">
                    <h2 className="text-lg font-medium w-1/5 ">{elem.firstname}</h2>
                    <h3 className="text-lg font-medium w-1/5 !text-blue-400">{elem.taskCount.newTask}</h3>
                     <h5 className="text-lg font-medium w-1/5 !text-yellow-400">{elem.taskCount.active}</h5>
                    <h5 className="text-lg font-medium w-1/5 !text-green-600">{elem.taskCount.completed}</h5>
                    <h5 className="text-lg font-medium w-1/5 !text-red-600">{elem.taskCount.failed}</h5>
                  </div>
                )
            })}
              </div>
        </div>
)
}