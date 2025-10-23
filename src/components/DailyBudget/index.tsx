import React from 'react'
import styles from './dailybudget.module.css'


const formatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
})

interface DailyBudgetProps {
    value: number;
}

function DailyBudget({ value }: DailyBudgetProps) {
    return (
        <p className={styles.dailybudget}>
            {formatter.format(value)}
        </p>
    )
}

export default DailyBudget