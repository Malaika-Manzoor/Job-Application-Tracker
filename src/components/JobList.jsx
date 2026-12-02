import useJob from "../hook/useJob"
import JobItems from "./JobItems"

function JobList({filter}) {
    const {jobs,handleDelete,handleUpdate} = useJob()
    const filtered =filter==="All"?jobs:jobs.filter((job)=>job.status===filter)
  return (
    
    <>
        <div className="jobList">
            {filtered.map((job)=>(
            <JobItems
              key={job.id}
              job={job}
              onDelete={handleDelete}
              onUpdate={handleUpdate}

            
            />
        ))}

        </div>
        
    </>
  )
}

export default JobList