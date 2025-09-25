'use client'

import React from 'react'
import { RenderFields } from '@payloadcms/ui/forms/RenderFields'
import type { Block, ClientField } from 'payload'

type Props = {
  fields: Block['fields']
  path: string
  schemaPath: string
  readOnly: boolean
}

const ContentBlockOverride: React.FC<Props> = (props) => {
  console.log('ContentBlockOverride active')
  const { fields, path, schemaPath, readOnly } = props

  return (
    <div className="rounded border border-dashed border-amber-500 bg-amber-50 p-3">
      <p className="mb-2 text-xs font-semibold uppercase text-amber-600">
        Custom Content block inner UI
      </p>
      <RenderFields
        className="flex flex-col gap-4"
        fields={fields as ClientField[]}
        margins="small"
        parentIndexPath=""
        parentPath={path}
        parentSchemaPath={schemaPath}
        permissions
        readOnly={readOnly}
      />
    </div>
  )
}

export default ContentBlockOverride
