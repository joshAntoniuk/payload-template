'use client'

import React from 'react'

export const ContentBlock = (props: any) => {
  console.log(props)
  return (
    <div style={{ padding: 12, border: '2px dashed #888' }}>
      <h3 style={{ margin: 0 }}>Custom Content Block UI</h3>
      <p style={{ marginTop: 8 }}>This replaces the default block editor UI.</p>
    </div>
  )
}
