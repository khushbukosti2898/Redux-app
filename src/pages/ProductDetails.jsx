import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { productSelector } from "../redux/slices/productSlice"
import { addToCart } from "../redux/slices/cartSlice"

export const ProductDetails = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const products = useSelector(productSelector)
    const product = products.find((p) => p.id === id)

    const addToCartHandler = () => {
        dispatch(addToCart(product))
    }

    if (!product) {
        return <p>No product found</p>
    }

    return <div className="mx-w-lg mx-auto p-6 bg-white shadow mt-8">
        <h3 className="font-bold text-xl mb-2">{product.name}</h3>
        <p>{product.price}</p>
        <p>{product.description}</p>
        <div className="flex gap-2">
            <button className="bg-green-500 px-3 py-1 mt-3 text-white" onClick={addToCartHandler}>Add to Cart</button>
        </div>
    </div>
}