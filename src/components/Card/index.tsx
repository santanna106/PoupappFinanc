import React from 'react'
import styles from './card.module.css'

interface CardProps {
    children:React.ReactNode;
}

function Card({children}:CardProps) {
  return (
    <div className={styles.card}>
        {children}
    </div>
  )
}

export function CardHeader({children}:CardProps) {
  return (
    <div className={styles.header}>
        {children}
    </div>
  )
}

export function CardBody({children}:CardProps) {
  return (
    <div className={styles.body}>
        {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Body = CardBody

export default Card