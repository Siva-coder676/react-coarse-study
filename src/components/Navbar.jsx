import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

     return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      style={{
        padding: "1rem",
        borderBottom: "1px solid #ddd",
        backgroundColor: "#fff",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontSize: "1.6rem",
            fontWeight: "bold",
            color: "#333",
            textDecoration: "none",
          }}
        >
          ShopHub
        </Link>

        {/* Navigation */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: "#333",
              fontWeight: "500",
            }}
          >
            Home
          </Link>

          <Link
            to="/checkout"
            style={{
              textDecoration: "none",
              color: "#333",
              fontWeight: "500",
            }}
          >
            Cart
          </Link>
        </div>

        {/* Auth Section */}
        {!user ? (
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: "0.8rem",
              width: isMobile ? "100%" : "auto",
              justifyContent: "center",
            }}
          >
            <Link
              to="/auth"
              state={{ mode: "login" }}
              style={{
                padding: "10px 20px",
                border: "1px solid #333",
                borderRadius: "5px",
                textDecoration: "none",
                color: "#333",
                textAlign: "center",
              }}
            >
              Login
            </Link>

            <Link
              to="/auth"
              state={{ mode: "signup" }}
              style={{
                padding: "10px 20px",
                background: "#007bff",
                color: "#fff",
                borderRadius: "5px",
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Signup
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center",
              gap: "0.8rem",
              textAlign: "center",
            }}
          >
            <span>Hello, {user.email}</span>

            <button
              onClick={logout}
              style={{
                padding: "8px 16px",
                background: "#dc3545",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}