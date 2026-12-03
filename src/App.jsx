import {Routes,Route} from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import ErrorBoundries from './components/ErrorBoundries'
import ProtectedRoutes from './components/ProtectedRoutes'



function App() {


  return (
    <>
     
     <Routes>
      <Route path="/" element={<SignUp />} />
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/login" element={<Login/>} />
        
         <Route element={<ProtectedRoutes/>}>
        
            <Route path="/dashboard" element={<ErrorBoundries><Dashboard/></ErrorBoundries>} />
            <Route path="/add-job" element={<AddJob/>} />
        </Route>
     </Routes>
    </>
  )
}

export default App
