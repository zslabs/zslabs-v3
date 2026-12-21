import { isValidElement, type ReactNode } from 'react'

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function createSlugger() {
  const seen = new Map<string, number>()

  return (value: string) => {
    const base = slugify(value) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    return count === 0 ? base : `${base}-${count}`
  }
}

function hasChildren(value: unknown): value is { children?: ReactNode } {
  return typeof value === 'object' && value !== null && 'children' in value
}

export function headingText(children: ReactNode): string {
  if (children == null || typeof children === 'boolean') {
    return ''
  }

  if (typeof children === 'string' || typeof children === 'number') {
    return String(children)
  }

  if (Array.isArray(children)) {
    return children.map((child) => headingText(child)).join('')
  }

  if (isValidElement(children) && hasChildren(children.props)) {
    return headingText(children.props.children)
  }

  return ''
}
