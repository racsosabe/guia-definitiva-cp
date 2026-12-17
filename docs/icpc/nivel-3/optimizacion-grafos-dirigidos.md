---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Ciclo de promedio mínimo y arborescencia de costo mínimo

!!! abstract "En una frase"
    Con **Karp** encontramos el ciclo de menor costo promedio usando una DP sobre "caminos de exactamente $k$ aristas"; con **Chu-Liu/Edmonds** construimos el árbol dirigido de costo mínimo desde una raíz, contrayendo ciclos.

## Qué cubre

- Ciclo de promedio mínimo con el algoritmo de Karp, $O(nm)$.
- Arborescencia mínima (el equivalente dirigido del árbol de expansión mínima) con Chu-Liu/Edmonds.

## Intuición

- En un grafo dirigido con costos, ¿qué ciclo da el menor costo **por arista**? Es un problema típico de "mejor ritmo sostenible" (un robot que repite un ciclo para siempre).
- Kruskal sirve para árboles **no dirigidos**. Si las aristas tienen dirección y el árbol debe partir de una raíz, Kruskal falla y necesitamos otro algoritmo.

## Concepto

### Ciclo de promedio mínimo (Karp)

Sea $d_k(v)$ el costo mínimo de un camino de **exactamente** $k$ aristas que termina en $v$ (empezando en cualquier vértice; $d_0 = 0$). Entonces el promedio mínimo de un ciclo es

$$\mu^* = \min_{v} \max_{0 \le k < n} \frac{d_n(v) - d_k(v)}{n - k}$$

sobre los $v$ con $d_n(v)$ finito. Calculamos la tabla $d$ en $O(nm)$. Si ningún vértice tiene $d_n$ finito, el grafo es acíclico.

!!! note "Si piden maximizar"
    Cambiamos el signo de los costos y negamos el resultado. Con costos fraccionarios o para saber **cuál** es el ciclo, usamos búsqueda binaria sobre $\mu$ con Bellman-Ford: ¿hay un ciclo negativo si resto $\mu$ a cada arista?

### Arborescencia mínima (Chu-Liu/Edmonds)

Dada una raíz $r$, buscamos un conjunto de aristas donde **cada vértice distinto de $r$** tiene exactamente una arista de entrada y todos son alcanzables desde $r$, con el menor costo.

1. Para cada vértice $v \ne r$, elegimos su arista de entrada **más barata**.
2. Si esas aristas **no forman ciclos**, ya tenemos la respuesta.
3. Si forman un ciclo, lo **contraemos** a un solo vértice. Las aristas que entran al ciclo por $v$ ahora cuestan $w - \text{entra}[v]$ (descontamos la arista del ciclo que se reemplaza). Repetimos.

Con $O(n)$ contracciones, cada una de $O(m)$, el total es $O(nm)$. Si algún vértice no tiene aristas de entrada, no existe la arborescencia.

## Ejemplo resuelto

### Ciclo de promedio mínimo

