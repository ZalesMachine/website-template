import { NotFoundView } from '@/components/routes/NotFoundView'
import { DEFAULT_LOCALE } from '@/lib/i18n'

export default function NotFound() {
  return <NotFoundView lang={DEFAULT_LOCALE} />
}
