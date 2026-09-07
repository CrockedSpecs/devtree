import { NavLink, Link } from "react-router-dom"

export default function LoginView() {
    return (
        <div>
            <h1 className='text-6xl'>login view</h1>
            <nav>
                <Link to="/auth/register">¿No tienes cuenta? crea una aqui</Link>
            </nav>
        </div>
    )
}
