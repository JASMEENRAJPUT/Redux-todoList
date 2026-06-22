import {createSlice} from '@reduxjs/toolkit';

const todoSlice = createSlice({
    name:"todoList",

    initialState:{
        todos:[],
    },

    reducers:{
         addTodo:(state,  action)=>{
            state.todos.push(action.payload)
         },
         deleteTodo:(state)=>{
            state.todos =[]
         }
    }
});

export const {addTodo , deleteTodo} = todoSlice.actions;
export default todoSlice.reducer;