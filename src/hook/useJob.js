import { addJob,deleteJob,updateJob } from "../features/jobSlice";
import { useDispatch,useSelector } from "react-redux";
import {useCallback} from 'react';
function useJob(){

    const jobs = useSelector(state=>state.jobs.jobs)
    const dispatch = useDispatch()

    const handleAddJob=useCallback((job)=>{
        dispatch(addJob(job))
    },[dispatch])
    
    const handleDelete=useCallback((id)=>{
        dispatch(deleteJob(id))
    },[dispatch])

    const handleUpdate=useCallback((id,status)=>{
        dispatch(updateJob({id,status}))
    },[dispatch])


    return {jobs,handleAddJob,handleDelete,handleUpdate}
}

export default useJob
