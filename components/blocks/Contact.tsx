// components/blocks/Contact.tsx
// Los datos de contacto, como tarjetas tocables.
//
// No hay formulario a propósito. Un formulario que no envía a ningún lado real
// es peor que no tenerlo: el visitante escribe, aprieta enviar, ve "gracias" y
// su consulta se pierde. Hasta que haya un destino real (un mail, un CRM, un
// webhook), los canales directos convierten más porque el visitante ve a dónde
// va su mensaje.
//
// Cada dato es un link real: `tel:`, `mailto:` y wa.me. Un teléfono como texto
// plano obliga a copiarlo a mano, y en mobile eso es perder la llamada.
//
// Los valores salen de `site.contact` cuando el bloque no los trae: el
// teléfono se escribe en un solo lugar y el pie, el schema y este bloque no
// pueden quedar distintos. Lo que el bloque sí pone son las etiquetas, que son
// texto visible y van por idioma.

import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Section, SectionHeader, externalProps } from '@/components/ui/Section'
import type { ContactBlock } from '@/config/blocks/contact'
import { site } from '@/config/site.config'
import type { IconToken, Lang } from '@/config/types'

type Item = { key: string; icon: IconToken; label: string; body: ReactNode; href?: string; external?: boolean }

/** La dirección de site.contact en líneas. El país va como código ISO y no se muestra. */
function siteAddressLines(): string[] | undefined {
  const a = site.contact.address
  if (!a) return undefined
  return [a.street, [a.city, a.region].filter(Boolean).join(', '), a.postalCode].filter(
    (line): line is string => Boolean(line),
  )
}

function items(block: ContactBlock): Item[] {
  const out: Item[] = []

  if (block.address) {
    const lines = block.address.lines ?? siteAddressLines()
    if (lines?.length) {
      out.push({
        key: 'address',
        icon: 'map-pin',
        label: block.address.label,
        body: lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        )),
      })
    }
  }

  if (block.phone) {
    const value = block.phone.value ?? site.contact.phone
    if (value) {
      out.push({ key: 'phone', icon: 'phone', label: block.phone.label, body: value, href: `tel:${value.replace(/[^\d+]/g, '')}` })
    }
  }

  if (block.whatsapp) {
    // site.contact.whatsapp va en formato internacional sin signos; para
    // mostrarlo se le agrega el +, y para el link se usan solo los dígitos.
    const value = block.whatsapp.value ?? (site.contact.whatsapp ? `+${site.contact.whatsapp}` : undefined)
    if (value) {
      const text = block.whatsapp.message ? `?text=${encodeURIComponent(block.whatsapp.message)}` : ''
      out.push({
        key: 'whatsapp',
        icon: 'chat',
        label: block.whatsapp.label,
        body: value,
        href: `https://wa.me/${value.replace(/\D/g, '')}${text}`,
        external: true,
      })
    }
  }

  if (block.email) {
    const value = block.email.value ?? site.contact.email
    if (value) out.push({ key: 'email', icon: 'mail', label: block.email.label, body: value, href: `mailto:${value}` })
  }

  return out
}

function Card({ item }: { item: Item }) {
  const body = (
    <>
      <span className="mt-0.5 inline-flex shrink-0 rounded-lg bg-primary/10 p-2 text-primary-strong">
        <Icon name={item.icon} size={18} />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{item.label}</span>
        <span className="mt-1 block break-words text-[15px] leading-snug text-body">{item.body}</span>
      </span>
    </>
  )

  const base = 'flex h-full min-w-0 items-start gap-3.5 rounded-card border border-line bg-surface p-5 shadow-card'

  if (!item.href) return <div className={base}>{body}</div>
  return (
    <a
      href={item.href}
      {...externalProps(item.external)}
      className={`${base} transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-card-hover`}
    >
      {body}
    </a>
  )
}

export function Contact({ block }: { block: ContactBlock; lang: Lang }) {
  const list = items(block)
  const cols =
    list.length === 1 ? 'max-w-md' : list.length === 3 ? 'max-w-5xl sm:grid-cols-2 lg:grid-cols-3' : 'max-w-4xl sm:grid-cols-2'

  return (
    <Section id={block.id ?? 'contact'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} />

      <MotionWrapper direction="up">
        {list.length > 0 && (
          <ul className={`mx-auto grid gap-4 ${cols}`}>
            {list.map((item) => (
              <li key={item.key} className="min-w-0">
                <Card item={item} />
              </li>
            ))}
          </ul>
        )}

        {block.cta && (
          <div className="mt-8 flex justify-center">
            <Button cta={block.cta} />
          </div>
        )}
      </MotionWrapper>
    </Section>
  )
}
