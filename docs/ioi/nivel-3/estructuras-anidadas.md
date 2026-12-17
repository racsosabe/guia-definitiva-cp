---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# Estructuras anidadas

!!! abstract "En una frase"
    A veces una estructura de datos guarda **otras estructuras** dentro de sus nodos (un conjunto por cada valor, un vector ordenado por cada nodo del *segment tree*), y eso nos permite responder preguntas que ninguna sola puede.

## Qué cubre

- Una secuencia de conjuntos: `map<int, set<int>>`.
- Un *segment tree* cuyos nodos guardan vectores ordenados (*merge sort tree*).
- Cómo calcular el costo de una estructura anidada.
- Qué no entra: las estructuras bidimensionales.

## Intuición

Los [*segment trees*](segment-tree.md) y los [Fenwick](fenwick.md) responden preguntas como "la suma del rango". Pero preguntas como **"¿cuántos elementos del rango $[l, r]$ son menores o iguales que $x$?"** no se resumen con un número por nodo. Necesitamos saber **cuáles** valores hay en cada nodo.

La solución es que cada nodo guarde dentro **su propia estructura** (un vector ordenado, un `set`...). Así, el costo de una operación es el de recorrer la estructura externa y, en cada nodo visitado, pagar el costo de la estructura interna.

!!! info "Qué pide el sílabo de la IOI"
    El sílabo incluye anidar estructuras de datos, como "una secuencia de conjuntos". **Excluye** las estructuras **bidimensionales** tipo árbol (por ejemplo, un *treap* de *treaps* para consultas 2D). La frontera exacta entre las dos cosas no está bien definida: el *merge sort tree* de más abajo anida solo un vector simple dentro de un árbol de una dimensión, pero ya está cerca de ese límite, así que no esperemos problemas que exijan estructuras anidadas más elaboradas.

## Concepto

### Una secuencia de conjuntos

La estructura exterior es un `map` (o un arreglo) y cada entrada guarda un `set`. Es la forma más simple de anidar:

- `map<int, set<int>> posiciones`: para cada valor, el conjunto ordenado de posiciones donde aparece.
- Cada operación cuesta $O(\log n)$: una búsqueda en el `map` más otra en el `set`.

### Un *segment tree* de vectores ordenados

Cada nodo del *segment tree* guarda **ordenados** todos los valores de su rango, obtenidos mezclando los de sus dos hijos (como en *merge sort*). Para contar los menores o iguales que $x$ en un rango $[l, r]$:

1. Descomponemos $[l, r]$ en $O(\log n)$ nodos completos, como en una consulta normal.
2. En cada uno de esos nodos hacemos una **búsqueda binaria** ($O(\log n)$) del primer valor mayor que $x$.

Una consulta cuesta $O(\log^2 n)$, y la memoria es $O(n \log n)$: cada elemento aparece en un nodo de cada nivel.

## Ejemplo resuelto 1: la siguiente aparición de un valor

