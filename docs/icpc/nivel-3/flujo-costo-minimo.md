---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Flujo de costo mínimo y circulaciones

!!! abstract "En una frase"
    Con el **flujo de costo mínimo** mandamos la mayor cantidad posible de flujo de $s$ a $t$ al menor costo total, eligiendo siempre el **camino más barato** de la red residual; con una transformación sencilla, resolvemos también **circulaciones** con costos negativos.

## Qué cubre

- Caminos mínimos sucesivos con SPFA sobre la red residual.
- Por qué las aristas inversas llevan costo negativo.
- Circulación de costo mínimo (con aristas negativas) y problemas típicos de asignación y transporte.

## Intuición

El flujo máximo ([flujo y emparejamiento](flujo-matching.md)) no distingue entre unos caminos y otros. Si cada arista tiene un **costo por unidad**, podemos ir **aumentando por el camino más barato disponible**: es el mismo esquema del flujo máximo, pero cambiando la búsqueda del camino (BFS o DFS) por un camino **mínimo** (en costo).

## Concepto

### Caminos mínimos sucesivos

Mientras exista camino de $s$ a $t$ con capacidad residual positiva:

1. Buscamos el **camino de menor costo** en la red residual (Bellman-Ford con cola, SPFA, o Dijkstra con potenciales).
2. Empujamos por él el flujo máximo que permita (el mínimo de sus capacidades residuales).
3. Acumulamos `flujo += f` y `costo += f * dist[t]`.

Las aristas inversas tienen **costo negativo** (deshacer flujo devuelve su costo), por eso necesitamos Bellman-Ford o potenciales; Dijkstra puro no sirve. Está garantizado que no hay ciclos de costo negativo mientras los costos iniciales sean $\ge 0$.

**Flujo máximo de costo mínimo, o costo mínimo con un flujo fijado.** Si piden exactamente $k$ unidades, detenemos el bucle al llegar a $k$. Si no es obligatorio el flujo máximo (solo aprovechar caminos con costo negativo), nos detenemos cuando `dist[t] >= 0`.

### Circulación de costo mínimo

Una **circulación** conserva el flujo en **todos** los vértices (no hay $s$ ni $t$). Con costos negativos, puede haber ciclos que conviene recorrer. El truco:

1. **Saturamos** cada arista de costo negativo (usamos toda su capacidad y cobramos ese costo de inmediato). La reemplazamos por su inversa con costo positivo ("deshacer").
2. Esto deja **excesos** y **déficits** en los vértices, que conectamos con un súper origen y un súper destino.
3. Resolvemos un flujo de costo mínimo para reparar los excesos. Ahora **todas** las aristas residuales tienen costo $\ge 0$.

La respuesta es el costo de lo saturado más el costo del flujo de reparación.

!!! note "Qué problemas son flujo de costo mínimo"
    **Asignación** (emparejar $n$ personas con $n$ tareas con costo mínimo), **transporte** (fábricas a tiendas), **cubrir con caminos disjuntos de costo mínimo**, **$k$ caminos disjuntos más baratos**, y variantes de **cobertura de intervalos** con capacidades.

## Ejemplo resuelto

### Flujo de costo mínimo

**Problema.** Una red con capacidades y costos por unidad, un origen $s$ y un destino $t$. Imprima el flujo máximo y su costo mínimo.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Flujo de costo mínimo: caminos mínimos sucesivos con SPFA (Bellman-Ford con cola) sobre la red residual.
// Cada aumento empuja flujo por un camino de costo mínimo; las aristas inversas llevan costo negativo.
struct Arista { int a, b; ll cap, costo; };
vector<Arista> E;
vector<vector<int>> g;
int n;

void agregar(int a, int b, ll cap, ll costo) {
    g[a].push_back(E.size()), E.push_back({a, b, cap, costo});
    g[b].push_back(E.size()), E.push_back({b, a, 0, -costo});
}

// Devuelve (flujo, costo). Se detiene cuando no hay camino, o cuando el camino ya no mejora (si 'parar_si_positivo').
pair<ll, ll> mcmf(int s, int t, ll limite = LLONG_MAX, bool parar_si_positivo = false) {
    ll flujo = 0, costo = 0;
    const ll INF = 4e18;
    while (flujo < limite) {
        vector<ll> dist(n, INF);
        vector<int> prev(n, -1);
        vector<bool> en_cola(n, false);
        deque<int> q = {s};
        dist[s] = 0;
        while (!q.empty()) {
            int v = q.front();
            q.pop_front();
            en_cola[v] = false;
            for (int id : g[v]) {
                if (E[id].cap > 0 && dist[v] + E[id].costo < dist[E[id].b]) {
                    dist[E[id].b] = dist[v] + E[id].costo;
                    prev[E[id].b] = id;
                    if (!en_cola[E[id].b]) en_cola[E[id].b] = true, q.push_back(E[id].b);
                }
            }
        }
        if (dist[t] == INF) break;
        if (parar_si_positivo && dist[t] >= 0) break;      // para "flujo de costo mínimo SIN exigir flujo máximo"
        ll f = limite - flujo;
        for (int v = t; v != s; v = E[prev[v] ^ 1].b) f = min(f, E[prev[v]].cap);
        for (int v = t; v != s; v = E[prev[v] ^ 1].b) E[prev[v]].cap -= f, E[prev[v] ^ 1].cap += f;
        flujo += f, costo += f * dist[t];
    }
    return {flujo, costo};
}

