// components/ui/PlaceholderMark.tsx
// El aviso que acompaña a un dato marcado `placeholder: true`.
//
// Solo se ve en desarrollo. En producción no se dibuja: el que tiene que
// enterarse es quien arma el sitio, no el visitante (y `npm run check` ya
// frena el deploy mientras quede alguno). El texto lo pasa el bloque desde
// `ui(lang).placeholder`, para poder usarlo también dentro de componentes de
// cliente sin arrastrar el config entero al bundle.

export const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== 'production'

/** Clase para el número sin confirmar: atenuado, para que se note de lejos. */
export const PLACEHOLDER_DIM = 'opacity-55'

export function PlaceholderMark({ label, className = '' }: { label: string; className?: string }) {
  if (!SHOW_PLACEHOLDERS) return null
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border border-danger/40 bg-danger/10 px-2 py-0.5 font-mono text-[10px] text-danger ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-danger" />
      {label}
    </span>
  )
}
