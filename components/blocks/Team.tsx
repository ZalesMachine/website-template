// components/blocks/Team.tsx
// El equipo, en una sola lista corrida.
//
// Cuando el producto es intangible y la decisión de compra es de confianza,
// poner cara, nombre y cargo de quien te va a atender vale más que tres
// párrafos sobre "trayectoria". Por eso el cargo es específico y no un
// genérico tipo "Asesor".
//
// Se muestran los primeros `initialVisible` (4 por defecto) y el resto detrás
// de "Ver más". El bloque es de servidor: el único pedazo con estado es el
// botón (components/ui/Expandable.tsx). Los ocultos están en el HTML igual,
// escondidos con CSS, así que los crawlers y los asistentes de IA leen al
// equipo completo.
//
// Sin foto, las iniciales en vez de un icono de persona: un avatar vacío
// repetido diez veces se lee como "esto está sin terminar".

import Image from 'next/image'
import { initials } from '@/components/ui/Avatar'
import { Expandable } from '@/components/ui/Expandable'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { TeamBlock, TeamMember } from '@/config/blocks/team'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

const DEFAULT_VISIBLE = 4

/**
 * Glifo de LinkedIn.
 *
 * Inline y no de lucide porque lucide 1.x sacó los iconos de marca. Un icono
 * genérico de "link externo" sería peor: lo que hace que se entienda a dónde
 * lleva es reconocer la marca, no ver una flecha.
 */
function LinkedInGlyph({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.4 21.5h5.16V9.75H2.4V21.5Zm7.75-11.75V21.5h5.16v-6.5c0-1.72.32-3.38 2.45-3.38 2.1 0 2.13 1.96 2.13 3.49v6.39h5.16v-7.4c0-4.47-.97-7.16-6.2-7.16-2.5 0-4.18 1.37-4.87 2.68h-.07V9.75h-3.76Z" />
    </svg>
  )
}

function Member({ member, profileLabel }: { member: TeamMember; profileLabel?: string }) {
  return (
    <>
      {member.photo ? (
        <Image
          src={member.photo.src}
          alt={member.photo.alt}
          width={member.photo.width ?? 360}
          height={member.photo.height ?? 360}
          unoptimized
          className="aspect-square w-full rounded-card border border-line object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="grid aspect-square w-full place-items-center rounded-card border border-line bg-surface font-display text-3xl font-semibold text-faint"
        >
          {initials(member.name)}
        </div>
      )}

      {/* El filete del acento debajo de la foto ordena la grilla: diez nombres
          sueltos se leen como una lista; con la raya, como fichas. */}
      <div className="mt-4 border-t-2 border-primary-strong pt-3">
        <p className="text-[15px] font-semibold leading-snug text-heading">{member.name}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-muted">{member.role}</p>

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            // El nombre en el aria-label: diez links que dicen solo "LinkedIn"
            // son indistinguibles en la lista de links de un lector de pantalla.
            aria-label={profileLabel ? `${profileLabel}: ${member.name}` : member.name}
            className="mt-2 inline-flex min-h-[32px] items-center gap-1.5 text-[12px] font-semibold text-primary-strong transition-opacity hover:opacity-70"
          >
            <LinkedInGlyph />
            {profileLabel}
          </a>
        )}
      </div>
    </>
  )
}

export function Team({ block, lang }: { block: TeamBlock; lang: Lang }) {
  const t = ui(lang)
  const id = block.id ?? 'team'
  const listId = `${id}-list`
  const visible = Math.max(1, block.initialVisible ?? DEFAULT_VISIBLE)
  const hidden = Math.max(0, block.members.length - visible)

  return (
    <Section id={id} aura="none">
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} />

      <Expandable controls={listId} hiddenCount={hidden} moreLabel={t.seeMore} lessLabel={t.seeLess}>
        <ul id={listId} className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
          {block.members.map((member, i) => (
            <li
              key={member.name}
              className={`min-w-0 ${i >= visible ? 'group-data-[expanded=false]/expand:hidden' : ''}`}
            >
              <MotionWrapper direction="up" delay={(i % 4) * 0.05}>
                <Member member={member} profileLabel={block.profileLabel} />
              </MotionWrapper>
            </li>
          ))}
        </ul>
      </Expandable>
    </Section>
  )
}
