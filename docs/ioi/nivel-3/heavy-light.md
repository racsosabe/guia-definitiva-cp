---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# Descomposición *heavy-light*

!!! abstract "En una frase"
    Partimos el árbol en cadenas verticales de forma que cualquier camino cruce solo $O(\log n)$ de ellas, y así resolvemos las consultas de camino con un *segment tree* sobre un arreglo.

## Qué cubre

- Hijo pesado, aristas pesadas y ligeras, y cadenas.
- Numerar los vértices para que cada cadena sea un tramo continuo de un arreglo.
- Consultas y actualizaciones sobre caminos y sobre subárboles.

## Intuición

Los [*segment trees*](segment-tree.md) responden rangos de un **arreglo**, pero un árbol no es un arreglo. Pero si pudiéramos "estirar" cada camino del árbol en un puñado de tramos consecutivos, podríamos usar un *segment tree*.

La solución es que, de cada vértice, **el hijo con el subárbol más grande** (el hijo pesado) continúe la cadena del padre. Los demás hijos (ligeros) empiezan cadenas nuevas. Como un hijo ligero tiene un subárbol de **menos de la mitad** del de su padre, subir desde cualquier vértice hasta la raíz atraviesa a lo sumo $\log_2 n$ aristas ligeras, y por lo tanto cruza a lo sumo $\log_2 n + 1$ cadenas.

## Concepto

1. **Tamaños.** Calculamos $tam(v)$ para todo vértice.
2. **Hijo pesado.** `pesado[v]` es el hijo con mayor $tam$ (ninguno si $v$ es una hoja).
3. **Cabezas.** `cabeza[v]` es el vértice más alto de la cadena de $v$. El hijo pesado hereda la cabeza del padre; un hijo ligero es su propia cabeza.
4. **Posiciones.** Recorremos el árbol en preorden dejando **siempre primero al hijo pesado**. Así, cada cadena ocupa posiciones consecutivas, con la cabeza al inicio. Como es un preorden, **el subárbol de $v$ ocupa también un tramo continuo**: `pos[v] .. pos[v] + tam[v] - 1`.

### Consulta de camino

Para el camino entre $a$ y $b$:

1. Mientras $a$ y $b$ estén en cadenas distintas, tomamos el que tenga la **cabeza más profunda**, consultamos el tramo `pos[cabeza] .. pos[vértice]` y saltamos al padre de la cabeza.
2. Cuando estén en la misma cadena, consultamos el tramo entre ambos.

Son $O(\log n)$ cadenas y cada consulta de tramo cuesta $O(\log n)$, de modo que cada consulta de camino toma $O(\log^2 n)$. Para un camino podemos usar cualquier operación que el *segment tree* sepa resumir (máximo, suma, etc.).

## Ejemplo resuelto

**Problema.** Un árbol de $n$ vértices con un valor en cada uno. Hay $q$ operaciones: `1 a x` cambia el valor del vértice $a$ a $x$, y `2 a b` pide imprimir el **máximo** de los valores en el camino de $a$ a $b$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005;
vector<int> g[MAXN];
int n, padre[MAXN], prof[MAXN], tam[MAXN], pesado[MAXN], cabeza[MAXN], pos[MAXN];
long long val[MAXN];

// Segment tree iterativo (máximo) sobre las posiciones
long long st[2 * MAXN];
void st_poner(int i, long long x) {
    for (st[i += n] = x; i > 1; i >>= 1) st[i >> 1] = max(st[i], st[i ^ 1]);
}
long long st_max(int l, int r) {           // máximo en [l, r]
    long long res = LLONG_MIN;
    for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) res = max(res, st[l++]);
        if (r & 1) res = max(res, st[--r]);
    }
    return res;
}

