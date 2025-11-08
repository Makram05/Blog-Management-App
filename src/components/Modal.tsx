import type { FC, ReactNode } from "react"


const Modal:FC<{children:ReactNode,onClose:()=>void}> = ({children,onClose}) => {
  return (
    <div className="fixed inset-0 flex bg-black opacity-70 items-center justify-center">
        <div className="bg-white shadow rounded-lg p-4 relative">
            <button onClick={onClose} className="absolute top-2 right-2 text-black font-bold">X</button>
            {children}
        </div>
    </div>
  )
}

export default Modal