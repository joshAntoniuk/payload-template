'use client'

import React from 'react'

export function BlocksField(props: any) {
  console.log('BlocksField override loaded!', props)
  console.log(props)

  // For now, just show a test UI to confirm the override works
  return (
    <div
      style={{
        padding: '20px',
        border: '3px solid red',
        background: '#ffe0e0',
        borderRadius: '8px',
      }}
    >
      <h2>Custom Blocks Field Override Working!</h2>
      <p>This confirms that field-level overrides are working.</p>
      <pre>{JSON.stringify(Object.keys(props), null, 2)}</pre>
    </div>
  )
}
