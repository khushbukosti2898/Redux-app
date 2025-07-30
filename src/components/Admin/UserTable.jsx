export const UserTable = ({ users, onDelete, onUpdate }) => {
    return <table className="bg-white rounded min-w-full">
        <thead className="bg-gray-100">
            <tr>
                <th className="py-2 px-4 text-left">ID</th>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Actions</th>
            </tr>
        </thead>
        <tbody>
            {users.map((user) => {
                return <tr key={user.id} className="border-b">
                    <td className="py-2 px-4">{user.id}</td>
                    <td className="py-2 px-4">{user.name}</td>
                    <td className="py-2 px-4">{user.email}</td>
                    <td className="py-2 px-4 flex gap-2">
                        <button className="bg-yellow-500 px-3 py-1 rounded" onClick={() => onUpdate(user.id)}>Edit</button>
                        <button className="bg-red-500 px-3 py-1 rounded" onClick={() => onDelete(user.id)}>Delete</button>
                    </td>
                </tr>
            })}
        </tbody>
    </table>
}