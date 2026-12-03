import {useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {getUser,setLogin} from './localStorage'
import "../styles/signup.css";

function Login(){
    
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
  
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const side = '/images/job-seeker.png'
    const navigate = useNavigate()


    function handleSubmit(e){
        
        e.preventDefault()
        const user = getUser()

        if(!user){
            setError("No account found. Please sign up first.")
            return
        }


      
        if(user.email!==email || user.password !== password){
            setError("Invalid email or password")
            return
        }

        setSuccess("Account Login successfully")
        setLogin()
        navigate("/dashboard")
        
        setTimeout(() => {
            setSuccess("")
            setError("")
        },2000);
        e.target.reset();
        setEmail("");
        setPassword("");
        
        
    }
    
    return(
        <> 
           <div className="loginContainer">
                <div className="loginformDiv">
                    <form onSubmit={handleSubmit}>
                        <h3>Welcome Back</h3>
                        <p>Login to manage your job applications.</p>
                        <label htmlFor="Email">Email</label>
                        <input type="email" name="Email" id="Email"
                         value={email} onChange={(e)=>setEmail(e.target.value)} required placeholder='Enter your email' />
                        <label htmlFor="Password">Password</label>
                        <input type="password" name="Password" id="Password"
                        value={password} onChange={(e)=>setPassword(e.target.value)} 
                        required placeholder='Enter your pasword'
                        minLength={8}  pattern="(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}"
                        title="Password must contain uppercase, lowercase, number and special character"/>
                        
                         {error && <p className='error'>{error}</p>}
                        <button type="submit">Login</button>
                        {success && <p className='success'>{success} </p>}
                        <p>Didn't Have Account?
                            <Link to={"/signup"} >SignUp</Link>
                        
                        </p>
                    </form>
                </div>

                <div className="loginsideImge">
                    <p id='start'>
                        <span>Welcome Back to Your Career Journey!!</span>
                        Your next opportunity is waiting for you. Log in to keep track of your job applications, 
                        stay updated on interviews, and manage your career progress.
                        <i style={{color:"#1f468d"}}>Get Closer to Your Dream Job!</i>
                    </p>
                    <img src={side} />
                </div>
           </div>
            
        </>
    )
}
export default Login
