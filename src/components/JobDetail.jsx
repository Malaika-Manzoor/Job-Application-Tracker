import "../styles/jobdetail.css"
function JobDetail({job,onClose}) {
  return (
    <>
        <div className="modal">
            <div className="content">
                <button onClick={onClose}>X</button>
                <h2>Job Detail</h2>
                <h3>{job.company}</h3>
                <p>Role: {job.role}</p>
                <p>Status: {job.status}</p>
                <p>Date: {job.date}</p>

            </div>
        </div>
    </>
  )
}

export default JobDetail