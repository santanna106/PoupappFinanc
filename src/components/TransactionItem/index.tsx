import styles from './transactionItem.module.css';

interface TrasactionItemModel {
    description: string;
    value: number;
    date: string;
}

interface TransactionItemProps {
    item: TrasactionItemModel;
}

const formater = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })

export const TransactionItem = ({ item } : TransactionItemProps) => {

    const detailAddicionalClassName = item.value >= 0 ? styles.income : styles.expense

    return (
        <div className={styles.transaction}>
            <div className={[styles.details, detailAddicionalClassName].join(' ')}>
                <p>{item.description}</p>
                <p>{formater.format(item.value)}</p>
            </div>
            <div className={styles.date}>
                {new Date(item.date).toLocaleDateString('pt-BR')}
            </div>
        </div>
    )
}