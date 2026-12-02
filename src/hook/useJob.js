import { addJob,deleteJob,updateJob } from "../features/jobSlice";
import { useDispatch,useSelector } from "react-redux";
function useJob(){
    const jobs = useSelector(state=>state.jobs.jobs)
    const dispatch = useDispatch()

    const handleAddJob=(job)=>{
        dispatch(addJob(job))
    }
    const handleDelete=(id)=>{
        dispatch(deleteJob(id))
    }
    const handleUpdate=(id,status)=>{
        dispatch(updateJob({id,status}))

    }

    return {jobs,handleAddJob,handleDelete,handleUpdate}
}

export default useJob