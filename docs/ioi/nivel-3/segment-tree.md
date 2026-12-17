---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# *Segment tree*

!!! abstract "En una frase"
    Con esta estructura respondemos consultas sobre un rango (suma, mínimo, máximo…) y actualizamos valores, ambas en $O(\log n)$.

## Qué cubre

- Construcción y actualización de un punto.
- Consulta de rango.
- Qué operaciones soporta.
- Idea de la propagación perezosa (*lazy*).

## Intuición

Imaginemos un torneo en el que los participantes son los elementos y cada partido guarda al ganador (el mínimo). Cualquier rango se puede cubrir con pocos "partidos" ya calculados (como mucho 2 log n), y cambiar un participante solo obliga a repetir los partidos de su camino hasta la final.

## Concepto

Con una versión **iterativa** (de abajo hacia arriba) el código es corto: los elementos están en las posiciones `n .. 2n-1` de un arreglo $t$, y cada nodo $i$ combina a $2i$ y $2i + 1$.

```cpp
struct Seg {
    int n;
    vector<long long> t;
    Seg(int n) : n(n), t(2 * n, LLONG_MAX) {}
    void set(int i, long long v) {            // i desde 0
        i += n;
        t[i] = v;
        for (i >>= 1; i >= 1; i >>= 1) t[i] = min(t[2 * i], t[2 * i + 1]);
    }
    long long query(int l, int r) {           // mínimo en [l, r)
        long long res = LLONG_MAX;
        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) res = min(res, t[l++]);
            if (r & 1) res = min(res, t[--r]);
        }
        return res;
    }
};
```

**¿Qué operación combina?** Sirve cualquiera **asociativa** (suma, mínimo, máximo, MCD…). Para cambiar la operación, cambiamos `min` y el valor neutro (`LLONG_MAX` para el mínimo, `0` para la suma).

!!! note "Actualizar un rango entero"
    Si tenemos que sumar un valor a todo un rango (no a un solo punto), necesitamos **propagación perezosa** (*lazy propagation*): los nodos guardan una actualización pendiente que se aplica solo cuando hace falta. La veremos después de dominar la versión básica.

## Ejemplo resuelto

**Problema.** Dado un arreglo de $n$ números y $q$ operaciones: `1 k u` cambia `a[k]` a $u$; `2 l r` imprime el mínimo de `a[l..r]`.

```cpp
#include <bits/stdc++.h>
using namespace std;

struct Seg {
    int n;
    vector<long long> t;
    Seg(int n) : n(n), t(2 * n, LLONG_MAX) {}
    void set(int i, long long v) {
        i += n;
        t[i] = v;
        for (i >>= 1; i >= 1; i >>= 1) t[i] = min(t[2 * i], t[2 * i + 1]);
    }
    long long query(int l, int r) {
        long long res = LLONG_MAX;
        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) res = min(res, t[l++]);
            if (r & 1) res = min(res, t[--r]);
        }
        return res;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    Seg seg(n);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        seg.set(i, x);
    }
    while (q--) {
        int tipo;
        cin >> tipo;
        if (tipo == 1) {
            int k;
            long long u;
            cin >> k >> u;
            seg.set(k - 1, u);
        } else {
            int l, r;
            cin >> l >> r;
            cout << seg.query(l - 1, r) << "\n";   // [l-1, r) equivale a l..r en base 1
        }
    }
    return 0;
}
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | Codeforces 276C | 1500 | estructuras de datos, voraz, implementación, ordenamiento |
| <input type="checkbox" disabled> | Fácil | [Final Boss](https://codeforces.com/problemset/problem/1985/F) | Codeforces 1985F | 1500 | búsqueda binaria, estructuras de datos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [3SUM Closure](https://codeforces.com/problemset/problem/1698/C) | Codeforces 1698C | 1300 | fuerza bruta, estructuras de datos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Dynamic Range Minimum Queries](https://cses.fi/problemset/task/1649) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Subarray Sum Queries](https://cses.fi/problemset/task/1190) | CSES | n/d | cada nodo guarda varios valores (suma, mejor prefijo, mejor sufijo, mejor tramo). |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles |
| <input type="checkbox" disabled> | Difícil | [Hotel Queries](https://cses.fi/problemset/task/1143) | CSES | n/d | descender por el árbol buscando el primer nodo que cumple. |
| <input type="checkbox" disabled> | Difícil | [Pizzeria Queries](https://cses.fi/problemset/task/2206) | CSES | n/d | dos árboles, uno por cada dirección. |
| <input type="checkbox" disabled> | Difícil | [Circular RMQ](https://codeforces.com/problemset/problem/52/C) | Codeforces 52C | 2200 | estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [Visible Buildings Queries](https://cses.fi/problemset/task/3304) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Good Subsegments](https://codeforces.com/problemset/problem/997/E) | Codeforces 997E | 3000 | estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [Sum](https://codeforces.com/problemset/problem/1442/D) | Codeforces 1442D | 2800 | estructuras de datos, divide y vencerás, DP, voraz |

## Errores comunes

- Mezclar rangos cerrados `[l, r]` con semiabiertos `[l, r)`.
- Valor neutro incorrecto (por ejemplo, `0` para el mínimo).
- Con operaciones **no conmutativas** (como unir tramos), la versión iterativa necesita cuidado con el orden de los lados izquierdo y derecho.
- Usar `int` con valores grandes: ten cuidado con el overflow.
