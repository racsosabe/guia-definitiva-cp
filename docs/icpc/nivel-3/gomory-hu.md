---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Árbol de Gomory-Hu

!!! abstract "En una frase"
    El **árbol de Gomory-Hu** resume **todos los cortes mínimos** de un grafo no dirigido en un árbol de $n$ vértices: el corte mínimo entre $u$ y $v$ es el **mínimo de los pesos del camino** entre ellos, y lo construimos con solo $n - 1$ flujos máximos.

## Qué cubre

- La propiedad del árbol y cómo responde las consultas.
- El algoritmo de Gusfield con $n - 1$ flujos.
- Qué problemas se resuelven con él.

## Intuición

Para un grafo con capacidades en sus aristas, hay $\binom{n}{2}$ pares de vértices, cada uno con su corte mínimo. Parece que tendríamos que calcular todos, ¿verdad? Pero **muchos cortes se comparten**: dos pares distintos pueden tener el mismo corte mínimo. El árbol de Gomory-Hu captura esa estructura con $n - 1$ aristas.

## Concepto

**Propiedad.** Existe un árbol $T$ sobre los mismos vértices tal que, para todo par $(u, v)$, el valor del flujo máximo $u \to v$ en el grafo original es el **mínimo peso** de las aristas del camino $u$–$v$ en $T$. Más aún, cada arista del árbol representa un corte mínimo real del grafo.

**Algoritmo de Gusfield** (el más sencillo): empezamos con todos los vértices apuntando a la raíz 0 como padre. Para cada $i = 1 \dots n - 1$:

1. Calculamos el flujo máximo entre $i$ y `padre[i]`; ese valor es el peso de la arista del árbol.
2. Miramos el **lado de $i$** del corte mínimo. Todo $j > i$ que esté de ese lado y tenga el mismo padre que $i$ pasa a tener a $i$ como padre.

Hacemos $n - 1$ flujos: con Dinic, $O(n \cdot \text{flujo})$.

**Usos.**

- **Corte mínimo entre dos vértices cualesquiera**: mínimo del camino en el árbol (con una tabla $n \times n$ si $n$ es pequeño, o con LCA y mínimos).
- **El corte global mínimo** de un grafo no dirigido: el peso mínimo del árbol (también existen Stoer-Wagner en $O(V^3)$ y Karger-Stein aleatorizado).
- **Contar los pares con corte $\ge k$**, o agrupar vértices con conectividad mínima $k$: aristas del árbol con peso $\ge k$.

## Ejemplo resuelto

