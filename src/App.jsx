// import React, { useEffect, useState } from "react";
// import API from "./Axios";
// import Fetch from "./componet/Fetch";

// function App() {
//   const [todo, setTodo] = useState([]);
//  const [editId,setEditId]=useState(null)
//  const [editText,setEditText]=useState("")



//   async function getTodos() {
//     try {
//       const res = await API.get("/todos");
//       setTodos(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   useEffect(() => {
//     getTodos();
//   }, []);

//   async function addTodo() {
//     if (todo ==="") return;

//     try {
//       const newTodo = {
//         text: todo,
//       };

//       await API.post("/todos", newTodo);

//       setTodo("");
//       getTodos();
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function deleteTodo(id) {
//     try {
//       await API.delete(`/todos/${id}`);
//       getTodos();
//     } catch (error) {
//       console.log(error);
//     }
//   }
//   const startEdit = (item) => {
//     setEditId(item.id);
//     setEditText(item.text);
//   };
//    const updateTodo = async (id) => {
//     try {
//       await API.put(`/todos/${id}`, {
//         text: editText,
//       });

//       setEditId(null);
//       setEditText("");

//       getTodos();

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div>
//       <h1>Todo App</h1>

//       <input
//         type="text"
//         placeholder="Enter Todo"
//         value={todo}
//         onChange={(e) => setTodo(e.target.value)}
//       />

//       <button onClick={addTodo}>Add </button>

//       {todo.map((item) => (
//           <div key={item.id}>

//         {
//               editId === item.id ? (
//                 <>
//                   <input
//                     value={editText}
//                     onChange={(e) => setEditText(e.target.value)}
//                   />

//                   <button onClick={() => updateTodo(item.id)}>Save</button>
//                 </>
//               ) : (
//                 <>
//                   <h3>{item.text}</h3>

//                   <button onClick={() => startEdit(item)}>Edit</button>

//                   <button onClick={() => deleteTodo(item.id)}>Delete</button>
// </>
//   )
//    }

   
//    </div>
//    ))
// }
// </div>
//   );
// }

// export default App;





import React from 'react'
import Fetch from './componet/Fetch'

function App() {
  return (
    <div>
      <Fetch/>
    </div>
  )
}

export default App
