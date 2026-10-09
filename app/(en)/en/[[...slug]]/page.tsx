// Todas las URLs de 'en' bajo /en. La lógica está en components/routes.
import { makeRoute } from '@/components/routes/route'

const route = makeRoute('en', true)

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
