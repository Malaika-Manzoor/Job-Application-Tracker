import {Routes,Route} from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import ErrorBoundries from './components/ErrorBoundries'



function App() {


  return (
    <>
     
     <Routes>
      <Route path="/" element={<SignUp />} />
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/login" element={<Login/>} />
        
        <Route path="/dashboard" element={<ErrorBoundries><Dashboard/></ErrorBoundries>} />
        
        <Route path="/add-job" element={<AddJob/>} />
     </Routes>
    </>
  )
}

export default App
