export const TaskListNumber=({data})=>{
    return(
        <div className="flex justify-between screen mt-10 gap-5 text-white ">
            <div className="rounded-xl px-6 py-9  w-[45%] bg-red-400 ">
                   <h2 className="text-3xl font-semibold">{data.taskCount.newTask}</h2>
                   <h3 className="text-xl font-medium">New Task</h3>
            </div>

             <div className="rounded-xl px-6 py-9  w-[45%] bg-blue-400 ">
                   <h2 className="text-3xl font-semibold">{data.taskCount.completed}</h2>
                   <h3 className="text-xl font-medium">Complete</h3>
            </div>

             <div className="rounded-xl px-6 py-9  w-[45%] bg-green-400 ">
                   <h2 className="text-3xl font-semibold">{data.taskCount.active}</h2>
                   <h3 className="text-xl font-medium">Accepted</h3>
            </div>

             <div className="rounded-xl px-6 py-9  w-[45%] bg-yellow-400 ">
                   <h2 className="text-3xl font-semibold">{data.taskCount.failed}</h2>
                   <h3 className="text-xl font-medium">Failed</h3>
            </div>
        </div>
    )
}