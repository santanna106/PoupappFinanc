import { IconBank } from  '../incos'
import styles from './account.module.css'

const formatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
})

interface TAccont {
    bank: string;
    balance: number;
}

interface AccountProps {
    account:TAccont;
}



export const Account = ({ account }:AccountProps) => {
    return (
        <div className={styles.account}>
            <div>
                <p className={styles.bank}>
                    <IconBank />
                    <strong>{account.bank}</strong>
                </p>
            </div>
            <div className={styles.details}>
                <p><strong>Saldo</strong></p>
                <p>{formatter.format(account.balance)}</p>
            </div>
        </div>
    )
} 