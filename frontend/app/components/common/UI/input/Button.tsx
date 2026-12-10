import type React from "react"
import { tv, type VariantProps } from "tailwind-variants"


interface ButtonProps extends ButtonTvProps {
    type? : "submit" | "reset" | "button"
    onClick? : React.MouseEventHandler
    onSubmit? : React.SubmitEventHandler
    children? : React.ReactNode
}

const ButtonTv = tv({
    base : "p-2 items-center justify-center flex border button-light-hover",
    variants : {
        rounded : {
            lg : "rounded-lg",
            full : "rounded-full"
        }
    },
    defaultVariants : {
        rounded : "lg"
    }
})


type ButtonTvProps = VariantProps<typeof ButtonTv>

export default function Button({type, onClick, onSubmit, rounded, children}:ButtonProps ){
    return(
        <button 
        type={type}
        onClick={onClick}
        onSubmit={onSubmit}
        className={ButtonTv({rounded})}>
            {children}
        </button>
    )
}