import "./Register.css";
import React,{useState} from "react";
import { Link,useNavigate } from "react-router-dom";
function Register() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const[message,setmessage]=useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setmessage("")

    try{
      const response = await fetch('http://localhost:5000/api/auth/register',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({
          name:name,
          mobile:mobile,
          email:email,
          password:password,
        }),
      })

      const data = await response.json()
      if (response.ok){
        setmessage("Registration successful! Redirecting to login...")

        setTimeout(() => {
          navigate("/login")
        }, 2000);
      }
      else{
        setmessage(data.message || "Registration failed.")
      }
    }
    catch (err){
    console.log('Registration fetch error:',err)
    setmessage("Failed to connect to the server. Please try again later.")
    }
  };

  return (
    <div className="register-page">
      <div className="register-box">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
         
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="floatingName"
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <label htmlFor="floatingName">Name</label>
          </div>

          
          <div className="form-floating mb-3">
            <input
              type="tel"
              className="form-control"
              id="floatingMobile"
              placeholder="Enter your mobile number"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength="10"
              onChange={(e) => setMobile(e.target.value)}
              value={mobile}
            />
            <label htmlFor="floatingMobile">Mobile Number</label>
          </div>

         
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="floatingEmail"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <label htmlFor="floatingEmail">Email Address</label>
          </div>

         
          <div className="form-floating mb-4">
            <input
              type="password"
              className="form-control"
              id="floatingPassword"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            <label htmlFor="floatingPassword">Password</label>
          </div>
          {message && (
            <div className="alert alert-info" role="alert">
              {message}
            </div>
          )}
          
          <button className="btn btn-primary w-100 register-btn">
            Register
          </button>
        </form>

        
        <Link to="/login" className="login-link">
          Already registered? Go to Login
        </Link>
      </div>
    </div>
  );
}

export default Register;
