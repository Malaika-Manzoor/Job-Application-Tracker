import jobReducer,{addJob,deleteJob,updateJob} from "../features/jobSlice"
import { describe, test, expect } from "@jest/globals";

describe("job Slice Test",()=>{
    const initialState = {
        jobs:[]
    }


test("Should add a new job",()=>{
    const newJob = {
        id:1,
        company:"ABC Company",
        role:"Software Engineer",
        status:"Applied",
        date:"2023-06-01"
    }

    const newState = jobReducer(initialState,addJob(newJob))
    expect(newState.jobs).toHaveLength(1)
    expect(newState.jobs[0].company).toBe("ABC Company")

})

test("Should delete a job",()=>{
    const state = {
        jobs:[
            {id:1,company:"Google"},
            {id:2,company:"Microsoft"}
        ]
    }
    const newState = jobReducer(state,deleteJob(1))
    expect(newState.jobs).toHaveLength(1)
    expect(newState.jobs[0].id).toBe(2)
})

test("Should update a job status",()=>{
    const state = {
        jobs:[
            {id:1,status:"Applied"},
            {id:2,status:"Interview"}
        ]
    }
    const newState = jobReducer(state,updateJob({id:1,status:"Offer"}))
    expect(newState.jobs).toHaveLength(2)
    expect(newState.jobs[0].status).toBe("Offer")
})

test("Should return same state for unknown action",()=>{
   const newState = jobReducer(initialState,{type:"unknown"})
   expect(newState).toEqual(initialState)
})

test("Should not delete a other jobs ",()=>{
    const state={
        jobs:[
            {id:1,company:"Google"},
            {id:2,company:"Microsoft"}
        ]
    }
    const newState = jobReducer(state,deleteJob(10))
    expect(newState.jobs).toHaveLength(2)
    
})

})