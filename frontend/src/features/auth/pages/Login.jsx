
import "../form.auth.scss"

const Login=()=>{

  const handleSubmit=(e)=>{
    e.preventDefault()
  }
  return(
   <main>
    <div className="form-container">
      <h1>Login</h1>

      

      <form  onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name='email'
placeholder='Enter email address' required/>   
     </div>
     <div className="input-group">
      <label htmlFor="password">Password</label>
      <input type="password" id="password" name="password" placeholder="Enter Password"/>
     </div>
     <button type="submit" className="button primary-button">Login</button>
      </form>
    </div>
   </main>
  )
}

export default Login