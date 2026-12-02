const companies = [
    "Google", "Microsoft", "Amazon", "Meta", "Netflix",
    "Apple", "Adobe", "Spotify", "Uber", "Airbnb"
]

const roles = [
    "Frontend Developer",
    "React Developer",
    "Backend Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "Software Engineer"
]

const statuses = ["Applied", "Interview", "Offer", "Rejected"]
const dummyJobs = [];

for (let i = 1; i <= 60; i++) {
    dummyJobs.push({
        id:i,
        company:companies[(i-1) % companies.length],
        role:roles[(i-1) % roles.length],
        status:statuses[(i-1) % statuses.length],
        date:new Date().toISOString().split("T")[0]
    })
}

export default dummyJobs;