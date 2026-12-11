import { AllTask } from "../other/AllTask"
import { CreateAdminTask } from "../other/CreateAdminTask"
import { Header } from "../other/Header"

export const AdminDashboard=(props)=>{
    return(
        <div className="h-screen w-full p-10 ">
            <Header changeUser={props.changeUser}/>
            <CreateAdminTask/>
            <AllTask/> 
        </div>
    )
}