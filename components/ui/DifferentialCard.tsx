// components/ui/DifferentialCard.tsx
// La tarjeta de un diferencial. La comparten la grilla y el carrusel 3D, así
// que vive aparte: si cada variante tuviera la suya, el día que cambie el
// padding quedarían dos tarjetas distintas para lo mismo.
//
// Sin hooks: sirve tanto en el server component de la grilla como adentro del
// carrusel, que es de cliente.

import { Icon } from '@/components/ui/Icon'
import type { DifferentialsBlock } from '@/config/blocks/differentials'
import { accentClass } from '@/config/theme.config'

const ROLES = ['primary', 'secondary', 'tertiary'] as const

export type DifferentialItem = DifferentialsBlock['items'][number]

export function DifferentialCard({
  item,
  index,
  featured = false,
}: {
  item: DifferentialItem
  index: number
  /** La del frente del carrusel: marco de marca que late, en vez de relleno. */
  featured?: boolean
}) {
  const a = accentClass[item.accent ?? ROLES[index % 3]]

  return (
    <div
      className={`relative flex h-full min-w-0 flex-col gap-3 overflow-hidden rounded-card p-6 md:p-7 ${
        featured
          ? 'border border-primary/30 bg-background shadow-[0_18px_50px_var(--accent-primary-22)]'
          : 'gradient-card'
      }`}
    >
      {featured && <span aria-hidden="true" className="pulse-frame absolute inset-0 rounded-card" />}

      <div className="relative flex items-start justify-between gap-4">
        {item.icon ? (
          <span className={`grid h-11 w-11 shrink-0 place-content-center rounded-card ${a.bgSoft} ${a.text}`}>
            <Icon name={item.icon} size={20} />
          </span>
        ) : (
          <h3 className="min-w-0 text-lg font-semibold leading-snug text-heading">{item.title}</h3>
        )}
        {item.metric && (
          <span className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] ${a.borderSoft} ${a.text}`}>
            {item.metric}
          </span>
        )}
      </div>

      {/* Con icono, el título baja abajo del icono; sin icono va arriba, al
          lado de la métrica. Un solo h3 por tarjeta en los dos casos. */}
      {item.icon && <h3 className="relative mt-1 text-lg font-semibold leading-snug text-heading md:text-xl">{item.title}</h3>}
      <p className="relative text-[15px] leading-relaxed text-muted">{item.text}</p>
      <span className={`relative mt-auto h-0.5 w-10 rounded-full ${a.bg} opacity-70`} />
    </div>
  )
}
