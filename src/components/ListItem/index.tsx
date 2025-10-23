// src/components/ListItem/index.jsx 
import { Children } from 'react'
import styles from './listitem.module.css'

interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
    children:React.ReactNode;
    className?:string;
}

export const ListItem = ({ children, className, ...props }: ListItemProps) => {
    return (
        <li className={`${styles.item} ${className || ''}`} {...props}>
            {children}
        </li>
    )
} 