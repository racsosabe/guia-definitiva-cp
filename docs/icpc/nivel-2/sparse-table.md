---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# *Sparse table*

!!! abstract "En una frase"
    Respondemos el mínimo (o máximo) de cualquier rango en $O(1)$, cuando el arreglo **no cambia**.

!!! note "Fuera del sílabo de la IOI"
    El sílabo de la IOI no menciona esta estructura (queda "fuera de foco"): no se espera que la conozcas. Para consultas de rango con actualizaciones, el sílabo sí incluye el [Fenwick](fenwick.md) y el [*segment tree*](segment-tree.md). La *sparse table* es un buen complemento cuando el arreglo no cambia.

## Qué cubre

- Construcción en $O(n \log n)$.
- Consultas de mínimo o máximo de un rango en $O(1)$.
- Cuándo preferirla sobre un *segment tree*.

## Intuición

Guardamos el mínimo de **todos los bloques de longitud potencia de dos**. Entonces, cualquier rango se cubre con dos bloques que pueden **solaparse**, y para el mínimo no importa contar un elemento dos veces.

## Concepto

`st[k][i]` = mínimo del bloque que empieza en $i$ y tiene longitud $2^k$.

- `st[0][i] = a[i]`.
- `st[k][i] = min(st[k-1][i], st[k-1][i + 2^(k-1)])`.
- Consulta `[l, r]`: `k = floor(log2(r - l + 1))` y resultado `min(st[k][l], st[k][r - 2^k + 1])`.

!!! tip "Cuándo usarla"
    Solo si **no hay actualizaciones**. Con cambios, usemos un [segment tree](segment-tree.md). Con consultas muy numerosas y datos fijos, la sparse table es más rápida.

## Ejemplo resuelto

**Problema.** Dado un arreglo de $n$ números y $q$ consultas `l r`, imprima el mínimo de `a[l..r]`.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (auto &x : a) cin >> x;

    int LOG = 1;
    while ((1 << LOG) <= n) LOG++;
    vector<vector<int>> st(LOG, vector<int>(n));
    st[0] = a;
    for (int k = 1; k < LOG; k++)
        for (int i = 0; i + (1 << k) <= n; i++)
            st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);

    while (q--) {
        int l, r;
        cin >> l >> r;
        l--; r--;                                   // a base 0
        int k = 31 - __builtin_clz(r - l + 1);      // floor(log2(longitud))
        cout << min(st[k][l], st[k][r - (1 << k) + 1]) << "\n";
    }
    return 0;
}
```

Memoria: $O(n \log n)$. Para $n = 2 \times 10^5$ son unos 3.6 millones de enteros.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Numeric String Template](https://codeforces.com/problemset/problem/2000/C) | Codeforces 2000C | 1000 | estructuras de datos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Prefix Min and Suffix Max](https://codeforces.com/problemset/problem/2123/C) | Codeforces 2123C | 1000 | fuerza bruta, estructuras de datos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Replace and Sum](https://codeforces.com/problemset/problem/2193/C) | Codeforces 2193C | 1000 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Static Range Minimum Queries](https://cses.fi/problemset/task/1647) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Dynamic Range Minimum Queries](https://cses.fi/problemset/task/1649) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | Codeforces 1526C2 | 1600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Circular RMQ](https://codeforces.com/problemset/problem/52/C) | Codeforces 52C | 2200 | estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [CGCDSSQ](https://codeforces.com/problemset/problem/475/D) | Codeforces 475D | 2000 | fuerza bruta, estructuras de datos, matemática |
| <input type="checkbox" disabled> | Difícil | [Maximum Xor Secondary](https://codeforces.com/problemset/problem/280/B) | Codeforces 280B | 1800 | estructuras de datos, implementación, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Sliding Window Minimum](https://cses.fi/problemset/task/3221) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Range Interval Queries](https://cses.fi/problemset/task/3163) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Subtree Minimum Query](https://codeforces.com/problemset/problem/893/F) | Codeforces 893F | 2300 | estructuras de datos, árboles |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

**Para pensar**

- [ ] calcular el LCA de un árbol con un recorrido de Euler y una sparse table (ver [árboles y LCA](arboles-lca.md)).

## Errores comunes

- Usarla con operaciones donde el solapamiento sí importa (como la **suma**): contaríamos dos veces una parte.
- Calcular el logaritmo con `log2` de decimales: puede fallar por redondeo. Mejor usemos `__builtin_clz` o una tabla.
- Olvidar que ocupa memoria $O(n \log n)$.
