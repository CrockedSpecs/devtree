import { Outlet } from "react-router-dom"
import { Toaster } from 'sonner'

export default function AuthLayout() {
    return (
        <>
            <div className="bg-slate-800">
                <div className="max-w-lg mx-auto pt-10 px-5">
                    <img src="/logo_crocked.svg" alt="logotipo devtrii" />
                    <div className="py-10">
                        <Outlet />
                    </div>
                </div>
            </div>
            <Toaster richColors />
        </>
    )
}
