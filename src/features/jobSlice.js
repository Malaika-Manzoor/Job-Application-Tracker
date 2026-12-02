import {createSlice} from "@reduxjs/toolkit"
import dummyJobs from "./dummyJobs"

const initialState = {
    jobs:dummyJobs
}

const jobSlice = createSlice({
    name:"jobs",
    initialState,
    reducers:{
        addJob:(state,action)=>{
            state.jobs.unshift(action.payload)

        },
        deleteJob:(state,action)=>{
            state.jobs = state.jobs.filter(job=>job.id!==action.payload)

        },
        updateJob:(state,action)=>{
            const job = state.jobs.find(job=>job.id===action.payload.id)
            if(job){
                job.status = action.payload.status
            }

        }
    }
})


export const {addJob,deleteJob,updateJob}= jobSlice.actions
export default jobSlice.reducer