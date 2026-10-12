import type { CatalogBlock, CatalogItem } from '@/config/blocks/catalog'
import type { I18n, Logo } from '@/config/types'

export const meta = {
  type: 'catalog',
  name: { es: 'Catálogo (índice y detalle)', en: 'Catalog (index and detail)' },
  when: {
    es: 'Para una colección de líneas, divisiones o productos: el índice en la home y el detalle en su página, leyendo los mismos items.',
    en: 'For a collection of lines, divisions or products: the index on the home page and the detail on its own page, reading the same items.',
  },
  origin: 'Cliente',
}

const erps: Logo[] = [{ name: 'SAP Business One' }, { name: 'Tango Gestión' }, { name: 'Odoo' }, { name: 'Protheus' }]

const itemsEs: CatalogItem[] = [
  {
    slug: 'cat-captura',
    name: 'Captura en planta',
    short: 'Captura',
    summary: 'Sensores en las máquinas y terminales en el piso. El dato se registra donde pasa.',
    accent: 'primary',
    icon: 'cpu',
    metric: '+600 máquinas conectadas',
    body: [
      'Instalamos sensores de ciclo, energía y vibración en las máquinas, y terminales para que el operario cargue paradas y rechazos con dos toques.',
      'Funciona con máquinas viejas: una prensa sin electrónica se instrumenta con sensores externos.',
    ],
    features: [
      { label: 'Conteo de ciclos', icon: 'gauge' },
      { label: 'Consumo de energía', icon: 'zap' },
      { label: 'Paradas con causa', icon: 'alarm' },
      { label: 'Rechazos por lote', icon: 'x-circle' },
    ],
  },
  {
    slug: 'cat-consolidacion',
    name: 'Consolidación con tu ERP',
    short: 'ERP',
    summary: 'Todo converge en una sola base conectada al ERP que ya tenés.',
    accent: 'secondary',
    icon: 'database',
    body: ['Leemos órdenes y materiales del ERP y le devolvemos lo producido. Si no tiene API, leemos su base de datos directo.'],
    features: [
      { label: 'Órdenes de producción', icon: 'clipboard' },
      { label: 'Consumo de materiales', icon: 'package' },
    ],
    partners: erps,
  },
  {
    slug: 'cat-tableros',
    name: 'Tableros por turno',
    short: 'Tableros',
    summary: 'Producción, scrap y costo por turno, máquina y operario, con alertas.',
    accent: 'tertiary',
    icon: 'dashboard',
    metric: 'Costo real por pieza, todos los días',
    features: [
      { label: 'OEE por línea', icon: 'chart-line' },
      { label: 'Costo por unidad', icon: 'calculator' },
      { label: 'Alertas por WhatsApp', icon: 'bell' },
    ],
  },
  {
    slug: 'cat-mantenimiento',
    name: 'Mantenimiento predictivo',
    short: 'Mantenimiento',
    summary: 'Alertas cuando una máquina se sale de rango, antes de que pare.',
    accent: 'primary',
    icon: 'wrench',
    body: ['Usa los mismos sensores de la captura: no hay hardware nuevo, solo reglas sobre datos que ya se miden.'],
  },
]

