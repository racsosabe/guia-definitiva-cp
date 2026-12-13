# Plantilla de tema

Todos los temas técnicos de la guía siguen la misma estructura. Así el lector sabe siempre dónde buscar cada cosa.

## Estructura

````markdown
---
autor: tu-usuario-de-github
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3a"
---

# Nombre del tema

!!! abstract "En una frase"
    Qué problema resuelve este tema y cuándo usarlo.

## Intuición
Una explicación sin código, con un ejemplo cotidiano o un dibujo.

## Concepto
La idea formal: definiciones, complejidad, condiciones para que funcione.

## Código plantilla
```cpp
// versión corta y probada, lista para copiar
```

## Ejemplo resuelto
Un problema completo: enunciado, razonamiento paso a paso, código.

## Problemas

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Nombre](enlace) | Codeforces 1A | 800 | qué enseña |
(... tres filas por nivel: Fácil, Medio, Difícil y Muy difícil)

## Errores comunes
- Lista de errores concretos que se cometen con este tema.
````

## Cabecera del tema (metadatos)

Todo tema empieza con un bloque YAML entre `---`. La guía lo convierte en una franja bajo el título, con **autor, fechas, tiempo de lectura y estado**.

| Campo | Obligatorio | Qué es |
|---|---|---|
| `autor` | Sí | Quien escribió el tema: tu usuario de GitHub o tu nombre. Puede ser una lista |
| `creado` | Sí | Fecha de creación, `AAAA-MM-DD`. **Sin este campo no se muestra la franja** |
| `estado` | No | `borrador` (sin revisión de la comunidad) o `revisado` |
| `nivel` | No | Texto libre, por ejemplo `"Nivel 1 · Temas básicos"` |
| `silabo` | No | Código(s) del [sílabo de la IOI](../ioi/silabo.md) que cubre el tema, por ejemplo `"AL3b, DS5"`. Si el tema no está en el sílabo, escribe `"Fuera del sílabo"` y guárdalo en la carpeta del nivel que corresponda dentro de `docs/icpc/` |
| `colaboradores` | No | Quienes lo han mejorado después. Texto o lista |
| `actualizado` | No | Fecha de última actualización. Si lo omites, se toma sola de la **fecha del último commit** del archivo |

El **tiempo de lectura** se calcula automáticamente.

!!! tip "No actualices la fecha a mano"
    Deja `actualizado` sin escribir: la guía usa la fecha del último commit de ese archivo, así que nunca queda desfasada. Escríbelo solo si quieres fijar una fecha distinta.

Cuando alguien revise y apruebe un tema, cambia `estado: borrador` por `estado: revisado` y agrega a esa persona en `colaboradores`.

## Fórmulas con LaTeX

Puedes escribir matemática con LaTeX en cualquier página:

| Qué quieres | Cómo se escribe | Resultado |
|---|---|---|
| Fórmula dentro de una línea | `$10^9 + 7$` | $10^9 + 7$ |
| Fracción y binomial | `$\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$` | $\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$ |
| Fórmula en su propia línea | `$$a^b \bmod m$$` (entre líneas en blanco) | |

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$$

Reglas prácticas:

- **No pongas el símbolo `|` dentro de una fórmula en una tabla**, porque rompe la columna. Escribe `\mid` para "divide a" o `\lvert x \rvert` para el valor absoluto.
- Para un `$` literal (por ejemplo, un precio), escríbelo como `\$`.
- Dentro de bloques de código (`` ` `` y ```` ``` ````) no se interpreta LaTeX: lo que está ahí se muestra tal cual.
- En el texto, escribe en LaTeX las variables y las cantidades matemáticas: `$n$`, `$n \le 10^5$`, `$O(n \log n)$`, `$2^n$`. Deja entre acentos graves (`` ` ``) lo que es **código**: nombres como `dp[i]`, `vector<int>` o `1LL * a * b`, y los valores de entrada y salida.
- **No uses LaTeX en las casillas `- [ ]`** ni en los títulos (`#`). Tu progreso se guarda con el texto de la casilla, y las fórmulas lo cambiarían al dibujarse; los títulos, además, aparecerían sin dibujar en el menú y en el índice. Ahí usa texto simple (`O(n²)`, `10⁹`).
- Las fórmulas se dibujan con [MathJax](https://www.mathjax.org/), que se descarga de internet. Si abres la guía en local **sin conexión**, verás el código LaTeX en vez de la fórmula.

## Reglas de estilo

1. **Una idea por sección.** Si una sección crece demasiado, divide el tema.
2. **Código probado.** Cada fragmento debe compilar y pasar el ejemplo del tema.
3. **Problemas con sentido.** Tres por cada nivel (Fácil, Medio, Difícil y Muy difícil), 12 en total, con ideas distintas entre sí. Ponlos en una tabla (en la columna "Hecho" va `<input type="checkbox" disabled>`). Enlaza cada uno al enunciado original, comprueba que existe y que su dificultad coincide con el nivel, e indica qué enseña. Un problema que ya aparece en otro tema solo se repite si ahí enseña algo distinto. **Excepción:** las páginas de teoría de "Empezar" (complejidad, matemática discreta, demostraciones) las lee quien aún no conoce los temas de los niveles, así que llevan solo problemas fáciles que no requieran ninguno, más ejercicios teóricos en "Para pensar".
4. **Español claro.** Términos técnicos en inglés solo cuando son los que verá el lector en los jueces (por ejemplo, *greedy*, *two pointers*); en la primera aparición, da su traducción.
5. **Fuentes.** Si usas un dato del circuito peruano, enlaza la fuente oficial y la fecha.

## Temas pendientes de escribir

Quien quiera contribuir puede tomar uno:

- Flujo máximo (introducción)
- Geometría computacional básica
- Teoría de números avanzada
- DP con optimizaciones
- DP sobre árboles
- Componentes fuertemente conexas
- *Lazy propagation* en *segment tree*

Los temas ya escritos están en el [catálogo](../temas.md).
