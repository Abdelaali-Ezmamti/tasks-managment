import { createContext, useContext, useState } from "react";
import CompAlert from "../components/CompAlert";

const AlertContext = createContext({})

const AlertProvider = ({ children }) => {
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
        <AlertContext.Provider value={{ showAlert }}>
            <CompAlert open={open} message={message} />
            {children}
        </AlertContext.Provider>
    )
}
export default AlertProvider;

export const useAlert = () => {
    return useContext(AlertContext)
}