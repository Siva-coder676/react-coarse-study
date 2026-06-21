import { useState } from 'react';
import './App.css';
import SignUpForm from './components/SignUpForm';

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

function App() {
  return (
    <div>
      <SignUpForm />
    </div>
  );
}

export default App;