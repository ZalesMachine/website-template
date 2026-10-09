---
name: iconos
description: Cómo elegir íconos para un sitio y cómo dibujar íconos propios en duotono que se lean como un set. Usar cuando una grilla de servicios, beneficios o canales se ve "de plantilla", cuando un concepto del cliente no tiene ícono genérico que lo represente, o al sumar íconos a components/ui/BrandIcons.tsx.
---

# Íconos

## Cómo funciona

El config nombra un ícono por token (`icon: 'truck'`) y el componente lo pinta.
Dos fuentes, en este orden:

1. **Dibujados para el sitio**: `components/ui/BrandIcons.tsx`.
2. **lucide**: el registro de `lib/icons.ts`.

Si un token existe en las dos, gana el dibujado. Cambiar un genérico por uno
propio es dibujarlo con el mismo nombre: ni el config ni los bloques se enteran.
Los tokens autocompletan en el editor (`IconToken`).

Si falta un ícono de lucide, se suma a `lib/icons.ts` en su familia, y queda
para el próximo cliente.

## Cuándo alcanza con lucide y cuándo no

Alcanza cuando el concepto es genérico: reloj, usuarios, gráfico, mail.

No alcanza cuando:

- **El concepto es del rubro.** En un cliente, "siniestros" con lucide era un
  escudo con un signo de exclamación; dibujado es un auto con un triángulo de
  alerta, y se entiende antes de leer la etiqueta.
- **Hay ocho o más íconos juntos.** Una grilla de ocho íconos de librería se lee
  como plantilla. Fue la devolución textual del cliente en un cliente.
- **La lista son palabras que solo entiende alguien del rubro** ("Cauciones",
  "Todo riesgo operativo"). El ícono es lo que se las explica al que no sabe.

## El sistema duotono

Respetar estas reglas es lo que hace que veinte íconos se lean como un set y no
como veinte dibujos sueltos:

| Regla | Valor |
|---|---|
| Grilla | 24 × 24, viewBox `0 0 24 24` |
| Trazo | 1,7, `stroke-linecap` y `stroke-linejoin` redondeados |
| Margen | nada a menos de 2 unidades del borde |
| Relleno | una silueta cerrada de la forma principal, al 18% del color |
| Color | siempre `currentColor` (lo pone la clase de acento del bloque) |

**El relleno no es el trazo rellenado.** Es la forma principal (el cuerpo del
auto, la hoja del documento) dibujada aparte como un path cerrado. Es la
diferencia entre un ícono de línea liviano y uno que parece diseñado. Más del
18% compite con el trazo; menos, no se ve.

Cada ícono tiene dos partes en `BRAND_ICONS`:

```tsx
'reclamo-terceros': {
  lines: (
    <>
      {/* el dibujo, en trazos */}
    </>
  ),
  fill: <path d="..." />, // la silueta, cerrada
},
```

## Cómo dibujar uno

1. **Literal antes que metafórico.** Dibujar la cosa (un formulario con un auto
   adentro), no una metáfora (una bombita para "ideas").
2. **Uno o dos elementos.** Un objeto principal y, si hace falta, un modificador
   chico en una esquina (el triángulo de alerta, el check, la flecha).
3. **Partir de lucide si hay algo parecido**: copiar sus paths como base respeta
   proporciones y grosor. Después modificar.
4. **Probarlo a 18 y a 24 px** al lado de los demás del set. Si a 18 px no se
   entiende, sobra detalle.
5. **Revisar en `/catalogo`** el bloque que lo usa, en modo claro y oscuro.

Los íconos son siempre `aria-hidden`: al lado de cada uno hay una etiqueta de
texto, y anunciarlos solo hace que el lector de pantalla repita.
