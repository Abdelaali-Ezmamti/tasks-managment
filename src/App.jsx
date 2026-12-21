import { useState } from "react"
import TodoList from "./components/TodoList"
import AlertProvider from "./context/AlertContext"


function App() {

  return (
    <>
      <AlertProvider>
        <TodoList />
      </AlertProvider>
    </>
  )
}

export default App
