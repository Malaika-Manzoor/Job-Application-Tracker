import "../styles/jobcard.css"
import React,{lazy,Suspense, useState} from "react"
import styled from "styled-components"
const JobDetail = lazy(()=>import("./JobDetail"))


const JobCard = styled.div`
    background: white;
    padding: 22px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    box-shadow: 0 4px 12px rgba(0,0,0,0.06);
    transition: 0.3s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.1);
    }
`
const CompanyName = styled.h3`
    color: #1e293b;
    font-size: 20px;
    margin-bottom: 10px;
`
const JobText = styled.p`
    color: #64748b;
    font-size: 14px;
    margin: 8px 0;

`

const JobStatus  = styled.select`

    width: 100%;
    padding: 10px;
    margin-top: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    cursor: pointer;

`

const DeleteButton = styled.button`
    width: 100%;
    padding: 10px;
    margin-top: 12px;
    background: #ef4444;
    color: white;
    border: none;
    border-radius: 7px;
    cursor: pointer;

    &:hover {
        background: #dc2626;
    }
`
const DetailButton = styled.button`
    width: 100%;
    padding: 10px;
    margin-top: 18px;
    background: #6632c7;
    color: white;
    border: none;
    border-radius: 7px;
    cursor: pointer;

    &:hover {
        background: #674cb1;
    }

`

function JobItems({job,onDelete,onUpdate}) {
    const [showDetail, setShowDetail] = useState(false)

  return (
    <>
        <JobCard>
            <CompanyName>{job.company}</CompanyName>
            <JobText>{job.role}</JobText>
            <JobText>{job.date}</JobText>
            <JobStatus  className={`statusDropdown ${job.status.toLowerCase()}`} value={job.status} onChange={(e)=>onUpdate(job.id,e.target.value)} >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>    
            </JobStatus>
            
            <DetailButton onClick={()=>setShowDetail(true)} >View Detail</DetailButton>
            <DeleteButton onClick={()=>onDelete(job.id)}>Delete</DeleteButton>
            {showDetail && (
                <Suspense fallback={(<p>Loading Detail...</p>)}>
                    <JobDetail
                        job={job}
                        onClose={()=>setShowDetail(false)}
                    />

                </Suspense>
            )}
        </JobCard>            
              
 
    </>
  )
}

export default React.memo(JobItems)