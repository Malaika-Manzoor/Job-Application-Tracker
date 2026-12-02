import {useState} from 'react'
import {getUser,saveUser} from './localStorage'
import { useNavigate,Link } from 'react-router-dom';
import "../styles/login.css";

function SignUp(){
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const side = '/public/images/job-seeker.png'

    const navigate = useNavigate()
    function handleSubmit(e){
        
        e.preventDefault()

        if(password!==confirmPassword){
            setError("Password do not match!!")
            return
        }


        const exitUser = getUser()
        if(exitUser && exitUser.email===email){
            setError("Account already exit!! please login")
            return
        }

        
        const userData = {
            fullName,
            email,
            password,
        }

        saveUser(userData)
        setSuccess("Account created successfully")
        navigate("/login")
        
        setTimeout(() => {
            setSuccess("")
            setError("")
        },2000);
        e.target.reset();
        setFullName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    }
    
    return(
        <> 
           <div className="container">
                <div className="formDiv">
                    <form onSubmit={handleSubmit}>
                        <h3>Create Account</h3>
                        <p>Start tarcking your job Application</p>
                        <label htmlFor="FullName">Full Name</label>
                        <input type="text" name="FullName" id="FullName" 
                        value={fullName}onChange={(e)=>setFullName(e.target.value)} required placeholder='Enter your Full Name'/>
                        <label htmlFor="Email">Email</label>
                        <input type="email" name="Email" id="Email"
                         value={email} onChange={(e)=>setEmail(e.target.value)} required placeholder='Enter your email' />
                        <label htmlFor="Password">Password</label>
                        <input type="password" name="Password" id="Password"
                        value={password} onChange={(e)=>setPassword(e.target.value)} 
                        required placeholder='Enter your pasword'
                        minLength={8}  pattern="(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}"
                        title="Password must contain uppercase, lowercase, number and special character"/>
                        <label htmlFor="Cp">Confirm Password</label>
                        <input type="password" name="Cp" id="Cp" 
                        value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}
                         placeholder='Enter Confirm Password' minLength={8} required />
                         {error && <p className='error'>{error}</p>}
                        <button type="submit">Create Account</button>
                        {success && <p className='success'>{success} </p>}
                        <p>Already Have Account?
                            <Link to={"/login"} >Login</Link>
                        
                        </p>
                    </form>
                </div>

                <div className="sideImge">
                    <p className='start'>
                        <span>Your Career Journey Starts Here!</span>
                        Keep all your job applications organized in one place.
                        Track your progress, manage interviews, and move closer to your dream job.
                        <i style={{color:"#1f468d"}}>Stay Organized. Stay Focused. Get Hired!</i>
                    </p>
                    <img src={side} />
                </div>
           </div>
            
        </>
    )
}
export default SignUp