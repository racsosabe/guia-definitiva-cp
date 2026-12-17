---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "Fuera del sílabo"
---

# Subsecuencia creciente más larga (LIS)

!!! abstract "En una frase"
    Calculamos la **LIS** en $O(n \log n)$ manteniendo, para cada largo $k$, el menor valor con el que puede terminar una subsecuencia creciente de largo $k$; ese arreglo siempre queda ordenado, y por eso podemos usar búsqueda binaria.

## Qué cubre

- La DP de $O(n^2)$ y su limitación.
- El método de $O(n \log n)$ con `lower_bound`.
- Cómo **recuperar** la subsecuencia y variantes (no decreciente, contar, LIS en un rango).

## Intuición

Una subsecuencia creciente toma elementos en orden de posición y con valores crecientes. La DP directa define $dp[i]$ como el largo de la mejor que **termina** en $i$:

$$dp[i] = 1 + \max_{j < i,\; a_j < a_i} dp[j]$$

Esto cuesta $O(n^2)$, que alcanza para $n \le 5000$. Pero, ¿qué hacemos si $n = 2 \cdot 10^5$? Necesitamos otra idea.

## Concepto

Mantengamos un arreglo `cola` donde `cola[k]` es el **menor** valor final posible entre todas las subsecuencias crecientes de largo $k + 1$ vistas hasta ahora. Veamos dos hechos:

1. `cola` es **estrictamente creciente** (si hubiera una de largo $k + 2$ terminando en $v$, al quitar el último elemento obtendríamos una de largo $k + 1$ terminando en un valor menor que $v$).
2. Cuando llega un valor $x$, buscamos la primera posición $k$ con `cola[k] >= x`. Si existe, $x$ **mejora** ese largo (termina más abajo), así que hacemos `cola[k] = x`. Si no existe, `cola` crece con $x$.

Con esto, la respuesta es el tamaño final de `cola`. Como cada elemento hace una búsqueda binaria, el total es $O(n \log n)$.

!!! warning "`cola` no es la subsecuencia"
    Ten cuidado: el contenido de `cola` puede mezclar elementos de subsecuencias distintas. Para **reconstruirla**, guardamos para cada elemento el que lo precede (el último de `cola[k-1]` en el momento de insertarlo), como en el código.

**Variantes.**

- *No decreciente*: usamos `upper_bound` en lugar de `lower_bound`.
- *Contar* cuántas LIS hay, o la LIS **ponderada**: la búsqueda binaria no basta; usamos un Fenwick sobre los valores comprimidos.
- *LIS en cada prefijo*: el tamaño de `cola` después de cada elemento.

## Ejemplo resuelto

**Problema.** Dado un arreglo de $n \le 2 \cdot 10^5$ enteros, imprima el largo de una subsecuencia estrictamente creciente de largo máximo, y una de ellas.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;

    // cola[k] = el menor valor con el que puede terminar una subsecuencia creciente de largo k+1.
    vector<int> cola, pos_cola, previo(n, -1);             // pos_cola[k] = índice de ese valor
    for (int i = 0; i < n; i++) {
        int k = lower_bound(cola.begin(), cola.end(), a[i]) - cola.begin();   // estrictamente creciente
        if (k == (int)cola.size()) {
            cola.push_back(a[i]);
            pos_cola.push_back(i);
        } else {
            cola[k] = a[i];
            pos_cola[k] = i;
        }
        previo[i] = k > 0 ? pos_cola[k - 1] : -1;          // el elemento anterior de esta subsecuencia
    }

    // Reconstrucción: se parte del último elemento de la cola y se sigue `previo`.
    vector<int> lis;
    for (int i = pos_cola.back(); i != -1; i = previo[i]) lis.push_back(a[i]);
    reverse(lis.begin(), lis.end());

    cout << lis.size() << "\n";
    for (int i = 0; i < (int)lis.size(); i++) cout << lis[i] << " \n"[i + 1 == (int)lis.size()];
    return 0;
}
```

Con `5 1 6 2 7 3 8` hay una subsecuencia de largo 4 (por ejemplo `1 2 3 8`). Notemos que `lower_bound` busca el primer elemento **mayor o igual**, por lo que un valor igual a uno que ya está **reemplaza** y no extiende, y así obtenemos subsecuencias estrictamente crecientes.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Increasing Subsequence](https://cses.fi/problemset/task/1145) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Interesting drink](https://codeforces.com/problemset/problem/706/B) | Codeforces 706B | 1100 | búsqueda binaria, DP, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Boring Day](https://codeforces.com/problemset/problem/1982/C) | Codeforces 1982C | 1200 | búsqueda binaria, estructuras de datos, DP, voraz, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Projects](https://cses.fi/problemset/task/1140) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Bubble Sort Graph](https://codeforces.com/problemset/problem/340/D) | Codeforces 340D | 1500 | búsqueda binaria, estructuras de datos, DP |
| <input type="checkbox" disabled> | Medio | [Data Structures Fan](https://codeforces.com/problemset/problem/1872/E) | Codeforces 1872E | 1500 | búsqueda binaria, máscaras de bits, estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Increasing Subsequence II](https://cses.fi/problemset/task/1748) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Geometric Progression](https://codeforces.com/problemset/problem/567/C) | Codeforces 567C | 1700 | búsqueda binaria, estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Number of Ways](https://codeforces.com/problemset/problem/466/C) | Codeforces 466C | 1700 | búsqueda binaria, fuerza bruta, estructuras de datos, DP, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Longest Increasing Subsequence](https://codeforces.com/problemset/problem/568/E) | Codeforces 568E | 3000 | estructuras de datos, DP |
| <input type="checkbox" disabled> | Muy difícil | [LIS of Sequence](https://codeforces.com/problemset/problem/486/E) | Codeforces 486E | 2200 | estructuras de datos, DP, voraz, hashing, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Max Median](https://codeforces.com/problemset/problem/1486/D) | Codeforces 1486D | 2100 | búsqueda binaria, estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Confundir `lower_bound` y `upper_bound`.** Con `lower_bound` la subsecuencia es estricta; con `upper_bound`, no decreciente.
- **Imprimir `cola` como si fuera la LIS.** Casi nunca lo es.
- **Aplicar el método a "subarreglo" en lugar de "subsecuencia".** Un subarreglo es contiguo: se resuelve con un recorrido simple.
- **Olvidar la compresión** si necesitamos un Fenwick sobre valores grandes.
