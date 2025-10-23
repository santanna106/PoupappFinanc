import React from 'react'
import styles from './button.module.css'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode
}

function Button({ children, ...props }: ButtonProps) {
    return (
        <button {...props} className={styles.btn}>
            {children}
        </button>
    )
}

export default Button