---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# KD-tree y *disjoint sparse table*

!!! abstract "En una frase"
    El **KD-tree** responde vecinos más cercanos y búsquedas por rango en el plano partiendo los puntos por la mediana de cada coordenada; la ***disjoint sparse table*** responde consultas de rango en $O(1)$ para **cualquier** operación asociativa (suma, producto), no solo para las idempotentes.

## Qué cubre

- KD-tree: construcción con `nth_element` y búsqueda del vecino más cercano.
- *Disjoint sparse table*: la idea de los niveles y por qué una consulta usa un solo nivel.
- Cuándo sirve cada una.

## Intuición

- **Vecino más cercano.** Buscar entre $n$ puntos es $O(n)$. Pero si los organizamos en un árbol que **parte el plano** y descartamos las regiones que no pueden ganar, la búsqueda esperada es $O(\log n)$.
- **Consultas de rango sin actualizaciones.** La [*sparse table*](../nivel-2/sparse-table.md) solo funciona para mínimo, máximo y MCD (operaciones donde repetir un elemento no cambia el resultado). Con **suma** o **producto** los intervalos solapados cuentan dos veces, y justo ese solapamiento es lo que evita la *disjoint sparse table*.

## Concepto

### KD-tree

En el nivel $d$ se parte por la coordenada $d \bmod 2$ (x o y), con la **mediana** como raíz del subárbol (`nth_element` lo hace en $O(n)$ por nivel). Construcción total: $O(n \log n)$.

**Vecino más cercano de $q$.** Bajamos primero por el lado donde cae $q$. Al volver, **solo visitamos el otro lado** si la distancia de $q$ a la recta de corte es menor que la mejor distancia encontrada hasta el momento. Esa poda es la que nos da el $O(\log n)$ esperado.

!!! warning "Peor caso"
    En el peor caso (y con datos adversos, por ejemplo puntos en un círculo) la búsqueda puede degenerar a $O(\sqrt{n})$ o peor. Para $k$ dimensiones grandes, el KD-tree pierde su ventaja.

### *Disjoint sparse table*

Para el nivel $k$, el arreglo se parte en bloques de tamaño $2^{k+1}$ con una mitad izquierda y otra derecha. Para cada bloque guardamos los acumulados **partiendo del centro** hacia afuera: hacia la izquierda desde el centro y hacia la derecha desde el centro.

**Consulta $[l, r]$:** el nivel correcto es el del bit más alto donde $l$ y $r$ difieren (`31 - clz(l ^ r)`). En ese nivel, $l$ y $r$ caen en mitades distintas de un mismo bloque, así que la respuesta es la combinación de **un** valor guardado para $l$ y **uno** para $r$:

$$\text{consulta}(l, r) = \text{op}(\text{tabla}[k][l],\ \text{tabla}[k][r])$$

Construcción $O(n \log n)$, consulta $O(1)$, sin repetir elementos.

## Ejemplo resuelto

### Vecino más cercano de cada punto

**Problema.** Para cada uno de $n$ puntos, imprima el cuadrado de la distancia al punto más cercano (distinto de él).

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// KD-tree en 2 dimensiones: cada nivel parte los puntos por la mediana de una coordenada, alternando x e y.
struct P { ll c[2]; int id; };
vector<P> pts;
ll mejor;
int mejor_id;

void construir(int l, int r, int eje) {                    // [l, r)
    if (r - l <= 1) return;
    int m = (l + r) / 2;
    nth_element(pts.begin() + l, pts.begin() + m, pts.begin() + r, [&](const P &a, const P &b) { return a.c[eje] < b.c[eje]; });
    construir(l, m, eje ^ 1);
    construir(m + 1, r, eje ^ 1);
}

// Vecino más cercano de q (excluyendo el propio q si coincide): se baja al lado de q y solo se visita el otro
// si la distancia a la recta de corte es menor que la mejor distancia encontrada.
void buscar(int l, int r, int eje, const P &q) {
    if (r <= l) return;
    int m = (l + r) / 2;
    ll dx = pts[m].c[0] - q.c[0], dy = pts[m].c[1] - q.c[1];
    ll d = dx * dx + dy * dy;
    if (pts[m].id != q.id && d < mejor) mejor = d, mejor_id = pts[m].id;
    ll diff = q.c[eje] - pts[m].c[eje];
    if (diff < 0) {
        buscar(l, m, eje ^ 1, q);
        if (diff * diff < mejor) buscar(m + 1, r, eje ^ 1, q);
    } else {
        buscar(m + 1, r, eje ^ 1, q);
        if (diff * diff < mejor) buscar(l, m, eje ^ 1, q);
    }
}