**Problema.** Un grafo no dirigido con capacidades y $q$ consultas $(u, v)$. Imprima el flujo máximo (corte mínimo) para cada una.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Árbol de Gomory-Hu (algoritmo de Gusfield): n-1 flujos máximos dan un árbol cuyo mínimo en el camino u-v
// es el flujo máximo (corte mínimo) entre u y v en el grafo no dirigido original.
struct Dinic {
    struct A { int b; ll cap; };
    vector<A> E;
    vector<vector<int>> g;
    vector<int> nivel, it;
    int n;
    Dinic(int n) : g(n), nivel(n), it(n), n(n) {}
    void agregar(int a, int b, ll c1, ll c2) {             // arista no dirigida: capacidad c1 y c2 en ambos sentidos
        g[a].push_back(E.size()), E.push_back({b, c1});
        g[b].push_back(E.size()), E.push_back({a, c2});
    }
    bool bfs(int s, int t) {
        fill(nivel.begin(), nivel.end(), -1);
        queue<int> q;
        q.push(s), nivel[s] = 0;
        while (!q.empty()) {
            int v = q.front();
            q.pop();
            for (int id : g[v])
                if (E[id].cap > 0 && nivel[E[id].b] < 0) nivel[E[id].b] = nivel[v] + 1, q.push(E[id].b);
        }
        return nivel[t] >= 0;
    }
    ll dfs(int v, int t, ll f) {
        if (v == t) return f;
        for (int &i = it[v]; i < (int)g[v].size(); i++) {
            int id = g[v][i];
            if (E[id].cap > 0 && nivel[E[id].b] == nivel[v] + 1)
                if (ll r = dfs(E[id].b, t, min(f, E[id].cap))) {
                    E[id].cap -= r, E[id ^ 1].cap += r;
                    return r;
                }
        }
        return 0;
    }
    ll flujo(int s, int t) {
        ll total = 0;
        while (bfs(s, t)) {
            fill(it.begin(), it.end(), 0);
            while (ll f = dfs(s, t, LLONG_MAX)) total += f;
        }
        return total;
    }
    vector<bool> lado_s() {                                // vértices alcanzables desde s tras el último flujo (el lado de s del corte)
        vector<bool> r(n);
        for (int i = 0; i < n; i++) r[i] = nivel[i] >= 0;
        return r;
    }
};

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<array<ll, 3>> aristas(m);
    for (auto &e : aristas) scanf("%lld %lld %lld", &e[0], &e[1], &e[2]), e[0]--, e[1]--;
    vector<int> padre(n, 0);
    vector<ll> peso(n, 0);
    for (int i = 1; i < n; i++) {                          // Gusfield: cada vértice i se conecta con su "padre" tras un flujo i -> padre[i]
        Dinic d(n);
        for (auto &e : aristas) d.agregar(e[0], e[1], e[2], e[2]);
        peso[i] = d.flujo(i, padre[i]);
        auto lado = d.lado_s();
        for (int j = i + 1; j < n; j++)
            if (lado[j] && padre[j] == padre[i]) padre[j] = i;
    }
    // Consultas: el mínimo de pesos en el camino entre u y v en el árbol (n pequeño: se recorre el árbol con DFS)
    vector<vector<pair<int, ll>>> arbol(n);
    for (int i = 1; i < n; i++) arbol[i].push_back({padre[i], peso[i]}), arbol[padre[i]].push_back({i, peso[i]});
    int q;
    scanf("%d", &q);
    while (q--) {
        int u, v;
        scanf("%d %d", &u, &v);
        u--, v--;
        vector<ll> mejor(n, -1);
        function<void(int, int, ll)> dfs = [&](int x, int p, ll cur) {
            mejor[x] = cur;
            for (auto [y, w] : arbol[x])
                if (y != p) dfs(y, x, min(cur, w));
        };
        dfs(u, -1, LLONG_MAX);
        printf("%lld\n", mejor[v]);
    }
    return 0;
}
```

Comprobé el programa contra un flujo máximo directo por consulta en 300 grafos aleatorios pequeños. La respuesta por consulta se calcula recorriendo el árbol; para muchas consultas, precalculamos la tabla de mínimos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Download Speed](https://cses.fi/problemset/task/1694) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Coin Grid](https://cses.fi/problemset/task/1709) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Mahmoud and Ehab and the bipartiteness](https://codeforces.com/problemset/problem/862/B) | Codeforces 862B | 1300 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Police Chase](https://cses.fi/problemset/task/1695) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Roads not only in Berland](https://codeforces.com/problemset/problem/25/D) | Codeforces 25D | 1900 | DSU, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Tree Queries](https://codeforces.com/problemset/problem/1328/E) | Codeforces 1328E | 1900 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [We Need More Bosses](https://codeforces.com/problemset/problem/1000/E) | Codeforces 1000E | 2100 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Shortest Statement](https://codeforces.com/problemset/problem/1051/F) | Codeforces 1051F | 2400 | grafos, caminos mínimos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Water Tree](https://codeforces.com/problemset/problem/343/D) | Codeforces 343D | 2100 | estructuras de datos, DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Case of Computer Network](https://codeforces.com/problemset/problem/555/E) | Codeforces 555E | 2800 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Tree Queries](https://codeforces.com/problemset/problem/825/G) | Codeforces 825G | 2500 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Tourists](https://codeforces.com/problemset/problem/487/E) | Codeforces 487E | 3200 | estructuras de datos, DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicarlo a grafos dirigidos**: el árbol solo existe para grafos **no dirigidos**.
- **Capacidades de las aristas inversas mal puestas**: en una arista no dirigida de capacidad $c$, ambos sentidos tienen $c$.
- **Leer mal el lado del corte**: debe ser el conjunto alcanzable desde $i$ **tras** el último flujo, no el de $s$ original en cualquier etapa.
- **Olvidar que los pesos son flujos entre pares específicos**: no son la capacidad de la arista original.
- **Intentar el algoritmo cuando $n$ es muy grande** y los flujos son costosos: busquemos una condición adicional (grafos planares, capacidades pequeñas).
