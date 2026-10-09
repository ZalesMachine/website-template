// Todas las URLs del idioma de la raíz. La lógica está en components/routes.
import { makeRoute } from '@/components/routes/route'
import { DEFAULT_LOCALE } from '@/lib/i18n'

const route = makeRoute(DEFAULT_LOCALE, false)

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
