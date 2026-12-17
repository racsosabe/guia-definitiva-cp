---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Cartero chino y árbol de Steiner

!!! abstract "En una frase"
    Dos problemas clásicos de grafos con **DP sobre máscaras de un conjunto pequeño**: el **cartero chino** (recorrer todas las aristas al menor costo) se reduce a emparejar los vértices de grado impar, y el **árbol de Steiner** (conectar unos terminales con el menor peso) lo resolvemos con una DP sobre subconjuntos de terminales y caminos mínimos.

## Qué cubre

- Cartero chino en grafos no dirigidos: circuitos eulerianos y el emparejamiento de vértices de grado impar.
- Árbol de Steiner: la DP $dp[\text{mask}][v]$ con Dijkstra.
- Por qué el número de "vértices especiales" debe ser pequeño.

## Intuición

- **Cartero chino.** Un circuito que recorra **cada arista exactamente una vez** existe si y solo si todos los grados son pares (euleriano). Si hay vértices de grado impar, tenemos que **repetir** algunas aristas para arreglar la paridad. Podemos ver las repeticiones como **caminos entre pares** de vértices impares, y escogemos el emparejamiento de menor costo total.
- **Árbol de Steiner.** Un árbol generador mínimo conecta **todos** los vértices; aquí solo tenemos que conectar los $k$ **terminales**, y podemos usar otros vértices como intermedios si conviene.

## Concepto

### Cartero chino (no dirigido)

1. Sumamos los pesos de todas las aristas: es el costo base.
2. Calculamos distancias mínimas entre todos los pares (Floyd-Warshall).
3. Sea $I$ el conjunto de vértices de grado impar ($|I|$ es siempre par). Hallamos el **emparejamiento perfecto de costo mínimo** de $I$ usando las distancias: con una DP sobre máscaras, tomando siempre el primer vértice libre y probando con quién se empareja. Es $O(2^{|I|}\,|I|)$.
4. La respuesta es el costo base más el costo del emparejamiento.

Con $|I|$ grande usamos emparejamiento general de costo mínimo (*blossom* ponderado). En grafos **dirigidos** el problema es otro (requiere flujo de costo mínimo).

### Árbol de Steiner

Sea $dp[\text{mask}][v]$ el costo mínimo de un árbol que conecta los terminales de `mask` y **contiene a $v$**. Transiciones:

1. **Unir dos subárboles** que comparten $v$: $dp[\text{mask}][v] = \min_{\text{sub} \subset \text{mask}}\, dp[\text{sub}][v] + dp[\text{mask} \setminus \text{sub}][v]$.
2. **Mover la raíz** por una arista $(v, u)$ de peso $w$: $dp[\text{mask}][u] \leftarrow dp[\text{mask}][v] + w$. Lo hacemos con un **Dijkstra** por cada máscara.

La respuesta es $\min_v dp[\text{todos}][v]$. Complejidad: $O(3^k\,n + 2^k\,m \log n)$.

!!! note "Cuándo importa"
    $k$ debe ser pequeño (hasta ~10 en el caso del Steiner, ~20 en el cartero). Para $k$ grande, el problema es NP-difícil y usamos aproximaciones.

## Ejemplo resuelto

### Cartero chino

