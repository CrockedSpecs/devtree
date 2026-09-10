import { Link } from "react-router-dom"
export default function MainView() {
    return (
        <div>
            <h1 className='text-3xl text-white font-bold'>main view</h1>
            <nav className="mt-10">
                <Link className="text-center text-white text-lg block"
                    to="/auth/register">No account? Register Here!</Link>
            </nav>
            <nav className="mt-10">
                <Link className="text-center text-white text-lg block"
                    to="/auth/login">login</Link>
            </nav>
        </div>
    )
}
