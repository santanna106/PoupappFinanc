import React from 'react'
import styles from './savingsStatus.module.css'
import { IconSavings } from '../incos';
import ProgressBar from '../ProgressBar';


interface SavingStatusProps {
    percent:number;
}


function SavingStatus({percent} :SavingStatusProps ) {
  return (
    <div className={styles.container}>
        <p>
            <IconSavings /> Economizar
        </p>
        <ProgressBar percent={percent} />
    </div>
  )
}

export default SavingStatus