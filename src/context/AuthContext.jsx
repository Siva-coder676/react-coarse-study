import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  // Load current user from localStorage on initial render
  const [user, setUser] = useState(() => {
    const currentUser = localStorage.getItem("currentUserItem");

    return currentUser ? JSON.parse(currentUser) : null;
  });

  // ==========================
  // SIGN UP
  // ==========================
  function signUp(email, password) {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    // Check if email already exists
    const existingUser = users.find(
      (u) => u.email === email
    );

    if (existingUser) {
      return {
        success: false,
        error: "Email already exists",
      };
    }

    const newUser = {
      email,
      password,
    };

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    // Save logged in user
    const currentUser = {
      email,
    };

    localStorage.setItem(
      "currentUserItem",
      JSON.stringify(currentUser)
    );

    setUser(currentUser);

    return {
      success: true,
    };
  }

  // ==========================
  // LOGIN
  // ==========================
  function login(email, password) {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const existingUser = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (!existingUser) {
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    const currentUser = {
      email: existingUser.email,
    };

    localStorage.setItem(
      "currentUserItem",
      JSON.stringify(currentUser)
    );

    setUser(currentUser);

    return {
      success: true,
    };
  }

  // ==========================
  // LOGOUT
  // ==========================
  function logout() {
    localStorage.removeItem("currentUserItem");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signUp,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth(){
  const context=useContext(AuthContext);
  return context;
}