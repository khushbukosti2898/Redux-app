import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { currentUserSelector, logout } from "../../redux/slices/userSlice"
import { cartCountSelector } from "../../redux/slices/cartSlice"

export const Navbar = () => {
    const currentUser = useSelector(currentUserSelector)
    const cartCount = useSelector(cartCountSelector)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    console.log("cartCount", cartCount)

    const handleLogout = () => {
        dispatch(logout())
        navigate("login")
    }

    return <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
        <div className="flex gap-6 items-center">
            <Link className="hover:underline" to={"/"}>Home</Link>
            <Link className="hover:underline" to={"/cart"}>Cart {cartCount ? cartCount : ""}</Link>
        </div>
        <div className="flex gap-6 items-center">
            <span>{currentUser ? `Welcome ${currentUser.name}` : ""}</span>
            <button className="bg-red-500 px-3 py-1" onClick={handleLogout}>Logout</button>
        </div>
    </nav>
}