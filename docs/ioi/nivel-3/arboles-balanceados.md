---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# Árboles de búsqueda balanceados (*treap*)

!!! abstract "En una frase"
    Un árbol binario de búsqueda guarda claves ordenadas y nos permite insertar, borrar y buscar; si además lo mantenemos **equilibrado** y le agregamos el tamaño de cada subárbol, responde "cuántos hay menores que $x$" y "cuál es el $k$-ésimo".

## Qué cubre

- Por qué un árbol de búsqueda sin equilibrar puede fallar.
- El *treap*: equilibrio con prioridades al azar, y sus dos operaciones, **partir** y **unir**.
- Árboles **aumentados**: guardar información extra en cada nodo (aquí, el tamaño).
- La alternativa lista de la biblioteca de GCC.

## Intuición

Un conjunto ordenado (`set`) hace sus operaciones en $O(\log n)$ porque internamente es un árbol de búsqueda balanceado. Pero `set` no sabe responder **"¿cuántos elementos son menores que $x$?"** ni **"¿cuál es el $k$-ésimo menor?"**. Entonces, ¿qué hacemos? Construimos nuestro propio árbol y lo **aumentamos**: guardamos en cada nodo cuántos elementos tiene su subárbol.

Para mantener el equilibrio sin casos difíciles, el *treap* usa un truco: cada nodo recibe una **prioridad al azar**, y ordenamos el árbol como árbol de búsqueda por **clave** y como montículo por **prioridad**. Con prioridades al azar, la forma del árbol es la de un árbol insertado en orden aleatorio, que tiene altura esperada $O(\log n)$ sin importar el orden en que lleguen las claves.

!!! info "Qué pide el sílabo de la IOI"
    El sílabo incluye los árboles de búsqueda balanceados y los aumentados, y aclara que **los problemas no distinguen entre implementaciones** (*treaps*, *splay*, AVL, *scapegoat*): cualquiera sirve. Aquí usamos el *treap* por ser el más corto de escribir.

## Concepto

### Las dos operaciones

Todo el *treap* se construye con dos operaciones, cada una en $O(\log n)$ esperado:

- **`partir(t, x)`:** divide el árbol $t$ en dos, $a$ con las claves $< x$ y $b$ con las claves $\ge x$.
- **`unir(a, b)`:** une dos árboles donde **todas** las claves de $a$ son menores o iguales que las de $b$. La raíz del resultado es la de mayor prioridad, y unimos recursivamente por el lado que corresponde.

Con ellas escribimos todas las demás:

| Operación | Cómo |
|---|---|
| Insertar $x$ | `partir` por $x$, `unir` `a`, el nodo nuevo y `b` |
| Borrar una aparición de $x$ | `partir` por $x$ y por $x + 1$ para aislar las apariciones, quitar la raíz de esa parte y volver a unir |
| Cuántos hay menores que $x$ | `partir` por $x$, leer el tamaño de `a`, volver a unir |
| $k$-ésimo menor | Bajar desde la raíz comparando $k$ con el tamaño del hijo izquierdo |

### Aumentar el árbol

Cada nodo guarda `tam`: el tamaño de su subárbol. Debemos recalcularlo cada vez que cambian los hijos de un nodo, y por eso llamamos a `actualizar(t)` al final de `partir` y de `unir`. Con ese mismo mecanismo podemos guardar otros datos, como la suma, el mínimo o una marca de "invertir este subárbol".

## Ejemplo resuelto

**Problema.** Se mantiene un multiconjunto de enteros, vacío al inicio. Hay $q$ operaciones: `1 x` inserta $x$; `2 x` borra una aparición de $x$ (si existe); `3 k` pide imprimir el $k$-ésimo menor (o `-1`); `4 x` pide imprimir cuántos elementos son menores que $x$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005;
int izq[MAXN], der[MAXN], tam[MAXN], clave[MAXN];
unsigned prio[MAXN];
int nodos = 0;
mt19937 rng(712367);

int nuevo(int x) {
    ++nodos;
    clave[nodos] = x;
    prio[nodos] = rng();                 // prioridad al azar: mantiene el árbol equilibrado
    tam[nodos] = 1;
    izq[nodos] = der[nodos] = 0;
    return nodos;
}

void actualizar(int t) {                 // la "aumentación": cada nodo guarda el tamaño de su subárbol
    tam[t] = tam[izq[t]] + tam[der[t]] + 1;
}

// Parte t en (a, b): a tiene las claves < x, b las claves >= x
void partir(int t, int x, int &a, int &b) {
    if (!t) { a = b = 0; return; }
    if (clave[t] < x) {
        a = t;
        partir(der[t], x, der[t], b);
    } else {
        b = t;
        partir(izq[t], x, a, izq[t]);
    }
    actualizar(t);
}

