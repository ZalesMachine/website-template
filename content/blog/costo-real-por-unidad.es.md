---
title: "Cómo calcular el costo real por unidad en una planta pyme (sin esperar al cierre de mes)"
description: "Qué datos hacen falta para saber el costo por unidad por turno, de dónde sacarlos sin cambiar el ERP y qué errores dan números que nadie cree."
date: 2026-09-15
status: published
cluster: costos
author: equipo
excerpt: "El costo por unidad que llega a fin de mes sirve para el balance, no para decidir. Cómo tenerlo por turno con los datos que la planta ya genera."
---

El costo por unidad que se conoce a fin de mes sirve para el balance, pero no para decidir nada: cuando llega, el turno que lo disparó ya pasó hace tres semanas. Esta nota explica qué datos hacen falta para tenerlo por turno, de dónde salen en una planta pyme y por qué la mayoría de los intentos terminan en un número que nadie cree.

> **Nota de ejemplo.** Este post viene con el template para mostrar el formato. Vertio es una empresa ficticia. Reemplazalo o borralo antes de publicar el sitio de un cliente.

## Respuesta rápida

Para calcular el costo real por unidad por turno hacen falta tres cosas, y las tres ya existen en casi cualquier planta:

- **Unidades buenas por turno**, del registro de producción (no del plan).
- **Horas máquina y horas hombre efectivas**, de los fichajes y del tiempo de parada.
- **Consumo de materia prima real**, de los vales de salida de depósito.

Con esos tres datos, el costo por unidad de cada turno es el costo de materia prima consumida más las horas efectivas valorizadas, dividido por las unidades buenas. Lo difícil no es la fórmula: es que los tres datos lleguen el mismo día y que coincidan entre sí.

## Por qué el número de fin de mes no sirve para operar

El cierre contable promedia. Un turno que tuvo cuatro horas de parada y otro que anduvo perfecto quedan mezclados en el mismo número mensual, y la diferencia entre los dos, que es justamente lo que se podía corregir, desaparece.

Además, el cierre llega tarde. Si el desvío fue el martes de la primera semana, se descubre veinte días después, cuando el problema ya se repitió quince veces.

## De dónde salen los datos

| Dato | Dónde está hoy | Problema típico |
|---|---|---|
| Unidades buenas | Planilla del supervisor | Se carga al final del turno, de memoria |
| Horas efectivas | Reloj de fichaje | No descuenta paradas |
| Paradas | Cuaderno de mantenimiento | Sin causa, o con "varios" |
| Materia prima | Vales de depósito | Se registra por lote, no por turno |

Ninguno de los cuatro está mal por sí solo. El problema es que viven en lugares distintos, con criterios distintos, y nadie los cruza hasta el cierre.

## Los tres errores que dan números que nadie cree

### 1. Usar unidades planificadas en vez de producidas

El plan dice 1.200 unidades; salieron 1.050 buenas y 80 de scrap. Si el cálculo usa 1.200, el costo por unidad sale un 14% más bajo que el real, y el primer supervisor que lo mira sabe que está mal.

### 2. No separar paradas de tiempo productivo

Una hora de máquina parada cuesta igual que una hora produciendo, pero no produce unidades. Si se mezclan, los turnos con más paradas parecen más caros sin que se sepa por qué.

### 3. Imputar la materia prima por lote

Un lote de resina dura tres turnos. Si se imputa entero al turno que lo abrió, ese turno sale carísimo y los otros dos, regalados.

## Lo que cambia cuando el número llega al día siguiente

Con el costo por turno disponible a la mañana siguiente, la conversación en planta pasa de "este mes salió caro" a "el turno noche del martes consumió 9% más resina por unidad, ¿qué pasó con la temperatura del molde?". Esa segunda pregunta tiene respuesta. La primera, no.
