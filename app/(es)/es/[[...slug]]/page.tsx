// Todas las URLs de 'es' bajo /es. La lógica está en components/routes.
import { makeRoute } from '@/components/routes/route'

const route = makeRoute('es', true)

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
