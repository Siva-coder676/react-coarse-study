import { useContext, useState } from 'react';
import './App.css';
import SignUpForm from './components/SignUpForm';
import { Link, Routes, Route } from "react-router-dom";
import { AuthContext } from './AuthContext';


// function HomePage(){
//   return <h1>Home Page</h1>
// }

function Aboutpage() {
  return <h1>About Page</h1>
}

// function TodoList() {
//   const todos = [
//     { id: 1, text: "Learn JSX" },
//     { id: 2, text: "Understand Props" },
//     { id: 3, text: "Mastering State & Events" }
//   ];

//   return (
//     <div>
//       <h2>My React Todos</h2>

//       <ul>
//         {todos.map((todo) => (
//           <li key={todo.id}>{todo.text}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

function HomePage() {
  const {user}= useContext(AuthContext);
  return (
    <div style={{ padding: "0 1.5rem" }}>
      <h1>Home</h1>
         {user.isAuth? (<p>
          Welcome back ,{user.name}! 
         </p>):( <p>You are not logged in. Go to the login page to sign in.</p>)}
     
    </div>
  );
}

function Profilepage() {
  const {user}=useContext(AuthContext);
  return (
    <div style={{ padding: "0 1.5rem" }}>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Here you could show more user info from the context.</p>

    </div>
  );
}

function LoginPage() {
  const [name, setName] = useState("");
   const {user,login}= useContext(AuthContext);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
     login(name);
    // alert(`login:${name}`);
  }

  return (
    <div style={{ padding: "0 1.5rem" }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
        <label>
          Name
          <input type='text'
            placeholder='Type any name...'
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ paddingLeft: "0.5rem", marginLeft: "0.5rem" }}>

          </input>
        </label>
        <button type='submit' style={{ marginLeft: "0.5rem" }}> Log in </button>
      </form>
      {user.isAuth && <p style={{ marginTop: "0.5rem" }}> User Logged In</p>}
    </div>
  );
}

function Navbar() {
  const {user ,logout}=useContext(AuthContext);
  return (
    <header
      style={{
        padding: "1rem 1.5rem",
        marginBottom: "1rem",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <div>
        {!user.isAuth ?  <Link to="/login">Login</Link> :<button onClick={logout}>Logout</button>}
       
      </div>
    </header>
  );
}


function App() {
 const [user, setUser] = useState({ name: "", isAuth: false });
 function login(name){
  setUser({ name: name, isAuth: true })
 }

 function logout(){
  setUser({name:"",isAuth:false})
 }

  return (

    <div>
     
   
    <AuthContext.Provider value={{user,login,logout}}>
       <Navbar />
  <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/profile' element={<Profilepage />}></Route>
        <Route path='/login' element={<LoginPage />}></Route>
        <Route path='*' element={<h1>404 Found</h1>}></Route>
      </Routes>
    </AuthContext.Provider>
    
      {/* <div>Footer</div> */}
    </div>
  );
}

export default App;