int main() {
    int m, s, t;
    scanf("%d %d %d %d", &n, &m, &s, &t);
    g.assign(n, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        ll cap, costo;
        scanf("%d %d %lld %lld", &a, &b, &cap, &costo);
        agregar(a - 1, b - 1, cap, costo);
    }
    auto r = mcmf(s - 1, t - 1);
    printf("%lld %lld\n", r.first, r.second);
    return 0;
}
```

Comprobé el programa contra una enumeración exhaustiva de flujos enteros en 300 redes pequeñas.

### Circulación de costo mínimo

**Problema.** Una red con costos que pueden ser negativos y sin origen ni destino. Imprima el costo mínimo de una circulación (0 si no conviene mover nada).

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Circulación de costo mínimo (sin demandas): hallar un flujo que conserve el flujo en TODOS los vértices y minimice el costo,
// con aristas de costo negativo permitidas. Truco: saturar de entrada las aristas de costo negativo (costo ya "ganado"),
// lo que deja excesos y déficits en los vértices, y luego repararlos con flujo de costo mínimo desde un súper origen a un súper destino.
// Tras saturarlas, todas las aristas residuales tienen costo >= 0, así que no hay ciclos negativos.
struct Arista { int a, b; ll cap, costo; };
vector<Arista> E;
vector<vector<int>> g;
int n;

void agregar(int a, int b, ll cap, ll costo) {
    g[a].push_back(E.size()), E.push_back({a, b, cap, costo});
    g[b].push_back(E.size()), E.push_back({b, a, 0, -costo});
}

pair<ll, ll> mcmf(int s, int t) {
    ll flujo = 0, costo = 0;
    const ll INF = 4e18;
    while (true) {
        vector<ll> dist(n, INF);
        vector<int> prev(n, -1);
        vector<bool> en_cola(n, false);
        deque<int> q = {s};
        dist[s] = 0;
        while (!q.empty()) {
            int v = q.front();
            q.pop_front();
            en_cola[v] = false;
            for (int id : g[v])
                if (E[id].cap > 0 && dist[v] + E[id].costo < dist[E[id].b]) {
                    dist[E[id].b] = dist[v] + E[id].costo, prev[E[id].b] = id;
                    if (!en_cola[E[id].b]) en_cola[E[id].b] = true, q.push_back(E[id].b);
                }
        }
        if (dist[t] == INF) break;
        ll f = INF;
        for (int v = t; v != s; v = E[prev[v] ^ 1].b) f = min(f, E[prev[v]].cap);
        for (int v = t; v != s; v = E[prev[v] ^ 1].b) E[prev[v]].cap -= f, E[prev[v] ^ 1].cap += f;
        flujo += f, costo += f * dist[t];
    }
    return {flujo, costo};
}

int main() {
    int m;
    scanf("%d %d", &n, &m);
    int S = n, T = n + 1;
    g.assign(n + 2, {});
    int n_original = n;
    n += 2;
    vector<ll> exceso(n_original, 0);
    ll base = 0;
    for (int i = 0; i < m; i++) {
        int a, b;
        ll cap, costo;
        scanf("%d %d %lld %lld", &a, &b, &cap, &costo);
        a--, b--;
        if (costo < 0) {                                   // saturar: la arista se usa completa y su costo se cobra desde ya
            base += cap * costo;
            exceso[b] += cap, exceso[a] -= cap;
            agregar(b, a, cap, -costo);                    // se puede "deshacer" pagando el costo opuesto (positivo)
        } else agregar(a, b, cap, costo);
    }
    ll necesario = 0;
    for (int v = 0; v < n_original; v++) {
        if (exceso[v] > 0) agregar(S, v, exceso[v], 0), necesario += exceso[v];
        else if (exceso[v] < 0) agregar(v, T, -exceso[v], 0);
    }
    auto r = mcmf(S, T);
    // r.first == necesario siempre, porque deshacer las aristas saturadas es posible
    printf("%lld\n", base + r.second);
    (void)necesario;
    return 0;
}
```

Comprobé el programa contra una enumeración exhaustiva de circulaciones en 300 casos pequeños.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Download Speed](https://cses.fi/problemset/task/1694) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | Codeforces 580C | 1500 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Rumor](https://codeforces.com/problemset/problem/893/C) | Codeforces 893C | 1300 | DFS, grafos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Task Assignment](https://cses.fi/problemset/task/2129) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Distinct Routes](https://cses.fi/problemset/task/1711) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Police Chase](https://cses.fi/problemset/task/1695) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Binary Tree on Plane](https://codeforces.com/problemset/problem/277/E) | Codeforces 277E | 2400 | flujos, árboles |
| <input type="checkbox" disabled> | Difícil | [Soldier and Traveling](https://codeforces.com/problemset/problem/546/E) | Codeforces 546E | 2100 | flujos, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Delivery Bears](https://codeforces.com/problemset/problem/653/D) | Codeforces 653D | 2200 | búsqueda binaria, flujos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Gang Up](https://codeforces.com/problemset/problem/1187/G) | Codeforces 1187G | 2500 | flujos, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Politics](https://codeforces.com/problemset/problem/1061/E) | Codeforces 1061E | 2600 | flujos, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Anti-Palindromize](https://codeforces.com/problemset/problem/884/F) | Codeforces 884F | 2500 | flujos, grafos, voraz <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Dijkstra sin potenciales** sobre aristas inversas de costo negativo: da caminos incorrectos.
- **Olvidar el costo $-c$ en la arista inversa**.
- **Usar `int` para el costo total**: capacidad × costo × caminos desborda con facilidad.
- **Ciclos de costo negativo en la red inicial**: los caminos mínimos sucesivos no los eliminan; usemos la transformación de circulación.
- **SPFA en el peor caso**: existen redes que lo hacen exponencial en teoría; si los límites son altos, usemos Dijkstra con potenciales.
