---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Nim y valores de Grundy

!!! abstract "En una frase"
    En un juego **imparcial** (ambos jugadores tienen las mismas jugadas), cada posición equivale a un montón de **Nim** de tamaño igual a su **valor de Grundy** (el *mex* de los valores alcanzables); una **suma** de juegos la resolvemos haciendo el **XOR** de los valores.

## Qué cubre

- Nim y el XOR de los montones.
- El teorema de Sprague-Grundy y el cálculo del *mex*.
- Sumas de juegos independientes y cómo encontrar una jugada ganadora.

## Intuición

En **Nim**, hay montones de piedras; en cada turno se quitan piedras de un montón; quien toma la última gana. El primero gana si y solo si el XOR de los tamaños es distinto de cero. Sprague y Grundy mostraron que **todo** juego imparcial finito se comporta como un montón de Nim, y que juegos independientes se combinan con XOR.

## Concepto

### Valor de Grundy

$$g(x) = \operatorname{mex}\{\,g(y) : y \text{ es alcanzable desde } x\,\}$$

donde $\operatorname{mex}$ es el menor entero no negativo que **no** aparece en el conjunto.

- $g(x) = 0$ si y solo si la posición es **perdedora** para quien mueve (no hay jugadas, o todas llevan a posiciones con $g \ne 0$).
- $g(x) > 0$ si y solo si es **ganadora**: hay una jugada hacia una posición con $g = 0$.

### Suma de juegos

Si el juego está formado por componentes independientes (varios montones, tableros, etc.) y en cada turno se juega en **una** componente, el valor de la posición total es

$$g(\text{total}) = g_1 \oplus g_2 \oplus \cdots \oplus g_n$$

Gana el primer jugador si y solo si ese XOR es distinto de 0. Para **hallar una jugada ganadora**, buscamos una componente $i$ y una jugada que la lleve a un valor $g_i'$ tal que $g_i' = g_i \oplus X$ (donde $X$ es el XOR total).

### En la práctica

1. Definimos el estado de **una componente** (por ejemplo, el tamaño del montón).
2. Calculamos $g$ con DP para todos los tamaños (por fuerza bruta si son pequeños, o detectando un **patrón periódico** y verificándolo).
3. Hacemos el XOR sobre las componentes.

!!! warning "Misère y juegos parciales"
    La variante **misère** (pierde quien toma la última) y los juegos **parciales** (cada jugador tiene jugadas distintas) **no** se resuelven con Grundy. El misère de Nim es casi igual al normal (gana el XOR, salvo cuando todos los montones son de tamaño 1); para otros juegos hay que analizarlos aparte. Para el **Nim de $k$ montones con retiros fijos**, el DP de valores de Grundy sí aplica.

!!! note "Relación con la página de juegos"
    Los juegos minimax con DP (ganador/perdedor sin sumas) están en [Juegos y minimax](juegos.md); esta página cubre específicamente el método con valores de Grundy.

## Ejemplo resuelto

**Problema.** Hay $n$ montones. En cada turno se escoge un montón y se retira $k$ piedras, con $k$ en un conjunto dado. Imprima `pierde` si el primer jugador no puede ganar, o `gana i k` con una jugada ganadora.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Teorema de Sprague-Grundy: un juego imparcial (los dos jugadores tienen las mismas jugadas) equivale a un montón de Nim
// cuyo tamaño es el "valor de Grundy" = mex de los valores de las posiciones alcanzables.
// Una SUMA de juegos independientes equivale a Nim con los XOR de sus valores: gana el primero sii el XOR != 0.
//
// Juego aquí: hay n montones; en cada turno se elige un montón y se retiran k piedras, con k en un conjunto dado.
// Gana quien deja la última piedra (normal). Se imprime si gana el primer jugador y una jugada ganadora.
int main() {
    int n, tam_conjunto, maximo;
    scanf("%d %d %d", &n, &tam_conjunto, &maximo);          // 'maximo' es la mayor cantidad de piedras en un montón
    vector<int> ks(tam_conjunto);
    for (auto &k : ks) scanf("%d", &k);
    vector<int> g(maximo + 1, 0);
    for (int x = 0; x <= maximo; x++) {
        set<int> alcanzables;
        for (int k : ks)
            if (x - k >= 0) alcanzables.insert(g[x - k]);
        int m = 0;
        while (alcanzables.count(m)) m++;                  // mex: el menor natural que no aparece
        g[x] = m;
    }
    vector<int> montones(n);
    int x = 0;
    for (auto &p : montones) scanf("%d", &p), x ^= g[p];
    if (x == 0) { puts("pierde"); return 0; }
    for (int i = 0; i < n; i++)                            // buscar una jugada que deje XOR = 0
        for (int k : ks)
            if (montones[i] - k >= 0 && (x ^ g[montones[i]] ^ g[montones[i] - k]) == 0) {
                printf("gana %d %d\n", i + 1, k);
                return 0;
            }
    return 0;
}
```

Comprobé el programa contra una búsqueda exhaustiva de ganadores en 300 casos pequeños (hasta 3 montones y conjuntos de 1 a 3 jugadas), verificando además que la jugada impresa lleve a una posición perdedora para el rival.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Nim Game I](https://cses.fi/problemset/task/1730) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Number Game](https://codeforces.com/problemset/problem/1370/C) | Codeforces 1370C | 1400 | juegos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Game with a Fraction](https://codeforces.com/problemset/problem/2196/A) | Codeforces 2196A | 1200 | juegos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Stick Game](https://cses.fi/problemset/task/1729) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Nim Game II](https://cses.fi/problemset/task/1098) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Stair Game](https://cses.fi/problemset/task/1099) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Another Game](https://cses.fi/problemset/task/2208) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Mimo & Yuyu](https://codeforces.com/problemset/problem/2155/E) | Codeforces 2155E | 2200 | juegos, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Lieges of Legendre](https://codeforces.com/problemset/problem/603/C) | Codeforces 603C | 2200 | juegos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Choosing Carrot](https://codeforces.com/problemset/problem/794/E) | Codeforces 794E | 2800 | juegos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Gellyfish and Forget-Me-Not](https://codeforces.com/problemset/problem/2115/D) | Codeforces 2115D | 2900 | máscaras de bits, DP, juegos, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The Sum of the k-th Powers](https://codeforces.com/problemset/problem/622/F) | Codeforces 622F | 2600 | matemática <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Confundir el *mex* con el mínimo o el máximo** del conjunto.
- **Aplicar XOR a juegos que no son independientes** (por ejemplo, si una jugada toca dos componentes).
- **Usar Grundy en juegos parciales**: cada jugador debe tener las mismas jugadas.
- **No tratar el misère aparte**.
- **Asumir un patrón periódico sin comprobar** suficientes términos: verifiquemos contra el DP completo para tamaños medianos.
