import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { addUser, currentUserListSelector, deleteUser, setUsers, updateUser } from "../redux/slices/userSlice";

import usersMock from "../utils/mockUsers.json"
import { UserTable } from "../components/Admin/UserTable";

export const Admin = () => {
    const dispatch = useDispatch()
    const users = useSelector(currentUserListSelector)

    useEffect(() => {
        dispatch(setUsers(usersMock))
    }, [])

    const [user, setUser] = useState({
        name: "",
        email: "",
        role: "user"
    })

    const handleChange = (e) => {
        setUser((form) => ({
            ...form,
            [e.target.name]: e.target.value,
        }));
    };

    const onUpdate = (id) => {
        setUser(users.find((u) => u.id === id))
    }

    const onDelete = (id) => {
        dispatch(deleteUser(id))
    }

    const saveUser = (e) => {
        e.preventDefault()
        if (user.id) {
            dispatch(updateUser(user))
        } else {
            dispatch(addUser({
                ...user, id: new Date().toISOString()
            }))
        }
        setUser({
            name: "",
            email: "",
            role: "user"
        })
    }

    return <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Admin Dashboard - User Management</h1>
        <p className="mb-4">Manage your users</p>
        <form onSubmit={saveUser} className="space-y-4 bg-white p-4 rounded ">
            <div className="flex flex-col">
                <label className="mb-1 font-medium">Name</label>
                <input
                    className="border rounder px-2 py-1"
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                    type="text"
                    required
                />
            </div>
            <div className="flex flex-col">
                <label className="mb-1 font-medium">Email</label>
                <input
                    className="border rounder px-2 py-1"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                    type="text"
                    required
                />
            </div>
            <div className="flex flex-col">
                <label className="mb-1 font-medium" required>Role</label>
                <select name="role" onChange={handleChange} value={user.role} className="border rounded px-2 py-1">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">{user?.id ? "Edit" : "Add"}</button>
        </form>
        <UserTable users={users} onDelete={onDelete} onUpdate={onUpdate} />
    </div>
}