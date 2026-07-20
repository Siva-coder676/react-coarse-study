
import { Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext'


export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav
      style={{
        padding: "1rem 2rem",
        borderBottom: "1px solid #ddd",
        backgroundColor: "#fff",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <Link
          to="/"
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#333",
            textDecoration: "none",
          }}
        >
          ShopHub
        </Link>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
          }}
        >
          <Link
            to="/"
            style={{
              color: "#333",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Home
          </Link>

          <Link
            to="/checkout"
            style={{
              color: "#333",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Cart
          </Link>
        </div>

        {!user ? <div>
          <div
            style={{
              display: "flex",
              gap: "1rem",
            }}
          >
            <Link
              to="/auth"
               state={{ mode: "login" }}
              
              style={{
                padding: "8px 16px",
                border: "1px solid #333",
                borderRadius: "4px",
                textDecoration: "none",
                color: "#333",
              }}
            >
              Login
            </Link>

            <Link
              to="/auth"
              state={{mode:"signup"}}

              style={{
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "#fff",
                borderRadius: "4px",
                textDecoration: "none",
              }}
            >
              Signup
            </Link>
          </div>
        </div> : (<div className="navbar-user">
          <span className="navbar-greeting">
            Hello, {user.email}
          </span>
          <button className="btn btn-secondary"
            onClick={logout}>Logout</button>
        </div>)}


      </div>
    </nav>
  );
}