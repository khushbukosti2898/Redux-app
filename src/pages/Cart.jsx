import { useDispatch, useSelector } from "react-redux"
import { cartSelector, removeFromCart, updateQuantity } from "../redux/slices/cartSlice"

export const Cart = () => {
    const dispatch = useDispatch()
    const cartItems = useSelector(cartSelector)

    const total = cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

    const handleQuantity = (id, quantity) => {
        dispatch(updateQuantity({ id, quantity }))
    }

    return (
        <div className="max-w-lg mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Your cart</h1>
            {cartItems?.length == 0 ? <p>Cart is empty</p> :
                <table className="bg-gray-100 min-w-full bg-white rounded shadow">
                    <thead>
                        <th className="py-2 px-4">Product</th>
                        <th className="py-2 px-4">Price</th>
                        <th className="py-2 px-4">Quantity</th>
                        <th className="py-2 px-4">Total</th>
                        <th className="py-2 px-4">Action</th>
                    </thead>
                    <tbody>
                        {cartItems.map((item) => {
                            return <tr className="border-b">
                                <td className="py-2 px-4">{item.name}</td>
                                <td className="py-2 px-4">{item.price}</td>
                                <td className="py-2 px-4">
                                    <input type="number" name="quantity" value={item.quantity} onChange={(e) => handleQuantity(item.id, parseInt(e.target.value))} className="w-16" />
                                </td>
                                <td className="py-2 px-4">{item.price * item.quantity}</td>
                                <td className="py-2 px-4">
                                    <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => dispatch(removeFromCart(item))}>Remove</button>
                                </td>

                            </tr>
                        })}
                    </tbody>
                </table>
            }
            <h4 className="mt-4">Total: {total}</h4>
        </div>
    )
}