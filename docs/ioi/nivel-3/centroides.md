---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b, DS5"
---

# Centroides y su descomposición

!!! abstract "En una frase"
    El centroide de un árbol es un vértice que lo divide en partes de a lo sumo la mitad del tamaño; si repetimos esa división, cualquier camino del árbol pasa por $O(\log n)$ centroides.

## Qué cubre

- La diferencia entre el **centro** y el **centroide** de un árbol.
- Cómo hallar un centroide.
- La **descomposición en centroides** y por qué tiene profundidad $O(\log n)$.
- Consultas de distancia a un conjunto cambiante de vértices.

## Intuición

Para dividir un árbol en partes pequeñas, un buen vértice de corte es uno cuyo retiro deje **componentes de a lo sumo $n/2$ vértices**. Ese vértice siempre existe y se llama **centroide**. Al quitarlo, dividimos cada componente con su propio centroide, y así sucesivamente: como el tamaño se reduce a la mitad (o menos) en cada nivel, hay $O(\log n)$ niveles.

Esto convierte cualquier camino $u \to v$ del árbol en algo muy manejable: el camino pasa por el centroide **más alto** que lo separa, y ese es un solo vértice donde podemos resumir la información.

## Concepto

### Centro y centroide no son lo mismo

| | Definición | Cómo se halla |
|---|---|---|
| **Centro** | El vértice (o los dos) que minimiza la distancia al más lejano | El punto medio de un [diámetro](../nivel-2/arboles.md) |
| **Centroide** | El vértice que minimiza el tamaño de la mayor componente al quitarlo | Bajando hacia el hijo más pesado |

El sílabo de la IOI incluye ambos ("estructura de árboles: centro, centroide").

### Hallar un centroide

1. Calculamos el tamaño $tam(v)$ de cada subárbol, con el árbol enraizado en cualquier vértice.
2. Empezamos en la raíz. Mientras algún hijo $v$ tenga $tam(v) > n/2$, bajamos a ese hijo.
3. Al detenernos, el vértice actual es un centroide: ningún hijo pesa más de $n/2$, y la parte que queda "arriba" pesa $n - tam(\text{actual}) < n/2$, porque bajamos solo por hijos con más de $n/2$.

### La descomposición

1. Hallamos el centroide $c$ del árbol y lo marcamos como **raíz** del árbol de centroides.
2. Quitamos $c$: el árbol se separa en componentes.
3. Aplicamos el paso 1 en cada componente; el centroide de cada una queda como **hijo** de $c$ en el árbol de centroides.

Este árbol de centroides tiene altura $\le \lfloor \log_2 n \rfloor + 1$ y es el que usamos para responder consultas. Para cada vértice $v$, sus **ancestros en el árbol de centroides** son $O(\log n)$, y guardamos la distancia de $v$ a cada uno (`dist_c[nivel][v]`).

!!! warning "Sin recursión profunda"
    En un árbol que es una cadena de $2 \times 10^5$ vértices, un DFS recursivo para calcular tamaños tiene profundidad $2 \times 10^5$ y desborda la pila. El código de abajo usa BFS para eso, y solo la recursión **sobre el árbol de centroides**, que tiene profundidad $O(\log n)$.

## Ejemplo resuelto

**Problema.** Se tiene un árbol de $n$ vértices, todos **no rojos** al inicio. Hay $q$ operaciones: `1 v` pinta de rojo el vértice $v$, y `2 v` pide imprimir la distancia (en aristas) desde $v$ al vértice rojo más cercano, o `-1` si no hay ninguno.

La idea: cada vértice $c$ del árbol de centroides guarda `mejor[c]`, la distancia mínima desde $c$ a un rojo de su componente. Para una consulta en $v$, la ruta de $v$ al rojo más cercano $r$ **pasa por el centroide más alto** que separa a $v$ de $r$, así que nos basta mirar los $O(\log n)$ ancestros $c$ de $v$ y tomar el mínimo de `mejor[c] + dist(c, v)`. (Si el camino no pasa por $c$, la suma no puede ser menor que la distancia real, así que el mínimo sigue siendo correcto.)

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005, LOG = 18;
const int INF = 1e9;

vector<int> g[MAXN];
int n, tam[MAXN], par[MAXN], nivel[MAXN], padre_c[MAXN], dist_c[LOG][MAXN], mejor[MAXN];
bool quitado[MAXN];
vector<int> orden;                    // los nodos de la componente actual, en orden de BFS

// BFS desde u sin salir de la componente (los centroides ya quitados cortan el árbol).
// Se usa BFS y no recursión: en una cadena de 2*10^5 nodos la recursión desbordaría la pila.
void bfs(int u) {
    orden.clear();
    orden.push_back(u);
    par[u] = 0;
    for (size_t i = 0; i < orden.size(); i++) {
        int x = orden[i];
        for (int v : g[x])
            if (v != par[x] && !quitado[v]) {
                par[v] = x;
                orden.push_back(v);
            }
    }
}

