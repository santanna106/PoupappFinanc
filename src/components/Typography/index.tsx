import React from 'react'
import styles from './typography.module.css'

const TAGS = {
    h1: 'h1',
    h2: 'h2',
    body: 'p',
} as const;

type Variant = keyof typeof TAGS;


interface TypographyProps {
    children: React.ReactNode;
    variant: Variant;
}

function Typography({ children, variant  }: TypographyProps) {

    const Component = TAGS[variant];

    console.log(JSON.stringify(styles,null,2))


    console.log('variantVAL: ',variant)

    const variantClass = styles[variant]

  
    console.log('variantClass> ',variantClass)

    return (
        <Component className={variantClass}>
            {children}
        </Component>
    )
}

export default Typography

