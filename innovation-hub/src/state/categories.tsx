import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Visibility = 'public' | 'restricted' | 'private'

export type CategoryDef = {
  id: string
  label: string
  description: string
  visibility: Visibility
  createdBy?: string
}

const STORAGE_KEY = 'innovation-hub.custom-categories'

export const BUILTIN_CATEGORIES: CategoryDef[] = [
  {
    id: 'automation',
    label: 'Avtomatlaşdırma',
    description: 'Manual iş proseslərini avtomatlaşdırmaq üçün ideyalar.',
    visibility: 'public',
  },
  {
    id: 'cost_savings',
    label: 'Xərclərə Qənaət',
    description: 'Xərcləri azaltmaq və ya resurslardan səmərəli istifadə üçün ideyalar.',
    visibility: 'public',
  },
  {
    id: 'digitalization',
    label: 'Rəqəmsallaşma',
    description: 'Daxili proses və alətləri rəqəmsallaşdırmaq üçün ideyalar.',
    visibility: 'public',
  },
  {
    id: 'culture',
    label: 'Mədəniyyət',
    description: 'Komanda mədəniyyəti və işçi təcrübəsini yaxşılaşdırmaq üçün ideyalar.',
    visibility: 'public',
  },
]

function slugify(label: string): string {
  return label
    .toLowerCase()
    .trim()
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-+|-+$)/g, '')
}

function readCustom(): CategoryDef[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CategoryDef[]) : []
  } catch {
    return []
  }
}

type Categories = {
  categories: CategoryDef[]
  labelFor: (id: string) => string
  descriptionFor: (id: string) => string
  exists: (id: string) => boolean
  addCategory: (label: string, description: string, visibility: Visibility, createdBy?: string) => string
}

const CategoriesContext = createContext<Categories | null>(null)

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const [custom, setCustom] = useState<CategoryDef[]>(readCustom)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(custom))
  }, [custom])

  const categories = [...BUILTIN_CATEGORIES, ...custom]

  const addCategory = (
    label: string,
    description: string,
    visibility: Visibility,
    createdBy?: string,
  ): string => {
    const trimmed = label.trim()
    const id = slugify(trimmed)
    if (!id) return ''
    if (!categories.some((c) => c.id === id)) {
      setCustom((prev) => [
        ...prev,
        { id, label: trimmed, description: description.trim(), visibility, createdBy },
      ])
    }
    return id
  }

  return (
    <CategoriesContext.Provider
      value={{
        categories,
        labelFor: (id) => categories.find((c) => c.id === id)?.label ?? id,
        descriptionFor: (id) => categories.find((c) => c.id === id)?.description ?? '',
        exists: (id) => categories.some((c) => c.id === id),
        addCategory,
      }}
    >
      {children}
    </CategoriesContext.Provider>
  )
}

export function useCategories() {
  const ctx = useContext(CategoriesContext)
  if (!ctx) throw new Error('useCategories must be used within CategoriesProvider')
  return ctx
}
