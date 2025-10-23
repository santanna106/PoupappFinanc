import React from 'react'
import styles from './progressBar.module.css'

interface ProgressBarProps{
    percent:number;
}

function ProgressBar({percent}:ProgressBarProps) {
  return (
    <div className={styles.wrapper}>
        <div className={styles.filled}
             style={{
                width:`${percent}%`
             }}
        >
            {percent}%
        </div>

    </div>
  )
}

export default ProgressBar