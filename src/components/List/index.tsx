// src/components/List/index.jsx 
import styles from './list.module.css'

interface ListProps 
  extends React.HTMLAttributes<HTMLUListElement> {
    className?:string;
   
}

export const List = ({ 
    children,
    className,
    ...props }:ListProps) => {
    return (
        <ul
            className={`${styles.list}
            ${className || ''}`}
            {...props}
        >
            {children}
        </ul>
    )
} 