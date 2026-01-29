import { useState } from 'react'

export type DocKey = 'aadhaarFront' | 'aadhaarBack' | 'panFront' | 'document'

type DocsState = Record<DocKey, File | null>

export const useDocumentUpload = () => {
  const [docs, setDocs] = useState<DocsState>({
    aadhaarFront: null,
    aadhaarBack: null,
    panFront: null,
    document: null,
  })

  const upload = (key: DocKey, file: File) => {
    setDocs(prev => ({ ...prev, [key]: file }))
  }

  const remove = (key: DocKey) => {
    setDocs(prev => ({ ...prev, [key]: null }))
  }

  const preview = (key: DocKey) => {
    const file = docs[key]
    if (!file) return
    window.open(URL.createObjectURL(file), '_blank')
  }

  return { docs, upload, remove, preview }
}
