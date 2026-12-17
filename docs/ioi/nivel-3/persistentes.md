---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# Estructuras persistentes

!!! abstract "En una frase"
    Una estructura persistente conserva **todas sus versiones anteriores**: cada modificación crea una versión nueva copiando solo lo que cambió, y cualquier versión la podemos consultar después.

## Qué cubre

- Qué significa que una estructura sea persistente.
- Copiar el camino (*path copying*) en un *segment tree*.
- Responder consultas sobre una versión cualquiera.
- El $k$-ésimo menor de un rango, usando una versión por cada prefijo.

## Intuición

Imaginemos un documento con "historial de versiones": podemos abrir cómo era hace cinco cambios sin haber guardado cinco copias completas. Guardar todo cada vez costaría $O(n)$ por cambio, y la persistencia consigue guardar solo la **diferencia**.

En un *segment tree*, cambiar una posición modifica únicamente los nodos del camino de la hoja a la raíz, que son $O(\log n)$. Todo lo demás queda igual. Entonces la versión nueva **comparte** con la anterior todos los nodos que no cambiaron, y solo crea los $O(\log n)$ del camino.

!!! info "Qué pide el sílabo de la IOI"
    El sílabo incluye las estructuras persistentes y aclara que los problemas no distinguen técnicas de implementación: **copiar el camino es suficiente**. Las técnicas más complejas (nodos "gordos", etc.) están excluidas.

## Concepto

Cada nodo guarda sus dos hijos por **índice** (no por posición fija). Una modificación:

1. Creamos un nodo **nuevo** para la raíz, copiando los índices de los hijos del nodo antiguo.
2. Bajamos por el hijo que contiene la posición, y ahí repetimos el proceso, en vez de modificar el nodo antiguo.
3. En la hoja, creamos el valor nuevo.

Cada versión tiene su propia raíz (`raiz[v]`), y las consultas parten de la raíz de la versión pedida, con el mismo código de siempre. Una modificación cuesta $O(\log n)$ tiempo y $O(\log n)$ nodos nuevos, de modo que $q$ modificaciones ocupan $O((n + q) \log n)$ en total.

## Ejemplo resuelto

**Problema.** Un arreglo de $n$ enteros es la **versión 1**. Hay $q$ operaciones: `1 v i x` crea una versión nueva copiando la versión $v$ con $a_i = x$; `2 v l r` pide imprimir la suma de $a_l \dots a_r$ **en la versión $v$**.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005, MAXNODOS = 200005 * 2 + 200005 * 20;
int izq[MAXNODOS], der[MAXNODOS], cnt = 0;
long long suma[MAXNODOS];
int raiz[MAXN];                        // raiz[v] = raíz de la versión v
int a[MAXN], n;

int construir(int l, int r) {
    int u = ++cnt;
    if (l == r) { suma[u] = a[l]; return u; }
    int m = (l + r) / 2;
    izq[u] = construir(l, m);
    der[u] = construir(m + 1, r);
    suma[u] = suma[izq[u]] + suma[der[u]];
    return u;
}

// Crea una versión nueva copiando SOLO el camino hasta la posición i (O(log n) nodos nuevos)
int cambiar(int u, int l, int r, int i, int x) {
    int nuevo = ++cnt;
    izq[nuevo] = izq[u];               // se comparte todo lo que no cambia
    der[nuevo] = der[u];
    suma[nuevo] = suma[u];
    if (l == r) { suma[nuevo] = x; return nuevo; }
    int m = (l + r) / 2;
    if (i <= m) izq[nuevo] = cambiar(izq[u], l, m, i, x);
    else der[nuevo] = cambiar(der[u], m + 1, r, i, x);
    suma[nuevo] = suma[izq[nuevo]] + suma[der[nuevo]];
    return nuevo;
}

long long consultar(int u, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return suma[u];
    int m = (l + r) / 2;
    return consultar(izq[u], l, m, ql, qr) + consultar(der[u], m + 1, r, ql, qr);
}

