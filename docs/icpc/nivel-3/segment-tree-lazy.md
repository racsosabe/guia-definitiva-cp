---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# *Segment tree* con propagación perezosa

!!! abstract "En una frase"
    Para actualizar **rangos completos** (sumar a todos, asignar un valor) en $O(\log n)$, cada nodo guarda una **marca pendiente** que aplicamos a sus hijos solo cuando hace falta bajar.

## Qué cubre

- La idea de *lazy propagation* y su invariante.
- Actualización de rango y consultas de suma y mínimo a la vez.
- Cuándo la operación se puede propagar y cuándo no.

## Intuición

Un [*segment tree*](../nivel-2/segment-tree.md) normal actualiza **un** punto. Si nos piden "suma 5 a todos los elementos de $[l, r]$", actualizar uno por uno cuesta $O(n)$. Pero, ¿y si un nodo queda **completamente cubierto** por el rango? Entonces no hace falta visitar a sus hijos: nos basta anotar "a todo este nodo le deben sumar 5" y seguir.

## Concepto

Cada nodo guarda el **valor ya correcto** de su rango (suma, mínimo) y una marca `pendiente`: "esto aún no lo han recibido mis hijos". Reglas:

1. **Aplicar** una operación a un nodo: actualizamos su valor y acumulamos la marca. Para "sumar $x$": `suma += x * largo`, `minimo += x`, `pendiente += x`.
2. **Bajar** (`push`): antes de entrar a los hijos de un nodo, pasamos su marca a ambos y la limpiamos.
3. **Subir** (`pull`): después de actualizar los hijos, recalculamos el nodo.

Todas las operaciones siguen el recorrido habitual: $O(\log n)$.

**Cuándo se puede.** La operación sobre un nodo debe poderse aplicar **sin mirar los elementos**, y las marcas deben **componerse**:

| Operación sobre el rango | Marca | Composición |
|---|---|---|
| sumar $x$ | $x$ | suma de marcas |
| asignar $x$ | $x$ (o "ninguna") | la última gana |
| multiplicar y sumar ($a x + b$) | $(a, b)$ | composición de funciones afines |

Si la operación no se puede resumir (por ejemplo, "sumar al rango y consultar la **moda**"), la propagación perezosa no sirve.

## Ejemplo resuelto

**Problema.** Un arreglo con dos operaciones: sumar $x$ a un rango, o consultar a la vez la **suma** y el **mínimo** de un rango.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Segment tree con propagación perezosa: sumar v a un rango, y consultar suma y mínimo de un rango.
int n;
vector<ll> suma, minimo, pendiente;                        // pendiente[v]: suma que aún NO se ha pasado a los hijos

void aplicar(int v, int largo, ll x) {                     // aplicar "sumar x a todo el nodo" sin bajar
    suma[v] += x * largo;
    minimo[v] += x;
    pendiente[v] += x;
}

void bajar(int v, int l, int r) {                          // pasar lo pendiente a los hijos
    if (pendiente[v] == 0) return;
    int m = (l + r) / 2;
    aplicar(2 * v, m - l + 1, pendiente[v]);
    aplicar(2 * v + 1, r - m, pendiente[v]);
    pendiente[v] = 0;
}

void subir(int v) {
    suma[v] = suma[2 * v] + suma[2 * v + 1];
    minimo[v] = min(minimo[2 * v], minimo[2 * v + 1]);
}

void construir(int v, int l, int r, const vector<ll> &a) {
    if (l == r) { suma[v] = minimo[v] = a[l]; return; }
    int m = (l + r) / 2;
    construir(2 * v, l, m, a);
    construir(2 * v + 1, m + 1, r, a);
    subir(v);
}

void sumar(int v, int l, int r, int ql, int qr, ll x) {
    if (qr < l || r < ql) return;
    if (ql <= l && r <= qr) { aplicar(v, r - l + 1, x); return; }   // rango cubierto por completo: marcar y no bajar
    bajar(v, l, r);
    int m = (l + r) / 2;
    sumar(2 * v, l, m, ql, qr, x);
    sumar(2 * v + 1, m + 1, r, ql, qr, x);
    subir(v);
}

pair<ll, ll> consulta(int v, int l, int r, int ql, int qr) {        // (suma, mínimo)
    if (qr < l || r < ql) return {0, LLONG_MAX};
    if (ql <= l && r <= qr) return {suma[v], minimo[v]};
    bajar(v, l, r);
    int m = (l + r) / 2;
    auto a = consulta(2 * v, l, m, ql, qr), b = consulta(2 * v + 1, m + 1, r, ql, qr);
    return {a.first + b.first, min(a.second, b.second)};
}

int main() {
    int q;
    scanf("%d %d", &n, &q);
    vector<ll> a(n);
    for (auto &x : a) scanf("%lld", &x);
    suma.assign(4 * n, 0), minimo.assign(4 * n, 0), pendiente.assign(4 * n, 0);
    construir(1, 0, n - 1, a);
    while (q--) {
        int t, l, r;
        scanf("%d %d %d", &t, &l, &r);
        l--, r--;
        if (t == 1) {
            ll x;
            scanf("%lld", &x);
            sumar(1, 0, n - 1, l, r, x);
        } else {
            auto res = consulta(1, 0, n - 1, l, r);
            printf("%lld %lld\n", res.first, res.second);
        }
    }
    return 0;
}
```

Probé el programa contra una versión directa en 300 casos aleatorios con rangos solapados.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Range Update Queries](https://cses.fi/problemset/task/1651) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Hotel Queries](https://cses.fi/problemset/task/1143) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Range Updates and Sums](https://cses.fi/problemset/task/1735) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | Codeforces 1398C | 1600 | estructuras de datos, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Polynomial Queries](https://cses.fi/problemset/task/1736) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Circular RMQ](https://codeforces.com/problemset/problem/52/C) | Codeforces 52C | 2200 | estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [A Simple Task](https://codeforces.com/problemset/problem/558/E) | Codeforces 558E | 2300 | estructuras de datos, ordenamiento, strings |
| <input type="checkbox" disabled> | Muy difícil | [Visible Buildings Queries](https://cses.fi/problemset/task/3304) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Holes](https://codeforces.com/problemset/problem/13/E) | Codeforces 13E | 2700 | estructuras de datos, DSU <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E) | Codeforces 321E | 2600 | estructuras de datos, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No bajar la marca antes de entrar a los hijos**: los hijos ven valores obsoletos.
- **Olvidar multiplicar por el largo** al aplicar una suma al nodo.
- **Orden de composición en asignación + suma**: una asignación posterior borra una suma pendiente; una suma posterior se aplica sobre la asignación.
- **Marca "ninguna" mal representada**: con asignaciones, el 0 es un valor válido; mejor usemos un indicador aparte.
- **Memoria**: reservemos $4n$ nodos.
