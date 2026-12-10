import type { ReactNode } from "react"

// Warum nicht children:string?
// Weil es dann nur Zeichenketten akzeptiert.
// Mit React Node akzeptiert es auch Bilder und Elemente

type ButtonProps = {
  children?: ReactNode;
  onClick: () => void;
  classProps?: string;
}

const Button = ({ children, onClick, classProps }: ButtonProps) => {

  const btnClasses = `${classProps || ""} m-1 border-2 rounded-lg border-scaletta px-4 py-2 cursor-pointer hover:my-0 hover:px-5 hover:py-3 transition-all`

  return (
    <button className={btnClasses}
      type='button' onClick={onClick}>
      {children}
    </button>
  )
}

export default Button