void descomponer(int u, int p, int lev) {
    bfs(u);
    for (int x : orden) tam[x] = 1;
    for (int i = (int)orden.size() - 1; i > 0; i--)    // tamaños, de las hojas hacia la raíz
        tam[par[orden[i]]] += tam[orden[i]];

    int total = tam[u], c = u;                         // se baja mientras un hijo pese más de total/2
    for (bool sigue = true; sigue;) {
        sigue = false;
        for (int v : g[c])
            if (v != par[c] && !quitado[v] && tam[v] * 2 > total) {
                c = v;
                sigue = true;
                break;
            }
    }

    nivel[c] = lev;
    padre_c[c] = p;                                    // padre en el árbol de centroides
    bfs(c);                                            // distancias desde c a toda su componente
    dist_c[lev][c] = 0;
    for (int x : orden)
        if (x != c) dist_c[lev][x] = dist_c[lev][par[x]] + 1;

    quitado[c] = true;
    for (int v : g[c])
        if (!quitado[v]) descomponer(v, c, lev + 1);   // la recursión solo baja O(log n) niveles
}

void pintar(int v) {                  // v pasa a ser rojo: se actualizan sus ancestros centroides
    for (int c = v; c != 0; c = padre_c[c])
        mejor[c] = min(mejor[c], dist_c[nivel[c]][v]);
}

int consultar(int v) {                // distancia al nodo rojo más cercano
    int res = INF;
    for (int c = v; c != 0; c = padre_c[c])
        res = min(res, mejor[c] + dist_c[nivel[c]][v]);
    return res;
}

int main() {
    int q;
    scanf("%d %d", &n, &q);
    for (int i = 1; i < n; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        g[a].push_back(b);
        g[b].push_back(a);
    }
    descomponer(1, 0, 0);
    fill(mejor, mejor + n + 1, INF);
    while (q--) {
        int tipo, v;
        scanf("%d %d", &tipo, &v);
        if (tipo == 1) pintar(v);
        else {
            int d = consultar(v);
            printf("%d\n", d >= INF ? -1 : d);
        }
    }
    return 0;
}
```

El preproceso es $O(n \log n)$ de tiempo y memoria (la tabla `dist_c` tiene $18 \times n$ enteros), y cada operación es $O(\log n)$.

## Otros usos

- **Contar pares de vértices a distancia exactamente $k$** (o a lo sumo $k$): para cada centroide contamos los pares cuyo camino pasa por él, y descartamos los que quedan en la misma subcomponente.
- **Consultas de camino** que se resuelven combinando información de $u$ y de $v$ hasta su centroide común.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | Codeforces 580C | 1500 | DFS, grafos, árboles |
| <input type="checkbox" disabled> | Fácil | [Subordinates](https://cses.fi/problemset/task/1674) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Tree Diameter](https://cses.fi/problemset/task/1131) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Distance in Tree](https://codeforces.com/problemset/problem/161/D) | Codeforces 161D | 1800 | DFS, DP, árboles |
| <input type="checkbox" disabled> | Medio | [Tree Distances I](https://cses.fi/problemset/task/1132) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Linova and Kingdom](https://codeforces.com/problemset/problem/1336/A) | Codeforces 1336A | 1600 | DFS, DP, voraz, ordenamiento, árboles |
| <input type="checkbox" disabled> | Difícil | [Ciel the Commander](https://codeforces.com/problemset/problem/321/C) | Codeforces 321C | 2100 | constructivo, DFS, divide y vencerás, voraz, árboles |
| <input type="checkbox" disabled> | Difícil | [Palindromes in a Tree](https://codeforces.com/problemset/problem/914/E) | Codeforces 914E | 2400 | máscaras de bits, estructuras de datos, divide y vencerás, árboles |
| <input type="checkbox" disabled> | Difícil | [Xenia and Tree](https://codeforces.com/problemset/problem/342/E) | Codeforces 342E | 2400 | estructuras de datos, divide y vencerás, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Digit Tree](https://codeforces.com/problemset/problem/715/C) | Codeforces 715C | 2700 | DFS, divide y vencerás, DSU, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Fixed-Length Paths II](https://cses.fi/problemset/task/2081) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Freezing with Style](https://codeforces.com/problemset/problem/150/E) | Codeforces 150E | 3000 | búsqueda binaria, estructuras de datos, divide y vencerás, árboles |


## Errores comunes

- No marcar el centroide como quitado antes de entrar en los hijos: la recursión volvería a verlo.
- Calcular el centroide con tamaños de un árbol que incluye vértices ya quitados.
- Guardar las distancias con un solo arreglo: cada vértice tiene una distancia **distinta por nivel**, así que indexamos por (nivel, vértice).
- Usar DFS recursivo para los tamaños en un árbol de $2 \times 10^5$ vértices con forma de cadena.
- Confundir el árbol original con el árbol de centroides: recorremos `padre_c`, no el árbol de entrada.
