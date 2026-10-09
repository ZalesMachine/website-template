import type { PricingBlock } from '@/config/blocks/pricing'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'pricing',
  name: { es: 'Precios', en: 'Pricing' },
  when: {
    es: 'Cuando el precio es público o se puede dar un "desde": filtra antes de la reunión y la conversación empieza en el valor.',
    en: 'When the price is public or you can give a "from": it filters before the meeting and the conversation starts on value.',
  },
  origin: 'Cliente',
}

const cta = (label: string) => ({ label, href: 'https://calendly.com/vertio/diagnostico', external: true })

export const examples: I18n<PricingBlock[]> = {
  es: [
    {
      type: 'pricing',
      id: 'pricing-simple',
      eyebrow: 'Precios',
      heading: { before: 'Simple y ', highlight: 'sin sorpresas' },
      validity: 'Precios vigentes a enero 2026',
      plans: [
        {
          name: 'Una línea',
          price: 'USD 890',
          unit: 'por mes',
          text: 'Para arrancar por la línea más crítica y ver los números antes de escalar.',
          features: ['Hasta 6 máquinas', 'Hardware y sensores incluidos', 'Tableros por turno y por operario', 'Conexión con tu ERP'],
          cta: cta('Pedir diagnóstico'),
          guarantee: { label: 'Si no llegamos al objetivo, no cobramos', href: '#garantia' },
          note: 'Relevamiento inicial sin costo',
        },
        {
          name: 'Planta completa',
          price: 'USD 2.400',
          unit: 'por mes',
          text: 'Todas las líneas conectadas, con la comparación entre ellas que es donde aparece la plata.',
          features: ['Máquinas ilimitadas', 'Hardware y sensores incluidos'],
          includes: {
            title: 'Todo lo de Una línea, más:',
            items: ['Comparación entre líneas y turnos', 'Rentabilidad por producto', 'Alertas configurables'],
          },
          cta: cta('Pedir diagnóstico'),
          featured: true,
          guarantee: { label: 'Si no llegamos al objetivo, no cobramos', href: '#garantia' },
          note: 'Sin contrato mínimo',
        },
      ],
    },
    {
      type: 'pricing',
      id: 'pricing-billing',
      eyebrow: 'Precios',
      heading: { before: 'Pagá por línea, ', highlight: 'no por usuario' },
      lede: 'Todo el equipo de planta usa Vertio. Lo que cambia el precio es cuántas líneas conectás.',
      billing: {
        label: 'Período de facturación',
        monthly: 'Mensual',
        yearly: 'Anual',
        savingLabel: '2 meses gratis',
        unitMonthly: 'por línea / mes',
        unitYearly: 'por línea / mes, pago anual',
      },
      plans: [
        {
          name: 'Arranque',
          currency: 'USD',
          monthly: 890,
          yearly: 740,
          text: 'Una o dos líneas, para medir antes de escalar.',
          features: [
            { text: 'Hasta 6 máquinas por línea', icon: 'factory' },
            { text: 'Tableros por turno', icon: 'dashboard' },
            { text: 'Soporte en horario de planta', icon: 'headphones' },
          ],
          cta: cta('Empezar por una línea'),
        },
        {
          name: 'Planta',
          currency: 'USD',
          monthly: 690,
          yearly: 575,
          text: 'Tres líneas o más, con la comparación entre ellas.',
          features: [
            { text: 'Máquinas ilimitadas', icon: 'factory' },
            { text: 'Comparación entre líneas', icon: 'bar-chart' },
            { text: 'Alertas configurables', icon: 'bell' },
          ],
          includes: { title: 'Todo lo de Arranque, más:', items: ['Rentabilidad por producto', 'Reunión mensual de análisis'] },
          cta: cta('Pedir diagnóstico'),
          featured: true,
        },
        {
          name: 'Grupo',
          custom: 'A medida',
          text: 'Varias plantas, con consolidado del grupo.',
          features: [
            { text: 'Consolidado entre plantas', icon: 'building' },
            { text: 'Integraciones a medida', icon: 'plug' },
            { text: 'Responsable de cuenta', icon: 'user-check' },
          ],
          cta: cta('Hablar con ventas'),
        },
      ],
    },
  ],
  en: [
    {
      type: 'pricing',
      id: 'pricing-simple',
      eyebrow: 'Pricing',
      heading: { before: 'Simple, ', highlight: 'no surprises' },
      validity: 'Prices valid as of January 2026',
      plans: [
        {
          name: 'One line',
          price: 'USD 890',
          unit: 'per month',
          text: 'Start with your most critical line and see the numbers before scaling.',
          features: ['Up to 6 machines', 'Hardware and sensors included', 'Dashboards per shift and operator', 'ERP connection'],
          cta: cta('Book a diagnosis'),
          guarantee: { label: 'If we miss the target, you do not pay', href: '#garantia' },
          note: 'Free initial site survey',
        },
        {
          name: 'Full plant',
          price: 'USD 2,400',
          unit: 'per month',
          text: 'Every line connected, with the line-to-line comparison where the money shows up.',
          features: ['Unlimited machines', 'Hardware and sensors included'],
          includes: {
            title: 'Everything in One line, plus:',
            items: ['Line and shift comparison', 'Profitability per product', 'Configurable alerts'],
          },
          cta: cta('Book a diagnosis'),
          featured: true,
          guarantee: { label: 'If we miss the target, you do not pay', href: '#garantia' },
          note: 'No minimum contract',
        },
      ],
    },
    {
      type: 'pricing',
      id: 'pricing-billing',
      eyebrow: 'Pricing',
      heading: { before: 'Pay per line, ', highlight: 'not per user' },
      lede: 'Your whole floor team uses Vertio. What changes the price is how many lines you connect.',
      billing: {
        label: 'Billing period',
        monthly: 'Monthly',
        yearly: 'Yearly',
        savingLabel: '2 months free',
        unitMonthly: 'per line / month',
        unitYearly: 'per line / month, billed yearly',
      },
      plans: [
        {
          name: 'Starter',
          currency: 'USD',
          monthly: 890,
          yearly: 740,
          text: 'One or two lines, to measure before scaling.',
          features: [
            { text: 'Up to 6 machines per line', icon: 'factory' },
            { text: 'Dashboards per shift', icon: 'dashboard' },
            { text: 'Support during plant hours', icon: 'headphones' },
          ],
          cta: cta('Start with one line'),
        },
        {
          name: 'Plant',
          currency: 'USD',
          monthly: 690,
          yearly: 575,
          text: 'Three lines or more, with the comparison between them.',
          features: [
            { text: 'Unlimited machines', icon: 'factory' },
            { text: 'Line-to-line comparison', icon: 'bar-chart' },
            { text: 'Configurable alerts', icon: 'bell' },
          ],
          includes: { title: 'Everything in Starter, plus:', items: ['Profitability per product', 'Monthly analysis meeting'] },
          cta: cta('Book a diagnosis'),
          featured: true,
        },
        {
          name: 'Group',
          custom: 'Custom',
          text: 'Several plants, with a group-wide view.',
          features: [
            { text: 'Consolidated across plants', icon: 'building' },
            { text: 'Custom integrations', icon: 'plug' },
            { text: 'Dedicated account lead', icon: 'user-check' },
          ],
          cta: cta('Talk to sales'),
        },
      ],
    },
  ],
}
