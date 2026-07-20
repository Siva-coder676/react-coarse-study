import { Link } from "react-router-dom";
import{useCart} from "../context/CartContext"

export default  function  ProductCard({product}){
    const{addToCart,cartItems}=useCart();
    const productInCart=cartItems.find((item)=>item.id===product.id);
     const productQuantityLabel = productInCart
    ? `(${productInCart.quantity})`
    : "";
    return (
         <div className="product-card" key={product.id}>
                        <img src={product.image} className="product-card-image"/>
                        <div className="product-card-content">
                            <h3>
                               {product.name}
                            </h3>
                            <p>${product.price}</p>
                            <div className="product-card-actions">
                                  <Link className="btn btn-secondary" to={`/products/${product.id}`}>View details</Link>
                                <button className="btn btn-primary" onClick={()=>addToCart(product.id)}>Add to Cart {productQuantityLabel} </button>
                                 </div>
                            
                            </div>
                           

                        </div>
    );

}