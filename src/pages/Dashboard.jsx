import {useState} from 'react'
import NavBar from '../components/NavBar'
import WelcomeBanner from '../components/WelcomeBanner'
import JobList from '../components/JobList'
import FilterButton from '../components/FilterButton'

function Dashboard() {
  const [filter,setFilter] = useState("All")
  return (
    <>
        <NavBar/>
        <WelcomeBanner/>
        <FilterButton onFilterChange={setFilter} />
        <JobList filter={filter}/>
    </>
  )
}

export default Dashboard