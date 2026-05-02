
import { Link } from 'react-router-dom'
import { Input } from '../ui'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { signUserFailure, signUserStart, signUserSuccess } from '../slice/auth'
import AuthService from '../service/auth'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const { isLoading, loggedIn } = useSelector(state => state.auth) 

  const loginHandler = async (e) => {
    e.preventDefault()
    dispatch(signUserStart())
    const user = {email, password}
    try {
      const response = await AuthService.loginUser(user)
      console.log(response)
      console.log(user)
      dispatch(signUserSuccess(response.user))
    } catch (error) {
      dispatch(signUserFailure(error))
    }
  }
  return (
    <div className='container'>
      <form className='text-center w-25 m-auto'> 
        <Link>
          <img src="https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo.svg" alt="" width={72} />
        </Link>
        <h1 className="h3 mb-3 fw-normal">Please Login</h1>
         <Input label="Email" type="email" state={email} setState={setEmail} />
         <Input label="Password" type="password" state={password} setState={setPassword} />
          <button className="btn btn-primary w-100 py-2" type="submit" disabled={isLoading} onClick={loginHandler}>{ isLoading ? 'Loading...' : 'Login'}</button>
        </form>
      </div>
  )
}

export default Login