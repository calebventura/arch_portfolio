export { es } from './es'
export { en } from './en'
export type { Lang, Translations } from './types'

import { es } from './es'
import { en } from './en'
import type { Lang } from './types'

export const translations = { es, en } as const satisfies Record<Lang, typeof es>
