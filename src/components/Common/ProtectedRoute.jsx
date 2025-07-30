import { useSelector } from "react-redux"
import { currentUserSelector } from "../../redux/slices/userSlice"
import { Navigate } from "react-router-dom"

export const ProtectedRoute = ({ children, onlyAdmin }) => {
    const currentUser = useSelector(currentUserSelector)

    if (!currentUser) {
        return <Navigate to="/login" />
    }

    if (onlyAdmin && currentUser.role !== "admin") {
        return <Navigate to="/" />
    }

    return children
}