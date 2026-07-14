import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [mode, setMode] = useState("signup");
  const[error,setError]=useState(null);
const { signUp, login, user,logout } = useContext(AuthContext);

const navigate=useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

function onSubmit(data) {
  setError(null);
  let result;

  if (mode === "signup") {
    result=signUp(data.email, data.password);
  } else {
    result=login(data.email, data.password);
  }
  if(result.success){
   navigate("/");
  }
  else{
    setError(result.error);
  }
  console.log(result);
}

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <h1 className="page-title">
            {mode === "signup" ? "Sign Up" : "Login"}

              
          </h1>

          <p>{user?.email ?? ""}</p>

          <button onClick={()=>logout()}>Logout</button>

          <form
            className="auth-form"
            onSubmit={handleSubmit(onSubmit)}
          >
            {error&&<div className="error-message">{error}</div>}
            <div className="form-group">
              <label className="form-label">
                Email
              </label>

              <input
                className="form-input"
                type="email"
                id="email"
                {...register("email", {
                  required: "Email is required",
                })}
              />

              {errors.email && (
                <span className="form-error">{errors.email.message}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                Password
              </label>

              <input
                className="form-input"
                type="password"
                id="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                  maxLength: {
                    value: 12,
                    message: "Password must be less than 12 characters",
                  },
                })}
              />

              {errors.password && (
                <span className="form-error">{errors.password.message}</span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-large"
            >
              {mode === "signup" ? "Sign up" : "Log in"}
            </button>
          </form>

          <div className="auth-switch">
            {mode === "signup" ? (
              <p>
                Already have an account?{" "}
                <span
                  className="auth-link"
                  onClick={() => setMode("login")}
                >
                  Login
                </span>
              </p>
            ) : (
              <p>
                Don't have an account?{" "}
                <span
                  className="auth-link"
                  onClick={() => setMode("signup")}
                >
                  Sign Up
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}