import { Link } from "react-router-dom";

export default function Navbar() {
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

        <div>
          <div
            style={{
              display: "flex",
              gap: "1rem",
            }}
          >
            <Link
              to="/login"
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
              to="/signup"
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
        </div>
      </div>
    </nav>
  );
}