int main() {
    int q;
    scanf("%d %d", &n, &q);
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    int versiones = 1;
    raiz[1] = construir(1, n);         // la versión 1 es el arreglo original
    while (q--) {
        int t;
        scanf("%d", &t);
        if (t == 1) {                  // 1 v i x: nueva versión = la v con a[i] = x
            int v, i, x;
            scanf("%d %d %d", &v, &i, &x);
            raiz[++versiones] = cambiar(raiz[v], 1, n, i, x);
        } else {                       // 2 v l r: suma de a[l..r] en la versión v
            int v, l, r;
            scanf("%d %d %d", &v, &l, &r);
            printf("%lld\n", consultar(raiz[v], 1, n, l, r));
        }
    }
    return 0;
}
```

Cada actualización crea solo unos 20 nodos, mientras que copiar el arreglo entero costaría $n$. El arreglo de nodos se dimensiona con $2n + 20q$ lugares, que cubre la construcción inicial y las $q$ actualizaciones.

## Ejemplo resuelto 2: el $k$-ésimo menor de un rango

**Problema.** Dado un arreglo de $n$ enteros, responda $q$ consultas `l r k`: el $k$-ésimo menor valor entre $a_l \dots a_r$.

La idea es usar una versión **por cada prefijo**: la versión $i$ es un *segment tree* sobre los valores (comprimidos) que cuenta cuántas veces aparece cada valor en $a_1 \dots a_i$. La resta de las versiones $r$ y $l - 1$ cuenta los valores que aparecen en $a_l \dots a_r$, **sin construir ese árbol**. Para hallar el $k$-ésimo bajamos por el árbol: si el hijo izquierdo (en la resta) tiene al menos $k$ elementos, vamos a la izquierda; si no, restamos esa cantidad de $k$ y vamos a la derecha.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
int izq[MAXN * 20], der[MAXN * 20], cuenta[MAXN * 20], cnt = 0;
int raiz[MAXN];                        // raiz[i] = árbol con los valores de a[1..i]

// Agrega una aparición del rango comprimido x, creando una versión nueva
int agregar(int u, int l, int r, int x) {
    int nuevo = ++cnt;
    izq[nuevo] = izq[u];
    der[nuevo] = der[u];
    cuenta[nuevo] = cuenta[u] + 1;
    if (l == r) return nuevo;
    int m = (l + r) / 2;
    if (x <= m) izq[nuevo] = agregar(izq[u], l, m, x);
    else der[nuevo] = agregar(der[u], m + 1, r, x);
    return nuevo;
}

// k-ésimo menor entre los valores que están en la versión `hasta` y no en la versión `desde`
int kesimo(int desde, int hasta, int l, int r, int k) {
    if (l == r) return l;
    int m = (l + r) / 2;
    int enIzq = cuenta[izq[hasta]] - cuenta[izq[desde]];   // restar versiones = valores de a[i..j]
    if (k <= enIzq) return kesimo(izq[desde], izq[hasta], l, m, k);
    return kesimo(der[desde], der[hasta], m + 1, r, k - enIzq);
}

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<int> a(n + 1), orden;
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    orden.assign(a.begin() + 1, a.end());
    sort(orden.begin(), orden.end());                       // compresión de coordenadas
    orden.erase(unique(orden.begin(), orden.end()), orden.end());
    int m = orden.size();

    for (int i = 1; i <= n; i++) {
        int c = lower_bound(orden.begin(), orden.end(), a[i]) - orden.begin() + 1;
        raiz[i] = agregar(raiz[i - 1], 1, m, c);            // raiz[0] = 0 es el árbol vacío
    }
    while (q--) {
        int l, r, k;
        scanf("%d %d %d", &l, &r, &k);
        printf("%d\n", orden[kesimo(raiz[l - 1], raiz[r], 1, m, k) - 1]);
    }
    return 0;
}
```

Cada consulta cuesta $O(\log n)$, y el preproceso, $O(n \log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Static Range Sum Queries](https://cses.fi/problemset/task/1646) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Dynamic Range Sum Queries](https://cses.fi/problemset/task/1648) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Static Range Minimum Queries](https://cses.fi/problemset/task/1647) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Range Update Queries](https://cses.fi/problemset/task/1651) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles |
| <input type="checkbox" disabled> | Medio | [Dynamic Range Minimum Queries](https://cses.fi/problemset/task/1649) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Subtree Minimum Query](https://codeforces.com/problemset/problem/893/F) | Codeforces 893F | 2300 | estructuras de datos, árboles |
| <input type="checkbox" disabled> | Difícil | [Persistent Bookcase ](https://codeforces.com/problemset/problem/707/D) | Codeforces 707D | 2200 | máscaras de bits, estructuras de datos, DFS, implementación |
| <input type="checkbox" disabled> | Difícil | [Till I Collapse](https://codeforces.com/problemset/problem/786/C) | Codeforces 786C | 2400 | estructuras de datos, divide y vencerás |
| <input type="checkbox" disabled> | Muy difícil | [Sign on Fence](https://codeforces.com/problemset/problem/484/E) | Codeforces 484E | 2500 | búsqueda binaria, constructivo, estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [Range Queries and Copies](https://cses.fi/problemset/task/1737) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [The Classic Problem](https://codeforces.com/problemset/problem/464/E) | Codeforces 464E | 3000 | estructuras de datos, grafos, caminos mínimos |

Las primeras filas son los prerrequisitos (sumas y mínimos con actualizaciones). Los problemas que de verdad usan versiones empiezan en la fila *Difícil*.


## Errores comunes

- Modificar un nodo antiguo en vez de crear uno nuevo: se corrompen las versiones anteriores.
- No dimensionar los arreglos de nodos con las actualizaciones: son $O(\log n)$ por cada una.
- Olvidar la **compresión de coordenadas** cuando los valores llegan a $10^9$.
- Contar versiones desde 0 en un lado y desde 1 en otro.
- Usar un árbol persistente donde bastaría el procesamiento offline: si no hace falta volver a versiones antiguas, es innecesario.