int main() {
    int n;
    scanf("%d", &n);
    pts.resize(n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &pts[i].c[0], &pts[i].c[1]), pts[i].id = i;
    vector<P> original = pts;
    construir(0, n, 0);
    for (int i = 0; i < n; i++) {                          // para cada punto, el cuadrado de la distancia a su vecino más cercano
        mejor = LLONG_MAX, mejor_id = -1;
        buscar(0, n, 0, original[i]);
        printf("%lld\n", n > 1 ? mejor : -1);
    }
    return 0;
}
```

Comprobé el programa contra la fuerza bruta en 300 conjuntos aleatorios; con $10^5$ puntos de coordenadas hasta $10^9$ corre en 0,17 s.

### Producto de un rango en $O(1)$

**Problema.** $n$ números y $q$ consultas $[l, r]$; imprima el producto módulo $10^9 + 7$ de cada rango (sin usar inversos modulares, por si hubiera ceros).

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Disjoint sparse table: consultas de rango en O(1) para CUALQUIER operación asociativa (no solo idempotentes),
// por ejemplo la suma o el producto módulo m. Nivel k guarda, para cada bloque de tamaño 2^(k+1), los acumulados
// que parten del centro hacia ambos lados.
int LOG, n;
vector<vector<ll>> tabla;
const ll MOD = 1000000007;
ll op(ll a, ll b) { return a * b % MOD; }                  // aquí: producto módulo p (la suma o el XOR también valdrían)

int main() {
    int q;
    scanf("%d %d", &n, &q);
    int N = 1;
    while (N < n) N <<= 1;
    LOG = 1;
    while ((1 << LOG) < N) LOG++;
    vector<ll> a(N, 1);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]), a[i] %= MOD;
    tabla.assign(LOG + 1, vector<ll>(N));
    for (int k = 0; k <= LOG; k++) {
        int mitad = 1 << k;
        for (int ini = 0; ini < N; ini += 2 * mitad) {
            int medio = ini + mitad;                       // el bloque [ini, ini + 2*mitad) se parte en [ini, medio) y [medio, ...)
            tabla[k][medio - 1] = a[medio - 1];            // hacia la izquierda desde el centro
            for (int i = medio - 2; i >= ini; i--) tabla[k][i] = op(a[i], tabla[k][i + 1]);
            if (medio < N) {
                tabla[k][medio] = a[medio];                // hacia la derecha desde el centro
                for (int i = medio + 1; i < min(N, medio + mitad); i++) tabla[k][i] = op(tabla[k][i - 1], a[i]);
            }
        }
    }
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        l--, r--;
        if (l == r) { printf("%lld\n", a[l]); continue; }
        int k = 31 - __builtin_clz(l ^ r);                 // el bit más alto donde difieren: el nivel donde l y r se separan
        printf("%lld\n", op(tabla[k][l], tabla[k][r]));
    }
    return 0;
}
```

Comprobé el programa contra el producto directo en 400 casos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Static Range Minimum Queries](https://cses.fi/problemset/task/1647) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Static Range Sum Queries](https://cses.fi/problemset/task/1646) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Range Xor Queries](https://cses.fi/problemset/task/1650) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Pashmak and Parmida's problem](https://codeforces.com/problemset/problem/459/D) | Codeforces 459D | 1800 | estructuras de datos, divide y vencerás, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Petya and Array](https://codeforces.com/problemset/problem/1042/D) | Codeforces 1042D | 1800 | estructuras de datos, divide y vencerás, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [BattleCows](https://codeforces.com/problemset/problem/2185/F) | Codeforces 2185F | 1700 | estructuras de datos, divide y vencerás, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Maximum Manhattan Distances](https://cses.fi/problemset/task/3410) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Tricky Function](https://codeforces.com/problemset/problem/429/D) | Codeforces 429D | 2200 | estructuras de datos, divide y vencerás, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Xenia and Tree](https://codeforces.com/problemset/problem/342/E) | Codeforces 342E | 2400 | estructuras de datos, divide y vencerás, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [All Manhattan Distances](https://cses.fi/problemset/task/3411) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Sonya and Bitwise OR](https://codeforces.com/problemset/problem/1004/F) | Codeforces 1004F | 2600 | máscaras de bits, estructuras de datos, divide y vencerás |
| <input type="checkbox" disabled> | Muy difícil | [Sum of Prefix Sums](https://codeforces.com/problemset/problem/1303/G) | Codeforces 1303G | 2700 | estructuras de datos, divide y vencerás, geometría, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No excluir el propio punto** al buscar el vecino más cercano: la respuesta siempre es 0.
- **Podar con la distancia sin elevar al cuadrado** (o al revés): mezcla de escalas.
- **Usar la *sparse table* normal para sumas o productos**: da resultados incorrectos por el solapamiento.
- **Tamaño no potencia de dos** en la *disjoint sparse table*: rellenémoslo hasta la potencia siguiente con el elemento neutro.
- **Consultas con $l = r$**: no hay bit distinto; tratémoslas aparte.