// Une a y b, con todas las claves de a menores o iguales que las de b
int unir(int a, int b) {
    if (!a || !b) return a ? a : b;
    if (prio[a] > prio[b]) {
        der[a] = unir(der[a], b);
        actualizar(a);
        return a;
    }
    izq[b] = unir(a, izq[b]);
    actualizar(b);
    return b;
}

int raiz = 0;

void insertar(int x) {
    int a, b;
    partir(raiz, x, a, b);
    raiz = unir(unir(a, nuevo(x)), b);
}

void borrar_uno(int x) {                 // borra una aparición de x, si existe
    int a, b, c, d;
    partir(raiz, x, a, b);               // a: < x      b: >= x
    partir(b, x + 1, c, d);              // c: == x     d: > x
    if (c) c = unir(izq[c], der[c]);     // se quita la raíz de c, que es una aparición de x
    raiz = unir(a, unir(c, d));
}

int kesimo(int k) {                      // k-ésimo menor (k desde 1), o -1
    if (k < 1 || k > tam[raiz]) return -1;
    int t = raiz;
    while (true) {
        if (k <= tam[izq[t]]) t = izq[t];
        else if (k == tam[izq[t]] + 1) return clave[t];
        else { k -= tam[izq[t]] + 1; t = der[t]; }
    }
}

int menores(int x) {                     // cuántos elementos hay < x
    int a, b;
    partir(raiz, x, a, b);
    int res = tam[a];
    raiz = unir(a, b);
    return res;
}

int main() {
    int q;
    scanf("%d", &q);
    while (q--) {
        int t, x;
        scanf("%d %d", &t, &x);
        if (t == 1) insertar(x);
        else if (t == 2) borrar_uno(x);
        else if (t == 3) printf("%d\n", kesimo(x));
        else printf("%d\n", menores(x));
    }
    return 0;
}
```

Cada operación cuesta $O(\log n)$ esperado, aun si las claves llegan **en orden creciente**, que es el peor caso de un árbol sin equilibrar.

## La versión corta de la biblioteca

GCC trae un árbol equivalente, que se usa en competencias pero **solo con el compilador GCC**:

```cpp
#include <bits/stdc++.h>
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace std;
using namespace __gnu_pbds;

// Un conjunto ordenado que además sabe "cuántos hay menores que x" y "cuál es el k-ésimo"
typedef tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> ConjuntoOrdenado;

int main() {
    ConjuntoOrdenado s;
    for (int x : {50, 10, 40, 30, 20}) s.insert(x);
    printf("%d\n", (int)s.order_of_key(35));     // cuántos elementos son menores que 35: 3
    printf("%d\n", *s.find_by_order(1));         // el elemento de posición 1 (desde 0): 20
    return 0;
}
```

Imprime `3` y `20`. Si el juez no usa GCC, o si piensas escribir el árbol de memoria, el *treap* de arriba es lo que te conviene dominar.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [List Removals](https://cses.fi/problemset/task/1749) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Josephus Problem II](https://cses.fi/problemset/task/2163) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación |
| <input type="checkbox" disabled> | Medio | [Salary Queries](https://cses.fi/problemset/task/1144) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Pashmak and Parmida's problem](https://codeforces.com/problemset/problem/459/D) | Codeforces 459D | 1800 | estructuras de datos, divide y vencerás, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Yet Another Array Queries Problem](https://codeforces.com/problemset/problem/863/D) | Codeforces 863D | 1800 | estructuras de datos, implementación |
| <input type="checkbox" disabled> | Difícil | [Anton and Permutation](https://codeforces.com/problemset/problem/785/E) | Codeforces 785E | 2200 | fuerza bruta, estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [Little Elephant and Inversions](https://codeforces.com/problemset/problem/220/E) | Codeforces 220E | 2400 | estructuras de datos, dos punteros |
| <input type="checkbox" disabled> | Difícil | [Sereja and Brackets](https://codeforces.com/problemset/problem/380/C) | Codeforces 380C | 2000 | estructuras de datos, planificación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Serega and Fun](https://codeforces.com/problemset/problem/455/D) | Codeforces 455D | 2700 | estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [Willem, Chtholly and Seniorious](https://codeforces.com/problemset/problem/896/C) | Codeforces 896C | 2600 | estructuras de datos, probabilidades |
| <input type="checkbox" disabled> | Muy difícil | [Nested Ranges Count](https://cses.fi/problemset/task/2169) | CSES | n/d |  |


## Errores comunes

- Olvidar `actualizar` al final de `partir` y de `unir`: `tam` queda desfasado y `kesimo` falla sin avisar.
- Usar prioridades fijas o crecientes: el árbol se vuelve una lista y todo cuesta $O(n)$.
- En `borrar_uno`, quitar **todas** las apariciones de $x$ en vez de una.
- Confundir "menor" con "menor o igual" al elegir la clave de `partir`.
- Reservar menos nodos que inserciones: cada `insertar` crea un nodo nuevo.
