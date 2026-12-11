export const NewTask=({data})=>{

    return(
         <div className=" flex-shrink-0 bg-red-400  h-full w-[300px] rounded-xl p-5 text-white">
                <div className="flex items-center justify-between">
                    <h3 className="bg-red-600 rounded px-3 py-1 text-sm ">{data.category}</h3>
                    <h4 className="text-sm">{data.date}</h4>
                </div>

                <h2 className=" mt-5 font-medium text-2xl">{data.title}</h2>
                <p className="text-sm mt-2">{data.description}</p>

                <div  className="mt-4">
                    <button className="bg-green-500 py-1 px-2 text-sm rounded w-full">Accept Task</button>
                </div>
           </div>
    )
}