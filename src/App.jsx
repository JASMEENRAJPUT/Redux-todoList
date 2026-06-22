import {useSelector , useDispatch} from 'react-redux';
import {addTodo , deleteTodo} from './features/todoSlice';
import {useState} from 'react'

export default function App(){
  const [input , setInput]= useState("")
  const todos = useSelector((state)=>state.todoList.todos)
  const dispatch = useDispatch();
  return(
    <>
    <div className="flex-colS items-center justify-center min-h-screen bg-gray-100 px-4 py-5">
      Write Here<input onChange={(e)=>setInput(e.target.value)}value={input} placeholder="enter todo here" name="todo"
       type="text" className=" m-2 w-xl px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus: ring-blue-500" />
      <button className=" bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors"onClick={()=>dispatch(addTodo(input) ,setInput(""))}> Add Todo</button>
      <button className="m-2 bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors"onClick={()=>dispatch(deleteTodo(input))}> Delete Todo</button>
       <ul>
      {todos.map((item, index) => (
      <li key={index}>{index+1}. {item}</li>
    ))}
          </ul>

   </div>

   </>

  )
}