
import {useForm} from "react-hook-form"
import useJob from "../hook/useJob"
import { useNavigate } from "react-router-dom"
import "../styles/addjob.css"

function AddJob() {

  
  const navigate = useNavigate()
  const {handleAddJob} = useJob()

  const {register,handleSubmit,reset,formState:{errors}} = useForm()
  function onSubmit(data){
    const newJob = {
        id:Date.now(),
        company:data.company.trim(),
        role:data.role.trim(),
        status:data.status.trim(),
        date:new Date().toISOString().split("T")[0]
    }

    handleAddJob(newJob)
    reset()
    navigate("/dashboard")

  }
  return (
    <>
        <div className="addJobContainer">
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2>Add Job</h2>
                <p>Track your job application</p>

                <label>Company Name</label>
                <input type="text"
                placeholder="Enter company name"
                {...register("company",{
                    required:"Company name is required",
                    minLength:{
                        value:3,
                        message:"Minimum 3 letters require"
                    }
                })} />

                {errors.company &&
                 ( <p className="error">{errors.company.message}</p>)
                   
                }

                <label >Job Role</label>
                <input type="text"
                placeholder="Enter job role"
                {...register("role",{
                    required:"Job role is required"
                })}/>

                {errors.role && (<p className="error">{errors.role.message}</p>)}

                 <label >Application Status</label>
                 <select {...register("status",{
                    required:"Application Status is required"
                 })}>
                    <option value="">Select Status</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>

                 </select>
               
                {errors.status && (<p className="error">{errors.status.message}</p>)}
                <button type="submit">
                    Add Job
                </button>

            </form>



        </div>
    </>
  )
}

export default AddJob