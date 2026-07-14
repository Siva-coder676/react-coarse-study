import { useContext } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../data/product"
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


export default function HomePage() {
    const products=getProducts();

    const {user}=useContext(AuthContext);
    return <div className="page">


        <div className="home-hero">
            <h1 className="home-title">
                Welcome to ShopHub
            </h1>
            <p className="home-subtitle">Discover amazing products at great prices</p>
     
               
        </div>

        {/* <div style={{
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            marginTop:"-60px",
            marginBottom:"20px"
        }}>
            <p style={{
                
            }}>User:{user.email??"No User"}</p>
        </div> */}
        <div className="container">
            <h2 className="page-title">Our Products</h2>
            <div className="product-grid">
                {products.map((product)=>(
                   <ProductCard 
                    key={product.id}
                   product={product}/>

                        
                        
                ))}
            </div>
        </div>
    </div>
}