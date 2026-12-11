import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

export const CreateAdminTask=()=>{

    const[userData,setUserData]=useContext(AuthContext)

    const[taskTitle,setTaskTitle]=useState("");
    const[taskDescription,setTaskDescription]=useState("");
    const[assignTo,setAssignTo]=useState("");
    const[taskDate,setTaskDate]=useState("");
    const[category,setCategory]=useState("");

    // const[newTask,setNewTask]=useState({});



    const submitHandler=(e)=>{
        e.preventDefault();
        //console.log(taskTitle,taskDate,assignTo,category,taskDescription);
         const task = {
    title: taskTitle,
    description: taskDescription,
    date: taskDate,
    category: category,
    assignTo:assignTo,
    active: false,
    newTask: true,
    failed: false,
    completed: false,
  };
    const updatedData = userData.map((elem) => {
    if (assignTo === elem.firstname) {
      return {
        ...elem,
        tasks: [...elem.tasks, task],
        taskCount: {
          ...elem.taskCount,
          newTask: elem.taskCount.newTask + 1,
        },
      };
    }
    return elem;
  });

  setUserData(updatedData);

    setTaskTitle("");
    setTaskDescription("");
    setAssignTo("");
    setTaskDate("");
    setCategory("");
    }
    return(
        <div>
              <div className="p-5 bg-[#1c1c1c] mt-7 rounded" >
                <form onSubmit={(e)=>{
                    submitHandler(e);
                }} className="flex items-start justify-between w-full flex-wrap">

            <div className="w-1/2">
                 <div>
                    <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
                    <input 
                    value={taskTitle}
                    onChange={(e)=>{
                        setTaskTitle(e.target.value)
                    }}
                    className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" 
                     type="text" required placeholder="Make a UI design"/>
                </div>

                <div>
                    <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
                    <input 
                     value={taskDate}
                    onChange={(e)=>{
                        setTaskDate(e.target.value)
                    }}
                    className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"   type="date" />
                </div>

                <div>
                    <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
                    <input 
                     value={assignTo}
                    onChange={(e)=>{
                        setAssignTo(e.target.value)
                    }}
                    className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" 
                     type="text" placeholder="employee name" />
                </div>
  
                <div>
                    <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
                    <input 
                     value={category}
                    onChange={(e)=>{
                        setCategory(e.target.value)
                    }}
                    className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 "  
                    type="text" placeholder="Design,Development,etc.." />
                </div>
            </div>

                <div className="w-2/5 flex flex-col items-start">
                    <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
                    <textarea 
                     value={taskDescription}
                    onChange={(e)=>{
                        setTaskDescription(e.target.value)
                    }}
                    className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400" 
                     type="message" cols={30} rows={10} placeholder="Detailed description of task (Max 500 word)" />
                </div>

                <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full">
                    Create Task</button>
                </form>
            </div>
        </div>
    )
}