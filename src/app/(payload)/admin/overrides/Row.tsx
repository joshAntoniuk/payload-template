'use client'

import React from 'react'
import { motion } from 'motion/react'

interface ArrayRowProps {
  className?: string
  children?: React.ReactNode
  attributes?: React.HTMLAttributes<HTMLDivElement>
  listeners?: Record<string, unknown>
  style?: React.CSSProperties
}

export function Row({ className, children, attributes, listeners, style }: ArrayRowProps) {
  return (
    <motion.div
      className={['collapsible bg-red-500', 'array-field__row', className]
        .filter(Boolean)
        .join(' ')}
      layout
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.6 }}
      {...attributes}
      {...listeners}
      style={style}
    >
      {children}
    </motion.div>
  )
}