**Problema.** Un arreglo de $n$ enteros y $q$ operaciones: `1 i x` cambia $a_i$ por $x$; `2 i x` pide imprimir la **primera posición $\ge i$** donde hay un $x$ (o `-1`).

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<int> a(n + 1);
    map<int, set<int>> posiciones;         // valor -> conjunto de posiciones donde aparece
    for (int i = 1; i <= n; i++) {
        scanf("%d", &a[i]);
        posiciones[a[i]].insert(i);
    }
    while (q--) {
        int t;
        scanf("%d", &t);
        if (t == 1) {                      // 1 i x: a[i] = x
            int i, x;
            scanf("%d %d", &i, &x);
            posiciones[a[i]].erase(i);
            a[i] = x;
            posiciones[x].insert(i);
        } else {                           // 2 i x: primera posición >= i donde hay un x (o -1)
            int i, x;
            scanf("%d %d", &i, &x);
            auto it = posiciones.find(x);
            if (it == posiciones.end()) { puts("-1"); continue; }
            auto jt = it->second.lower_bound(i);
            printf("%d\n", jt == it->second.end() ? -1 : *jt);
        }
    }
    return 0;
}
```

Cada operación cuesta $O(\log n)$. El `set` mantiene las posiciones **ordenadas**, y `lower_bound(i)` nos da la primera que es $\ge i$.

## Ejemplo resuelto 2: contar menores o iguales en un rango

**Problema.** Un arreglo **fijo** de $n$ enteros y $q$ consultas `l r x`: para cada una, imprima cuántos elementos de $a_l \dots a_r$ son menores o iguales que $x$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int n, a[MAXN];
vector<int> nodo[4 * MAXN];            // cada nodo del segment tree guarda un vector ORDENADO

void construir(int u, int l, int r) {
    if (l == r) { nodo[u] = {a[l]}; return; }
    int m = (l + r) / 2;
    construir(2 * u, l, m);
    construir(2 * u + 1, m + 1, r);
    nodo[u].resize(r - l + 1);         // se mezclan los dos hijos ya ordenados (como en merge sort)
    merge(nodo[2 * u].begin(), nodo[2 * u].end(),
          nodo[2 * u + 1].begin(), nodo[2 * u + 1].end(), nodo[u].begin());
}

// Cuántos elementos de a[ql..qr] son <= x
int contar(int u, int l, int r, int ql, int qr, int x) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr)            // el nodo cubre todo el rango: búsqueda binaria en su vector
        return upper_bound(nodo[u].begin(), nodo[u].end(), x) - nodo[u].begin();
    int m = (l + r) / 2;
    return contar(2 * u, l, m, ql, qr, x) + contar(2 * u + 1, m + 1, r, ql, qr, x);
}

int main() {
    int q;
    scanf("%d %d", &n, &q);
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    construir(1, 1, n);
    while (q--) {
        int l, r, x;
        scanf("%d %d %d", &l, &r, &x);
        printf("%d\n", contar(1, 1, n, l, r, x));
    }
    return 0;
}
```

El código usa `merge` de la STL para mezclar los vectores de los hijos y `upper_bound` para la búsqueda binaria. La construcción cuesta $O(n \log n)$ y cada consulta, $O(\log^2 n)$. Este mismo problema también lo podemos resolver con un [árbol persistente](persistentes.md) en $O(\log n)$ por consulta, pero la versión anidada es más corta de escribir.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Same Differences](https://codeforces.com/problemset/problem/1520/D) | Codeforces 1520D | 1200 | estructuras de datos, hashing, matemática |
| <input type="checkbox" disabled> | Fácil | [Number of Pairs](https://codeforces.com/problemset/problem/1538/C) | Codeforces 1538C | 1300 | búsqueda binaria, estructuras de datos, matemática, dos punteros |
| <input type="checkbox" disabled> | Fácil | [Pair of Topics](https://codeforces.com/problemset/problem/1324/D) | Codeforces 1324D | 1400 | búsqueda binaria, estructuras de datos, ordenamiento, dos punteros |
| <input type="checkbox" disabled> | Medio | [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | Codeforces 1398C | 1600 | estructuras de datos, DP, matemática |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | Codeforces 1526C2 | 1600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Valera and Queries](https://codeforces.com/problemset/problem/369/E) | Codeforces 369E | 2200 | búsqueda binaria, estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [Boring Segments](https://codeforces.com/problemset/problem/1555/E) | Codeforces 1555E | 2100 | estructuras de datos, ordenamiento, árboles, dos punteros |
| <input type="checkbox" disabled> | Difícil | [Distinct Values Queries](https://cses.fi/problemset/task/1734) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Holes](https://codeforces.com/problemset/problem/13/E) | Codeforces 13E | 2700 | estructuras de datos, DSU <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Willem, Chtholly and Seniorious](https://codeforces.com/problemset/problem/896/C) | Codeforces 896C | 2600 | estructuras de datos, probabilidades <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Destiny](https://codeforces.com/problemset/problem/840/D) | Codeforces 840D | 2500 | estructuras de datos, probabilidades <!-- sugerido por etiquetas: revisar --> |


## Errores comunes

- Usar `vector` ordenado en un nodo cuando hay **actualizaciones**: insertar en el medio cuesta $O(n)$. Con cambios, usamos `set` o un árbol más avanzado.
- Olvidar que la memoria es $O(n \log n)$: con $n = 2 \times 10^5$ son unos $3.6 \times 10^6$ enteros, y está bien, pero con $n = 10^6$ y muchos niveles tenemos que contarlos.
- Confundir la complejidad: $O(\log^2 n)$ por consulta significa $\log n$ nodos por $\log n$ cada uno.
- Dejar un `set` vacío dentro del `map` y olvidar que `map::operator[]` crea la entrada. Para solo consultar, usemos `find`.