**Problema.** Un grafo no dirigido y conexo con pesos. Imprima el costo mínimo de un circuito que recorra todas las aristas.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Problema del cartero chino (grafo no dirigido, conexo): recorrer TODAS las aristas al menor costo y volver al inicio.
// Si todos los grados son pares, el costo es la suma de las aristas (circuito euleriano). Si no, hay que repetir aristas:
// se emparejan los vértices de grado impar por caminos mínimos con costo mínimo total. (DP sobre máscaras de los impares.)
int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    const ll INF = 1e15;
    vector<vector<ll>> d(n, vector<ll>(n, INF));
    vector<int> grado(n, 0);
    ll total = 0;
    for (int i = 0; i < n; i++) d[i][i] = 0;
    for (int i = 0; i < m; i++) {
        int a, b;
        ll w;
        scanf("%d %d %lld", &a, &b, &w);
        a--, b--;
        d[a][b] = min(d[a][b], w), d[b][a] = min(d[b][a], w);
        grado[a]++, grado[b]++;
        total += w;
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    vector<int> impares;
    for (int v = 0; v < n; v++)
        if (grado[v] % 2) impares.push_back(v);
    int k = impares.size();
    vector<ll> dp(1 << k, INF);                            // dp[mask]: costo mínimo de emparejar los impares de 'mask'
    dp[0] = 0;
    for (int mask = 0; mask < (1 << k); mask++) {
        if (dp[mask] >= INF) continue;
        int i = 0;
        while (i < k && (mask >> i & 1)) i++;              // el primer impar libre se empareja con algún otro
        if (i == k) continue;
        for (int j = i + 1; j < k; j++)
            if (!(mask >> j & 1))
                dp[mask | 1 << i | 1 << j] = min(dp[mask | 1 << i | 1 << j], dp[mask] + d[impares[i]][impares[j]]);
    }
    printf("%lld\n", total + dp[(1 << k) - 1]);
    return 0;
}
```

Comprobé el programa contra una enumeración de multiplicidades de aristas (cada una repetida entre 1 y 3 veces, con grados pares) en 200 grafos pequeños.

### Árbol de Steiner

**Problema.** Un grafo con pesos y $k$ vértices terminales. Imprima el peso mínimo de un árbol que los conecte.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Árbol de Steiner: conectar un conjunto de k terminales con el menor peso total, pudiendo usar otros vértices.
// dp[mask][v] = costo mínimo de un árbol que conecta los terminales de 'mask' y contiene a v.
// Transiciones: (1) unir dos subárboles que comparten v; (2) mover la raíz con caminos mínimos (Dijkstra). O(3^k n + 2^k m log n).
int main() {
    int n, m, k;
    scanf("%d %d %d", &n, &m, &k);
    vector<vector<pair<int, ll>>> g(n);
    for (int i = 0; i < m; i++) {
        int a, b;
        ll w;
        scanf("%d %d %lld", &a, &b, &w);
        a--, b--;
        g[a].push_back({b, w}), g[b].push_back({a, w});
    }
    vector<int> term(k);
    for (auto &t : term) scanf("%d", &t), t--;
    const ll INF = 1e15;
    vector<vector<ll>> dp(1 << k, vector<ll>(n, INF));
    for (int i = 0; i < k; i++) dp[1 << i][term[i]] = 0;
    for (int mask = 1; mask < (1 << k); mask++) {
        for (int sub = (mask - 1) & mask; sub > 0; sub = (sub - 1) & mask)        // unir dos partes en el mismo vértice
            for (int v = 0; v < n; v++) dp[mask][v] = min(dp[mask][v], dp[sub][v] + dp[mask ^ sub][v]);
        priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;       // extender por aristas: Dijkstra con los dp actuales
        for (int v = 0; v < n; v++)
            if (dp[mask][v] < INF) pq.push({dp[mask][v], v});
        while (!pq.empty()) {
            auto [c, v] = pq.top();
            pq.pop();
            if (c > dp[mask][v]) continue;
            for (auto [u, w] : g[v])
                if (c + w < dp[mask][u]) dp[mask][u] = c + w, pq.push({dp[mask][u], u});
        }
    }
    ll mejor = INF;
    for (int v = 0; v < n; v++) mejor = min(mejor, dp[(1 << k) - 1][v]);
    printf("%lld\n", mejor >= INF ? -1 : mejor);
    return 0;
}
```

Comprobé el programa contra una enumeración de todos los subconjuntos de aristas en 300 grafos pequeños.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Teleporters Path](https://cses.fi/problemset/task/1693) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Mail Delivery](https://cses.fi/problemset/task/1691) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | Codeforces 1097B | 1200 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [De Bruijn Sequence](https://cses.fi/problemset/task/1692) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Hamiltonian Flights](https://cses.fi/problemset/task/1690) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Nastya and Scoreboard](https://codeforces.com/problemset/problem/1340/B) | Codeforces 1340B | 1700 | máscaras de bits, DP, grafos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [A Simple Task](https://codeforces.com/problemset/problem/11/D) | Codeforces 11D | 2200 | máscaras de bits, DP, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Snakes](https://codeforces.com/problemset/problem/2051/G) | Codeforces 2051G | 2100 | máscaras de bits, DP, DSU, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Equalization](https://codeforces.com/problemset/problem/2075/D) | Codeforces 2075D | 2000 | máscaras de bits, fuerza bruta, DP, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Genius](https://codeforces.com/problemset/problem/1497/D) | Codeforces 1497D | 2500 | máscaras de bits, DP, grafos, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Minecraft](https://codeforces.com/problemset/problem/1994/G) | Codeforces 1994G | 2600 | máscaras de bits, fuerza bruta, DP, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Kuroni and Antihype](https://codeforces.com/problemset/problem/1305/G) | Codeforces 1305G | 3500 | máscaras de bits, fuerza bruta, DP, DSU, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Cartero chino con un grafo no conexo**: no existe el circuito.
- **Olvidar que las aristas paralelas son válidas**: tomemos el mínimo para las distancias, pero sumemos todas en el costo base.
- **Steiner con la DP en un orden incorrecto**: el Dijkstra de una máscara debe ir **después** de unir sus submáscaras.
- **Memoria**: $2^k \cdot n$ valores; para $k = 10$ y $n = 10^4$ son $10^7$.
- **Confundir Steiner con MST**: el MST conecta **todos** los vértices; el Steiner solo exige los terminales y puede dejar fuera al resto.
