import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { addToCart } from "../../redux/slices/cartSlice"

export const ProductCard = ({ product }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const viewDetails = () => {
        navigate(`/product/${product.id}`)
    }

    const addToCartHandler = () => {
        dispatch(addToCart(product))
    }

    return <div key={product.id} className="border rounded-lg relative shadow p-4 flex flex-col bg-white">
        <h3 className="font-bold">{product.name}</h3>
        <p>{product.price}</p>
        <p>{product.description}</p>
        <div className="flex gap-2">
            <button className="bg-blue-500 px-3 py-1 text-white" onClick={viewDetails}>View Details</button>
            <button className="bg-green-500 px-3 py-1 text-white" onClick={addToCartHandler}>Add to Cart</button>
        </div>
    </div>
}