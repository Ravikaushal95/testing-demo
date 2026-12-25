import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from 'react-hook-form';
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
const Schema: any = yup.object().shape({
  email: yup.string().required().email(),
  password: yup.string().required()
})

const Login = () => {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  }: any = useForm({
    resolver: yupResolver(Schema),
  });
  const handleLogin = async (data: any) => {
    try {
      const res = await axios.post('http://localhost:3000/login', data)
      if (res.data?.success) {
        Swal.fire({
          title: "Login",
          text: res?.data?.message,
          icon: "success"
        })
        localStorage.setItem('token', JSON.stringify(res?.data?.token))
        navigate('/view-product')
      } else {
        Swal.fire({
          title: "Login",
          text: res?.data?.message,
          icon: "error"
        })
      }
    } catch (err) {
      Swal.fire({
        title: "Login",
        text: "Internal server Error",
        icon: "error"
      })
    }
  };
  return (



    <div className="main-login-page">

      <div className="login-background">

        {/* HEADER */}
        <div className="login-navbar">
          <div className="login-brand">
            <i className="bi bi-box-seam-fill"></i>
            <span>PRODUCTHUB</span>
          </div>

          <div className="login-menu">
            <i className="bi bi-list"></i> MENU
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="glass-login-card">

          <h2>LOGIN</h2>
          <p className="glass-subtitle">Enter your credentials to login</p>

          <div className="login-tabs">
            <button type="button" className="active-tab">Influencer</button>
            <button type="button">Brand</button>
          </div>

          <form onSubmit={handleSubmit(handleLogin)}>

            <div className="glass-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
              />
              {errors.email?.message && (
                <p className="glass-error">{errors.email?.message}</p>
              )}
            </div>

            <div className="glass-field">
              <label>Password</label>
              <div className="glass-password">
                <input
                  type="password"
                  placeholder="Enter your password"
                  {...register("password")}
                />
                <i className="bi bi-eye"></i>
              </div>
              {errors.password?.message && (
                <p className="glass-error">{errors.password?.message}</p>
              )}
            </div>

            <div className="glass-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit" className="glass-login-btn">
              Login
            </button>

          </form>

          <div className="glass-register">
            Don't have an account?
            <Link to="/">Register</Link>
          </div>

        </div>

      </div>

    </div>


  )
}

export default Login
