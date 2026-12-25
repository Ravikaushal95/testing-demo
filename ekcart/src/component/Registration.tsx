
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from 'react-hook-form';
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { BsBoxSeamFill, BsPersonPlusFill, BsPerson, BsEnvelope, BsTelephone, BsLock, BsArrowRight, BsList } from "react-icons/bs";

const Schema: any = yup.object().shape({
    name: yup.string().required(),
    email: yup.string().required().email(),
    password: yup.string().required()
})

const Registration = () => {
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
    }: any = useForm({
        resolver: yupResolver(Schema),
    });
    const handleRegister = async (data: any) => {
        try {
            const res = await axios.post('http://localhost:3000/register', data)
            if (res.data?.success) {
                Swal.fire({
                    title: "Registration",
                    text: res?.data?.message,
                    icon: "success"
                })
                navigate('/Login')
            } else {
                Swal.fire({
                    title: "Registration",
                    text: res?.data?.message,
                    icon: "error"
                })
            }
        } catch (err) {
            Swal.fire({
                title: "Registration",
                text: "Internal server Error",
                icon: "error"
            })
        }
    };


    return (
        <>

            <div className="main-login-page">
                <div className="login-background">

                    <div className="login-navbar">
                        <div className="login-brand">
                            <BsBoxSeamFill />
                            <span>PRODUCTHUB</span>
                        </div>

                        <div className="login-menu">
                            <BsList /> MENU
                        </div>
                    </div>

                    <div className="glass-login-card register-card">

                        <div className="register-icon">
                            <BsPersonPlusFill />
                        </div>

                        <h2>CREATE ACCOUNT</h2>
                        <p className="glass-subtitle">Create your account to get started</p>

                        <form onSubmit={handleSubmit(handleRegister)}>

                            <div className="glass-field">
                                <label>Full Name</label>
                                <div className="register-input">
                                    <BsPerson />
                                    <input type="text" placeholder="Enter your name" {...register('name')} />
                                </div>
                                {errors.name?.message && <p className="glass-error">{errors.name?.message}</p>}
                            </div>

                            <div className="glass-field">
                                <label>Email Address</label>
                                <div className="register-input">
                                    <BsEnvelope />
                                    <input type="email" placeholder="Enter your email" {...register('email')} />
                                </div>
                                {errors.email?.message && <p className="glass-error">{errors.email?.message}</p>}
                            </div>

                            <div className="glass-field">
                                <label>Phone Number</label>
                                <div className="register-input">
                                    <BsTelephone />
                                    <input type="tel" placeholder="Enter your phone number" {...register('phone')} />
                                </div>
                                {errors.phone?.message && <p className="glass-error">{errors.phone?.message}</p>}
                            </div>

                            <div className="glass-field">
                                <label>Password</label>
                                <div className="register-input">
                                    <BsLock />
                                    <input type="text" placeholder="Create your password" {...register('password')} />
                                </div>
                                {errors.password?.message && <p className="glass-error">{errors.password?.message}</p>}
                            </div>

                            <button type="submit" className="glass-login-btn register-submit">
                                Create Account <BsArrowRight />
                            </button>

                        </form>

                        <div className="glass-register">
                            Already have an account? <a href="/login">Login</a>
                        </div>

                    </div>

                </div>
            </div>

        </>
    )
}

export default Registration
