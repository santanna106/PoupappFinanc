import React from 'react'
import styles from './searchInput.module.css'
import { IconSearch } from '../incos'


interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {

}

function SearchInput({...props}:SearchInputProps) {
  return (
    <div className={styles.container}>
        <IconSearch/>
        <input className={styles.input} {...props}/>
    </div>
  )
}

export default SearchInput