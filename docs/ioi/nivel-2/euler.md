---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3a, DS5"
---

# Caminos y ciclos de Euler

!!! abstract "En una frase"
    Un camino de Euler recorre **cada arista** de un grafo exactamente una vez, y existe cuando casi todos los vértices tienen grado par: la condición se comprueba contando, y el recorrido se construye en $O(n + m)$.

## Qué cubre

- Qué es un camino y un ciclo de Euler, y por qué no se confunde con uno de Hamilton.
- La condición de existencia, en grafos no dirigidos y dirigidos.
- El algoritmo de Hierholzer.

## Intuición

En 1736 Euler se preguntó si se podían cruzar los siete puentes de Königsberg una sola vez cada uno. Su respuesta convirtió el problema en un grafo (cada orilla es un vértice y cada puente es una arista) y es el origen de la teoría de grafos.

La observación clave es que cada vez que **pasamos** por un vértice, usamos una arista para entrar y otra para salir. Por eso, si pasamos por un vértice (que no es ni el inicio ni el final), consumimos aristas **de dos en dos**, y su grado tiene que ser par. Solo el vértice donde empezamos y el donde terminamos pueden tener grado impar.

## Concepto

Sea un grafo no dirigido con las aristas conectadas entre sí (los vértices aislados no importan).

| Lo que se pide | Condición |
|---|---|
| **Ciclo de Euler** (vuelve al inicio) | Todos los vértices tienen grado **par** |
| **Camino de Euler** (empieza y termina en vértices distintos) | Exactamente **dos** vértices tienen grado impar: el camino empieza en uno y termina en el otro |

Para un grafo **dirigido**, la condición es sobre los grados de entrada y de salida: en un ciclo, cada vértice tiene el mismo grado de entrada que de salida; en un camino, el de inicio tiene una salida de más y el de fin tiene una entrada de más.

La condición de grados no basta: además todas las aristas deben estar en **una sola componente conexa**. Dos triángulos separados tienen todos los grados pares, pero no se pueden recorrer de un tirón.

### El algoritmo de Hierholzer

1. Elegimos el vértice de inicio: el de grado impar si hay dos, o cualquiera con aristas si no los hay.
2. Caminamos siguiendo aristas **no usadas** y apilando los vértices, hasta quedar atascados. En un grafo con todos los grados pares, quedar atascados solo puede pasar al volver al inicio.
3. Cuando un vértice ya no tiene aristas libres, lo **sacamos de la pila y lo agregamos al camino**. Al volver a un vértice anterior, proseguimos desde ahí con sus aristas libres.
4. Al final, el camino está **al revés**; pero en un grafo no dirigido, recorrerlo al revés es igual de válido.

Cada arista se usa una sola vez y cada vértice avanza su índice por su lista de vecinos una sola vez: el costo total es $O(n + m)$.

## Ejemplo resuelto

