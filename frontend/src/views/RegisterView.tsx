import { Link } from "react-router-dom"
import { useForm } from 'react-hook-form'
import { } from 'react-hook-form'
import ErrorMessage from "../components/ErrorMessage"
import type { RegisterForm } from '../types'
import { isAxiosError } from "axios"
import { toast } from 'sonner'
import api from "../config/axios"

export default function RegisterView() {
    const initialValues: RegisterForm = {
        name: '',
        email: '',
        handle: '',
        password: '',
        password_confirmation: ''


    }
    const { register, watch, reset, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    const password = watch('password')


    const handleRegister = async (formData: RegisterForm) => {
        try {
            const { data } = await api.post('/auth/register', formData)
            toast.success(data)
            reset()
        }
        catch (error) {
            if (isAxiosError(error) && error.response) {
                toast.error(error.response.data.error)
            }
        }
    }
    return (
        <>

            <h1 className='text-3xl text-white font-bold'>Create Account</h1>
            <form
                onSubmit={handleSubmit(handleRegister)}
                className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
            >
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="name" className="text-2xl text-slate-500">Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Your Name"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('name', { required: ' your name is mandatory' })}

                    />
                    {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </div>
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="email" className="text-2xl text-slate-500">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="your E-mail"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('email', {
                            required: 'your email is mandatory',

                        })} />
                    {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </div>
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="handle" className="text-2xl text-slate-500">Handle</label>
                    <input
                        id="handle"
                        type="text"
                        placeholder="userName (no spaces)"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('handle', { required: ' your handle is mandatory' })} />
                    {errors.handle && <ErrorMessage>{errors.handle.message}</ErrorMessage>}

                </div>
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password" className="text-2xl text-slate-500">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Register Password"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('password', {
                            required: 'the password is mandatory',
                            minLength: {
                                value: 8,
                                message: "the password must be at least 8 characters"
                            }
                        })}
                    />
                    {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                </div>

                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password_confirmation" className="text-2xl text-slate-500">Repeat Password</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        placeholder="Repeat Password"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('password_confirmation', {
                            required: ' Repeat the password is mandatory',
                            validate: (value) => value === password || `Passwords are not matching`
                        })}
                    />
                    {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>}
                </div>

                <input
                    type="submit"
                    className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-700 rounded-lg font-bold cursor-pointer"
                    value='Create Account'
                />
            </form>
            <nav className="mt-10">
                <Link className="text-center text-white text-lg block"
                    to="/auth/login">Already have an account? Log In!</Link>
            </nav>

        </>
    )
}
