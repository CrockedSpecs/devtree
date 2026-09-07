import { NavLink, Link } from "react-router-dom"
export default function RegisterView() {
    return (
        <>

            <h1 className='text-6xl'>Register view</h1>
            <nav>
                <Link to="/auth/login">¿Ya tienes cuenta? Inicia sesion</Link>
            </nav>

        </>
    )
}
