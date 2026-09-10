import { Link } from "react-router-dom"
export default function LoginView() {
    return (
        <div>
            <h1 className='text-3xl text-white font-bold'>Login</h1>
            <nav className="mt-10">
                <Link className="text-center text-white text-lg block"
                    to="/auth/register">No account? Register Here!</Link>
            </nav>
        </div>
    )
}