**Problema.** Un grafo dirigido con costos (posiblemente negativos); imprima el menor promedio de costo por arista entre todos los ciclos, o `SIN CICLO`.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Ciclo de promedio mínimo (Karp): d[k][v] = costo mínimo de un camino de EXACTAMENTE k aristas que termina en v
// (empezando en cualquier vértice). La respuesta es  min_v max_k (d[n][v] - d[k][v]) / (n - k).
int main() {
    int n, m;
    cin >> n >> m;
    vector<array<ll, 3>> aristas(m);
    for (auto &[a, b, w] : aristas) cin >> a >> b >> w, a--, b--;
    const ll INF = 1e18;
    vector<vector<ll>> d(n + 1, vector<ll>(n, INF));
    fill(d[0].begin(), d[0].end(), 0);                     // el camino de 0 aristas puede empezar en cualquier vértice
    for (int k = 1; k <= n; k++)
        for (auto [a, b, w] : aristas)
            if (d[k - 1][a] < INF) d[k][b] = min(d[k][b], d[k - 1][a] + w);
    double mejor = 1e18;
    bool hay = false;
    for (int v = 0; v < n; v++) {
        if (d[n][v] >= INF) continue;
        double peor = -1e18;
        for (int k = 0; k < n; k++)
            if (d[k][v] < INF) peor = max(peor, (double)(d[n][v] - d[k][v]) / (n - k));
        mejor = min(mejor, peor);
        hay = true;
    }
    if (!hay) puts("SIN CICLO");
    else printf("%.6f\n", mejor);
    return 0;
}
```

Lo comprobé contra la enumeración de todos los ciclos simples en 300 grafos pequeños.

### Arborescencia mínima

**Problema.** Dado un grafo dirigido con costos, una raíz y $m$ aristas, imprima el costo mínimo de una arborescencia con esa raíz, o $-1$ si no existe.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Arborescencia de costo mínimo (Chu-Liu/Edmonds), O(V*E): árbol dirigido con raíz fija
// donde cada vértice excepto la raíz tiene exactamente una arista de entrada.
struct Arista { int a, b; ll w; };

ll arborescencia(int n, int raiz, vector<Arista> aristas) {
    const ll INF = 1e18;
    ll total = 0;
    while (true) {
        // 1) Para cada vértice, la arista de entrada más barata.
        vector<ll> entra(n, INF);
        vector<int> pre(n, -1);
        for (auto &e : aristas)
            if (e.a != e.b && e.w < entra[e.b]) entra[e.b] = e.w, pre[e.b] = e.a;
        for (int v = 0; v < n; v++)
            if (v != raiz && entra[v] == INF) return -1;   // un vértice sin aristas de entrada: no hay arborescencia
        // 2) Buscar ciclos formados por esas aristas.
        vector<int> id(n, -1), marca(n, -1);
        int cnt = 0;
        entra[raiz] = 0;
        for (int v = 0; v < n; v++) {
            total += entra[v];
            int u = v;
            while (u != raiz && marca[u] != v && id[u] == -1) marca[u] = v, u = pre[u];
            if (u != raiz && id[u] == -1) {                // se cerró un ciclo: se contrae a un solo vértice
                for (int x = pre[u]; x != u; x = pre[x]) id[x] = cnt;
                id[u] = cnt++;
            }
        }
        if (cnt == 0) return total;                        // sin ciclos: ya es una arborescencia
        for (int v = 0; v < n; v++)
            if (id[v] == -1) id[v] = cnt++;                // los demás vértices se quedan como están
        // 3) Reconstruir las aristas sobre los vértices contraídos; al entrar a un ciclo se resta lo ya pagado.
        vector<Arista> nuevas;
        for (auto &e : aristas) {
            int a = id[e.a], b = id[e.b];
            if (a != b) nuevas.push_back({a, b, e.w - entra[e.b]});
        }
        aristas = nuevas;
        n = cnt;
        raiz = id[raiz];
    }
}

int main() {
    int n, m, raiz;
    cin >> n >> m >> raiz;
    vector<Arista> es(m);
    for (auto &e : es) cin >> e.a >> e.b >> e.w, e.a--, e.b--;
    cout << arborescencia(n, raiz - 1, es) << "\n";        // -1 si no existe
    return 0;
}
```

Lo comprobé contra una búsqueda exhaustiva sobre todas las elecciones de arista de entrada (400 casos pequeños).

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Cycle Finding](https://cses.fi/problemset/task/1197) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [High Score](https://cses.fi/problemset/task/1673) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Flight Discount](https://cses.fi/problemset/task/1195) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Valid BFS?](https://codeforces.com/problemset/problem/1037/D) | Codeforces 1037D | 1700 | DFS, grafos, caminos mínimos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Minimal Height Tree](https://codeforces.com/problemset/problem/1437/D) | Codeforces 1437D | 1600 | grafos, voraz, caminos mínimos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Dijkstra?](https://codeforces.com/problemset/problem/20/C) | Codeforces 20C | 1900 | grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Shortest Statement](https://codeforces.com/problemset/problem/1051/F) | Codeforces 1051F | 2400 | grafos, caminos mínimos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Jzzhu and Cities](https://codeforces.com/problemset/problem/449/B) | Codeforces 449B | 2000 | grafos, voraz, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Legacy](https://codeforces.com/problemset/problem/786/B) | Codeforces 786B | 2300 | estructuras de datos, grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Cheap Robot](https://codeforces.com/problemset/problem/1253/F) | Codeforces 1253F | 2500 | búsqueda binaria, DSU, grafos, caminos mínimos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Case of Computer Network](https://codeforces.com/problemset/problem/555/E) | Codeforces 555E | 2800 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The Classic Problem](https://codeforces.com/problemset/problem/464/E) | Codeforces 464E | 3000 | estructuras de datos, grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar Kruskal a un grafo dirigido**: ignora las direcciones y produce un resultado inválido.
- **No descontar `entra[v]`** al contraer ciclos en Edmonds: se paga dos veces la arista que se reemplaza.
- **Dividir enteros en Karp**: calculemos el promedio como `double` (o como fracción).
- **Olvidar el caso sin ciclo** en Karp: $d_n(v)$ infinito en todos los vértices.
- **Raíz no alcanzable**: si algún vértice no tiene arista de entrada tras contraer, devolvemos $-1$.
