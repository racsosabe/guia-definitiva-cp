---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# Árbol de Fenwick (BIT)

!!! abstract "En una frase"
    Respondemos sumas de rangos **con actualizaciones** entre consultas, en $O(\log n)$ cada una y con muy poco código.

## Qué cubre

- Actualización de un punto y suma de prefijo.
- Suma de un rango.
- Cuándo elegirlo en lugar del *segment tree*.

## Intuición

Las [sumas de prefijos](../nivel-1/prefijos.md) responden en $O(1)$, pero si cambia un valor tenemos que rehacer todo. El árbol de Fenwick (o *Binary Indexed Tree*) guarda sumas parciales de **bloques de tamaño potencia de dos**, de modo que tanto actualizar como consultar tocan solo $O(\log n)$ bloques.

## Concepto

El bloque que termina en $i$ tiene tamaño `i & -i` (el bit encendido más bajo de $i$).

- `add(i, v)`: suma $v$ en la posición $i$; subimos con `i += i & -i`.
- `sum(i)`: suma de `1..i`; bajamos con `i -= i & -i`.
- Suma del rango `[l, r]` = `sum(r) - sum(l - 1)`.

```cpp
struct BIT {
    int n;
    vector<long long> t;
    BIT(int n) : n(n), t(n + 1, 0) {}
    void add(int i, long long v) { for (; i <= n; i += i & -i) t[i] += v; }
    long long sum(int i) { long long s = 0; for (; i > 0; i -= i & -i) s += t[i]; return s; }
};
```

## Ejemplo resuelto

**Problema.** Dado un arreglo de $n$ números, procese $q$ operaciones: `1 k u` cambia `a[k]` a $u$; `2 l r` imprime la suma de `a[l..r]`.

```cpp
#include <bits/stdc++.h>
using namespace std;

struct BIT {
    int n;
    vector<long long> t;
    BIT(int n) : n(n), t(n + 1, 0) {}
    void add(int i, long long v) { for (; i <= n; i += i & -i) t[i] += v; }
    long long sum(int i) { long long s = 0; for (; i > 0; i -= i & -i) s += t[i]; return s; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    BIT bit(n);
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        bit.add(i, a[i]);
    }
    while (q--) {
        int tipo;
        cin >> tipo;
        if (tipo == 1) {
            int k;
            long long u;
            cin >> k >> u;
            bit.add(k, u - a[k]);   // se suma la diferencia
            a[k] = u;
        } else {
            int l, r;
            cin >> l >> r;
            cout << bit.sum(r) - bit.sum(l - 1) << "\n";
        }
    }
    return 0;
}
```

Complejidad: $O((n + q) \log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Maximum Crossings (Hard Version)](https://codeforces.com/problemset/problem/1676/H2) | Codeforces 1676H2 | 1500 | estructuras de datos, divide y vencerás, ordenamiento |
| <input type="checkbox" disabled> | Fácil | [Greg and Array](https://codeforces.com/problemset/problem/295/A) | Codeforces 295A | 1400 | estructuras de datos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Against the Difference](https://codeforces.com/problemset/problem/2135/A) | Codeforces 2135A | 1200 | estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Dynamic Range Sum Queries](https://cses.fi/problemset/task/1648) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Range Update Queries](https://cses.fi/problemset/task/1651) | CSES | n/d | sumar en un rango y consultar un punto (BIT sobre el arreglo de diferencias). |
| <input type="checkbox" disabled> | Medio | [Pashmak and Parmida's problem](https://codeforces.com/problemset/problem/459/D) | Codeforces 459D | 1800 | estructuras de datos, divide y vencerás, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Salary Queries](https://cses.fi/problemset/task/1144) | CSES | n/d | trabaja fuera de línea comprimiendo los valores. |
| <input type="checkbox" disabled> | Difícil | [Distinct Values Queries](https://cses.fi/problemset/task/1734) | CSES | n/d | ordena las consultas por su extremo derecho. |
| <input type="checkbox" disabled> | Difícil | [Little Elephant and Inversions](https://codeforces.com/problemset/problem/220/E) | Codeforces 220E | 2400 | estructuras de datos, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Increasing Array Queries](https://cses.fi/problemset/task/2416) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Mass Change Queries](https://codeforces.com/problemset/problem/911/G) | Codeforces 911G | 2500 | estructuras de datos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Serega and Fun](https://codeforces.com/problemset/problem/455/D) | Codeforces 455D | 2700 | estructuras de datos <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Indexar desde 0: el BIT necesita posiciones desde 1 (con 0, `i & -i` es 0 y el bucle no avanza).
- Actualizar poniendo el valor nuevo en lugar de **la diferencia**.
- Olvidar usar `long long` en las sumas: ten cuidado con el overflow.
- Intentar con él operaciones que no se pueden "deshacer" (como el mínimo): ahí necesitamos un [segment tree](segment-tree.md).
