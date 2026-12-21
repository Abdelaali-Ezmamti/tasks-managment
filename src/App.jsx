import { useState } from "react"
import TodoList from "./components/TodoList"

import { AlertContext } from "./context/AlertContext"
import CompAlert from "./components/CompAlert"

function App() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  function showAlert(message) {
    setMessage(message)
    setOpen(true)
    setTimeout(() => {
      setOpen(false)
    }, 2000)
  }

  return (
    <>
      <AlertContext.Provider value={{ showAlert }}>
        <CompAlert open={open} message={message} />
        <TodoList />
      </AlertContext.Provider>

    </>
  )
}

export default App