const itemsEn: CatalogItem[] = [
  {
    slug: 'cat-captura',
    name: 'Shop floor capture',
    short: 'Capture',
    summary: 'Sensors on the machines and terminals on the floor. Data is recorded where it happens.',
    accent: 'primary',
    icon: 'cpu',
    metric: '+600 machines connected',
    body: [
      'We install cycle, energy and vibration sensors on the machines, and terminals so operators log stops and rejects in two taps.',
      'It works with old machines: a press with no electronics gets instrumented with external sensors.',
    ],
    features: [
      { label: 'Cycle count', icon: 'gauge' },
      { label: 'Energy use', icon: 'zap' },
      { label: 'Stops with cause', icon: 'alarm' },
      { label: 'Rejects per batch', icon: 'x-circle' },
    ],
  },
  {
    slug: 'cat-consolidacion',
    name: 'Consolidation with your ERP',
    short: 'ERP',
    summary: 'Everything lands in one base connected to the ERP you already have.',
    accent: 'secondary',
    icon: 'database',
    body: ['We read orders and materials from the ERP and write back what was produced. If it has no API, we read its database directly.'],
    features: [
      { label: 'Production orders', icon: 'clipboard' },
      { label: 'Material consumption', icon: 'package' },
    ],
    partners: erps,
  },
  {
    slug: 'cat-tableros',
    name: 'Dashboards per shift',
    short: 'Dashboards',
    summary: 'Output, scrap and cost per shift, machine and operator, with alerts.',
    accent: 'tertiary',
    icon: 'dashboard',
    metric: 'Real cost per part, every day',
    features: [
      { label: 'OEE per line', icon: 'chart-line' },
      { label: 'Cost per unit', icon: 'calculator' },
      { label: 'WhatsApp alerts', icon: 'bell' },
    ],
  },
  {
    slug: 'cat-mantenimiento',
    name: 'Predictive maintenance',
    short: 'Maintenance',
    summary: 'Alerts when a machine drifts out of range, before it stops.',
    accent: 'primary',
    icon: 'wrench',
    body: ['It uses the same capture sensors: no new hardware, just rules on data that is already measured.'],
  },
]

export const examples: I18n<CatalogBlock[]> = {
  es: [
    {
      type: 'catalog',
      id: 'catalog-cards',
      variant: 'cards',
      eyebrow: 'Qué instalamos',
      heading: { before: 'Cuatro piezas, ', highlight: 'una sola capa de datos' },
      items: itemsEs,
      kicker: 'Módulo',
      moreLabel: 'Ver el módulo',
    },
    {
      type: 'catalog',
      id: 'catalog-full',
      variant: 'full',
      eyebrow: 'Módulos',
      heading: { before: 'Cada módulo, ', highlight: 'en detalle' },
      items: itemsEs,
      kicker: 'Módulo',
      featuresLabel: 'Qué mide',
      partnersLabel: 'ERP con los que se conecta',
      navLabel: 'Módulos',
      detailCta: { label: 'Pedir diagnóstico', href: '#contact' },
    },
    {
      type: 'catalog',
      id: 'catalog-beam',
      variant: 'cards',
      beam: true,
      eyebrow: 'Por dónde empezar',
      heading: { before: 'Cada visitante, ', highlight: 'a su módulo' },
      items: itemsEs.map((item) => ({ ...item, href: `#catalog-full` })),
      kicker: 'Módulo',
      moreLabel: 'Ver el módulo',
    },
  ],
  en: [
    {
      type: 'catalog',
      id: 'catalog-cards',
      variant: 'cards',
      eyebrow: 'What we install',
      heading: { before: 'Four pieces, ', highlight: 'one data layer' },
      items: itemsEn,
      kicker: 'Module',
      moreLabel: 'See the module',
    },
    {
      type: 'catalog',
      id: 'catalog-full',
      variant: 'full',
      eyebrow: 'Modules',
      heading: { before: 'Every module, ', highlight: 'in detail' },
      items: itemsEn,
      kicker: 'Module',
      featuresLabel: 'What it measures',
      partnersLabel: 'ERPs it connects to',
      navLabel: 'Modules',
      detailCta: { label: 'Book a diagnosis', href: '#contact' },
    },
    {
      type: 'catalog',
      id: 'catalog-beam',
      variant: 'cards',
      beam: true,
      eyebrow: 'Where to start',
      heading: { before: 'Every visitor, ', highlight: 'to their module' },
      items: itemsEn.map((item) => ({ ...item, href: `#catalog-full` })),
      kicker: 'Module',
      moreLabel: 'See the module',
    },
  ],
}
