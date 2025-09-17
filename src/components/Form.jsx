import React, { useState, useRef, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const Form = () => {
    const [todo, setTodo] = useState("")
    const [todos, setTodos] = useState([])
    const [showFinished, setShowFinished] = useState(false)

    // useEffect(() => {
    //     let todoString = localStorage.getItem("todos")
    //     if (todoString) {
    //         let todos = JSON.parse(localStorage.getItem("todos"))
    //         setTodos(todos)
    //     }
    // }, [])

    // const saveToLoS = () => {
    //     // localStorage is an object that store the items so when the browser closed or refresh that item stored in local storage 
    //     // Here setItem is a method through this localStorage save data in key value pair
    //     // setItem("todos") that todos is a key and JSON.stringify(todos) is a value
    //     // local storage doesn't store object or array so we convrt it using JSON.stringify method in string 
    //     // After that it store items like -
    //     // const todos = [{ todo: "Buy milk", isCompleted: false }];
    //     // After JSON.stringify(todos), it will look like:
    //     // '[{"text":"Buy milk","completed":false}]'
    //     console.log(todos.length);

    //     localStorage.setItem("todos", JSON.stringify(todos))
    // }

    const handleChange = (e) => {
        setTodo(e.target.value)
    }

    const handledCheckbox = (e) => {
        let id = e.target.name
        let index = todos.findIndex(item => {
            return id === item.id
        })
        let newToDos = [...todos]
        if (newToDos[index].isCompleted == false) {
            newToDos[index].isCompleted = true
        } else {
            newToDos[index].isCompleted = false
        }
        setTodos(newToDos)
        // saveToLoS()
    }


    const handledDelete = (id) => {
        if (confirm("Are you sure?")) {
            let newToDos = todos.filter(item =>
                item.id != id
            )
            setTodos(newToDos)
            console.log(newToDos.length);
        }

        console.log(todo);

        console.log("RInku");


        // saveToLoS()
    }


    const handledAdd = () => {

        setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
        setTodo("")

        // saveToLoS()
    }

    const handledEdit = (e, id) => {
        let t = todos.filter(i => i.id === id)
        setTodo(t[0].todo)

        let newToDos = todos.filter(item =>
            item.id != id
        )
        setTodos(newToDos)
        // saveToLoS()
    }

    const toggleFinished = () => {
        setShowFinished(!showFinished)
    }

    return (
        <>
            <div className="container mx-auto bg-gray-700 p-3 my-5 rounded-2xl min-h-[550px] w-[300px] sm:w-[550px] md:mx-auto ">
                <div className="addtodos">
                    <h2 className='text-lg my-3 font-bold text-white '>Add a to-do</h2>
                    <input onChange={handleChange} value={todo} type="text" className='bg-white border-2 sm:w-[500px] px-2 py-2 rounded-2xl' />
                    <button disabled={todo.length <= 0} onClick={handledAdd} className='bg-white py-2 px-10 disabled:cursor-not-allowed rounded-xl cursor-pointer hover:bg-amber-50 my-3 ms-20 md:mx-50 ' >Save</button>
                </div>
               <p className='text-white'><input onChange={toggleFinished} type="checkbox" checked={showFinished} className='w-5'/> Show Finished To-dos</p>
                <h1 className='font-bold text-2xl my-2 text-white'>Your Todos</h1>
                <div className="todos">
                    {todos.length === 0 && <h1 className='text-lg text-white'> No To-dos in the list</h1>}
                    {todos.map(item => {       
                        return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex w-[400px] justify-between my-3">
                            <input name={item.id} type="checkbox" className='w-5' checked={item.isCompleted} onChange={handledCheckbox} id='' />
                            <div className={item.isCompleted ? "line-through ms-3   text-white" : "ms-3  text-white"}>{item.todo}</div>
                            <div className="buttons flex h-full -me-30 ">
                                <button onClick={(e) => { handledEdit(e, item.id) }} className='bg-white  py-1  px-5 rounded-xl cursor-pointer hover:bg-amber-50 '><FaEdit/>  </button>
                                <button onClick={() => { handledDelete(item.id) }} className='bg-white py-0.5 px-3 rounded-xl cursor-pointer hover:bg-amber-50 mx-3 '><MdDelete /></button>
                            </div>

                        </div>
                    })}
                </div>
            </div>

        </>
    )
}

export default Form
