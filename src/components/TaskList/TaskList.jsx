import { AcceptTask } from "./AcceptTask"
import { CompleteTask } from "./CompleteTask"
import { FailedTask } from "./FailedTask"
import { NewTask } from "./NewTask"

export const TaskList=({data})=>{
    return(
        <div id="TaskList" className="h-[55%] w-full mt-10 py-5 flex item-center justify-start 
             gap-5 flex-nowrap overflow-x-auto">
              
            {
                data.tasks.map((elem,idx)=>{
                  
                return( 
                  <>
                  {elem.newTask && <NewTask key={idx} data={elem} />} 
                  {elem.active && <AcceptTask key={idx} data={elem} />} 
                  {elem.completed && <CompleteTask key={idx} data={elem} />} 
                  {elem.failed && <FailedTask key={idx} data={elem} />} 
                  </>)


                })
            }

           
        </div>
    )
}