**Problema.** Dado un grafo no dirigido (puede tener aristas repetidas y lazos), imprima un camino que use **cada arista exactamente una vez**, o `IMPOSIBLE` si no existe.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<vector<pair<int, int>>> g(n + 1);       // (vecino, id de la arista)
    vector<int> grado(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        g[a].push_back({b, i});
        g[b].push_back({a, i});
        grado[a]++;
        grado[b]++;
    }

    // Condición: a lo sumo 2 vértices de grado impar (0 si se pide un ciclo)
    vector<int> impares;
    for (int v = 1; v <= n; v++)
        if (grado[v] % 2) impares.push_back(v);
    if (impares.size() != 0 && impares.size() != 2) {
        printf("IMPOSIBLE\n");
        return 0;
    }

    int inicio = impares.empty() ? 1 : impares[0];
    for (int v = 1; v <= n; v++)                    // si hay aristas, se empieza en un vértice que tenga
        if (impares.empty() && grado[v] > 0) { inicio = v; break; }

    // Algoritmo de Hierholzer, iterativo
    vector<bool> usada(m, false);
    vector<int> indice(n + 1, 0), pila = {inicio}, camino;
    while (!pila.empty()) {
        int u = pila.back();
        while (indice[u] < (int)g[u].size() && usada[g[u][indice[u]].second]) indice[u]++;
        if (indice[u] == (int)g[u].size()) {        // u ya no tiene aristas: se cierra el camino
            camino.push_back(u);
            pila.pop_back();
        } else {
            auto [v, id] = g[u][indice[u]];
            usada[id] = true;                       // se recorre la arista una sola vez
            pila.push_back(v);
        }
    }

    if ((int)camino.size() != m + 1) {              // quedaron aristas sin visitar: no es conexo
        printf("IMPOSIBLE\n");
        return 0;
    }
    for (int v : camino) printf("%d ", v);
    printf("\n");
    return 0;
}
```

Para un cuadrado con una diagonal (aristas `1-2`, `2-3`, `3-4`, `4-1` y `1-3`), los vértices `1` y `3` tienen grado 3 y los otros dos tienen grado 2. El programa imprime `3 1 4 3 2 1`: empieza en uno de los vértices de grado impar, termina en el otro y recorre las cinco aristas una vez. Con dos triángulos separados (`1-2-3` y `4-5-6`) todos los grados son pares, pero imprime `IMPOSIBLE`, porque las aristas no están conectadas.

!!! note "Por qué se comprueba `camino.size() == m + 1`"
    Si los grados son correctos pero hay aristas en otra componente, el recorrido termina sin haberlas usado y el camino tiene menos de $m + 1$ vértices. Esa comparación detecta el caso de dos componentes con aristas.

!!! info "Hamilton es otra cosa"
    Un camino de **Hamilton** visita cada **vértice** una vez. Decidir si existe es un problema muy difícil, y por eso solo se resuelve por fuerza bruta o con [DP sobre máscaras](../nivel-3/dp-bitmask.md) cuando $n \le 20$. El de Euler se resuelve en tiempo lineal.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Destroying Bridges](https://codeforces.com/problemset/problem/1944/A) | Codeforces 1944A | 800 | grafos, voraz, matemática |
| <input type="checkbox" disabled> | Fácil | [Long Jumps](https://codeforces.com/problemset/problem/1472/C) | Codeforces 1472C | 1100 | DP, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Mocha and Hiking](https://codeforces.com/problemset/problem/1559/C) | Codeforces 1559C | 1200 | constructivo, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Mail Delivery](https://cses.fi/problemset/task/1691) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | Codeforces 580C | 1500 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [NP-Hard Problem](https://codeforces.com/problemset/problem/687/A) | Codeforces 687A | 1500 | DFS, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Teleporters Path](https://cses.fi/problemset/task/1693) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Minimum Euler Cycle](https://codeforces.com/problemset/problem/1334/D) | Codeforces 1334D | 1800 | constructivo, grafos, voraz, implementación |
| <input type="checkbox" disabled> | Difícil | [One-Way Reform](https://codeforces.com/problemset/problem/723/E) | Codeforces 723E | 2200 | constructivo, DFS, flujos, grafos, voraz |
| <input type="checkbox" disabled> | Muy difícil | [De Bruijn Sequence](https://cses.fi/problemset/task/1692) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Tanya and Password](https://codeforces.com/problemset/problem/508/D) | Codeforces 508D | 2500 | DFS, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Johnny and Megan's Necklace](https://codeforces.com/problemset/problem/1361/C) | Codeforces 1361C | 2500 | búsqueda binaria, máscaras de bits, constructivo, DFS, DSU, grafos |

Los problemas fáciles que usan ciclos eulerianos son escasos; las primeras filas practican la parte previa (grados y conectividad en grafos).


## Errores comunes

- Comprobar solo los grados y olvidar la conectividad de las aristas.
- En un grafo no dirigido, marcar la arista como usada solo en un sentido: la misma arista aparece en la lista de ambos extremos. Por eso guardamos su **identificador** y marcamos `usada[id]`.
- Usar recursión para $m$ grande: el camino puede tener $10^5$ o más vértices y la recursión desbordaría la pila. Por eso el código usa una pila explícita.
- Empezar en un vértice de grado par cuando hay dos de grado impar: no hay camino que empiece ahí.
- En un grafo dirigido, mirar el grado total y no los de entrada y salida por separado.