void preparar() {
    // 1) Orden de BFS para calcular padre, profundidad y tamaños sin recursión
    vector<int> orden = {1};
    padre[1] = 0;
    for (size_t i = 0; i < orden.size(); i++) {
        int u = orden[i];
        for (int v : g[u])
            if (v != padre[u]) {
                padre[v] = u;
                prof[v] = prof[u] + 1;
                orden.push_back(v);
            }
    }
    for (int i = n - 1; i >= 0; i--) {                 // tamaños y hijo pesado
        int u = orden[i];
        tam[u]++;
        if (padre[u]) {
            tam[padre[u]] += tam[u];
            if (!pesado[padre[u]] || tam[u] > tam[pesado[padre[u]]]) pesado[padre[u]] = u;
        }
    }
    // 2) Numerar los nodos: el hijo pesado se apila al final, así sale primero y cada cadena
    //    queda en posiciones consecutivas
    int cur = 0;
    vector<int> pila = {1};
    cabeza[1] = 1;
    while (!pila.empty()) {
        int u = pila.back();
        pila.pop_back();
        pos[u] = cur++;
        for (int v : g[u])
            if (v != padre[u] && v != pesado[u]) {
                cabeza[v] = v;                          // un hijo ligero abre una cadena nueva
                pila.push_back(v);
            }
        if (pesado[u]) {
            cabeza[pesado[u]] = cabeza[u];              // el hijo pesado continúa la cadena
            pila.push_back(pesado[u]);
        }
    }
}

long long max_camino(int a, int b) {
    long long res = LLONG_MIN;
    while (cabeza[a] != cabeza[b]) {
        if (prof[cabeza[a]] < prof[cabeza[b]]) swap(a, b);   // se sube la cadena que está más abajo
        res = max(res, st_max(pos[cabeza[a]], pos[a]));
        a = padre[cabeza[a]];
    }
    if (prof[a] > prof[b]) swap(a, b);
    return max(res, st_max(pos[a], pos[b]));                 // tramo final, dentro de una misma cadena
}

int main() {
    int q;
    scanf("%d %d", &n, &q);
    for (int i = 1; i <= n; i++) scanf("%lld", &val[i]);
    for (int i = 1; i < n; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        g[a].push_back(b);
        g[b].push_back(a);
    }
    preparar();
    for (int i = 1; i <= n; i++) st_poner(pos[i], val[i]);
    while (q--) {
        int t, a, b;
        scanf("%d %d %d", &t, &a, &b);
        if (t == 1) st_poner(pos[a], b);                     // el valor del nodo a pasa a ser b
        else printf("%lld\n", max_camino(a, b));
    }
    return 0;
}
```

El código lo calcula todo con **BFS y una pila explícita**, no con recursión, porque una cadena de $2 \times 10^5$ vértices desbordaría la pila. El preproceso es $O(n)$, la actualización es $O(\log n)$ y cada consulta de camino es $O(\log^2 n)$.

!!! tip "Sobre aristas y sobre subárboles"
    Si los valores están en las **aristas**, guardamos cada valor en su vértice **hijo** y, en el último tramo de la consulta, excluimos el vértice más alto (el ancestro común). Para consultas de **subárbol** no hace falta recorrer cadenas: nos basta una consulta sobre `pos[v] .. pos[v] + tam[v] - 1`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Subtree Queries](https://cses.fi/problemset/task/1137) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Path Queries](https://cses.fi/problemset/task/1138) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Company Queries I](https://cses.fi/problemset/task/1687) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Company Queries II](https://cses.fi/problemset/task/1688) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Distance Queries](https://cses.fi/problemset/task/1135) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Counting Paths](https://cses.fi/problemset/task/1136) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Danil and a Part-time Job](https://codeforces.com/problemset/problem/877/E) | Codeforces 877E | 2000 | máscaras de bits, estructuras de datos, árboles |
| <input type="checkbox" disabled> | Difícil | [Propagating tree](https://codeforces.com/problemset/problem/383/C) | Codeforces 383C | 2000 | estructuras de datos, DFS, árboles |
| <input type="checkbox" disabled> | Difícil | [Water Tree](https://codeforces.com/problemset/problem/343/D) | Codeforces 343D | 2100 | estructuras de datos, DFS, grafos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Tree Queries](https://codeforces.com/problemset/problem/1254/D) | Codeforces 1254D | 2700 | estructuras de datos, probabilidades, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Tourists](https://codeforces.com/problemset/problem/487/E) | Codeforces 487E | 3200 | estructuras de datos, DFS, grafos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [The Tree](https://codeforces.com/problemset/problem/1017/G) | Codeforces 1017G | 3200 | estructuras de datos |


## Errores comunes

- Mezclar el orden: dejar de poner primero al hijo pesado rompe la continuidad de las cadenas.
- Subir el vértice con **menor profundidad de cabeza**: debemos subir el que tiene la cabeza **más profunda**.
- Olvidar el tramo final cuando $a$ y $b$ ya están en la misma cadena.
- Usar recursión en un árbol con forma de cadena y desbordar la pila.
- Olvidar que los valores están por **posición** (`pos[v]`), no por número de vértice, en el *segment tree*.
