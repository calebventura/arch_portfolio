export { es } from './es'
export { en } from './en'
export { esBack } from './es_back'
export { enBack } from './en_back'
export type { Lang, Translations } from './types'

import { es } from './es'
import { en } from './en'
import { esBack } from './es_back'
import { enBack } from './en_back'
import type { Lang } from './types'

export const translations     = { es,     en     } as const satisfies Record<Lang, typeof es>
export const translationsBack = { es: esBack, en: enBack } as const satisfies Record<Lang, typeof esBack>
