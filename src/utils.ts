import { z } from 'zod'

const urlSchema = z.string().trim().min(1).max(1800).url().refine((value) => {
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
})

export function validateUrl(value: string): { valid: true; value: string } | { valid: false; reason: 'tooLong' | 'invalid' } {
  const result = urlSchema.safeParse(value)
  if (!result.success) return { valid: false, reason: value.trim().length > 1800 ? 'tooLong' : 'invalid' as const }
  return { valid: true, value: result.data }
}

export function validateLogo(file: File) {
  const allowed = ['image/png', 'image/jpeg', 'image/webp']
  return allowed.includes(file.type) && file.size <= 5 * 1024 * 1024
}
