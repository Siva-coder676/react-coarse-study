import { Link } from "react-router-dom";
export default  function  ProductCard({product}){
    return (
         <div className="product-card" key={product.id}>
                        <img src={product.image} className="product-card-image"/>
                        <div className="product-card-content">
                            <h3>
                               {product.name}
                            </h3>
                            <p>${product.price}</p>
                            <div className="product-card-actions">
                                  <Link className="btn btn-secondary">View details</Link>
                                <button className="btn btn-primary">Add to Cart</button>
                                 </div>
                            
                            </div>
                           

                        </div>
    );

}