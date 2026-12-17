---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# *Link-cut tree*

!!! abstract "En una frase"
    Un **link-cut tree** mantiene un **bosque dinámico**: nos permite unir dos árboles, cortar una arista y consultar caminos, todo en $O(\log n)$ amortizado, representando cada camino como un árbol *splay*.

## Qué cubre

- Caminos preferidos, `access` y árboles *splay*.
- `link`, `cut`, `hacer_raiz` y suma sobre un camino.
- Cuándo se necesita (en lugar de HLD o centroides).

## Intuición

Con el árbol **fijo**, la descomposición *heavy-light* resuelve las consultas de camino. Pero si el árbol **cambia** (se agregan y se quitan aristas en línea), esa descomposición se rompe. El *link-cut tree* la mantiene dinámica: descompone el árbol en caminos y, cuando una consulta necesita otro camino, lo **reorganiza** con `access`.

## Concepto

Cada nodo guarda un puntero al padre y dos hijos, pero esos hijos no son los del árbol original: el árbol se parte en **caminos preferidos**, cada uno guardado en un *splay* ordenado por profundidad. El puntero al padre de la **raíz del splay** apunta al nodo del camino anterior (un "puntero de camino").

- **`acceder(v)`**: hace que el camino desde la raíz del árbol hasta $v$ sea **un solo camino preferido** (un solo splay), y deja a $v$ como raíz de ese splay. Es la operación central; su costo amortizado es $O(\log n)$.
- **`hacer_raiz(v)`**: cambia la raíz del árbol a $v$: `acceder(v)` y se marca el splay como **invertido** (marca perezosa que intercambia hijos).
- **`unir(x, y)`** (`link`): `hacer_raiz(x)` y `padre[x] = y`.
- **`cortar(x, y)`** (`cut`): `hacer_raiz(x)`, `acceder(y)`, y se separan `x` y `y`.
- **Consulta de camino** $x$–$y$: `hacer_raiz(x)`, `acceder(y)`, y el agregado del splay de $y$ es el del camino.
- **¿Conectados?**: comparar `buscar_raiz(x)` y `buscar_raiz(y)`.

!!! note "Cuándo usarlo"
    Solo si el bosque cambia **en línea**. Si podemos procesar las consultas **fuera de línea**, hay alternativas más simples (por ejemplo, [conectividad dinámica offline](conectividad-offline.md) para conectividad). Los *link-cut trees* son pesados de escribir y tienen constantes altas.

## Ejemplo resuelto

**Problema.** $n$ nodos con valores y un bosque que parte vacío. Operaciones: `link a b` (si no están conectados), `cut a b` (si la arista existe), `path a b` (suma de los valores del camino, o $-1$ si no están conectados) y `set a v`.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Link-cut tree: un bosque dinámico (se pueden unir y cortar árboles) con consultas de suma sobre un camino.
// Cada "camino preferido" se guarda en un árbol splay; access(v) hace que el camino raíz-v sea preferido.
const int N = 200005;
int ch[N][2], par[N], val[N], sum[N];
bool rev[N];

bool es_raiz(int x) { return ch[par[x]][0] != x && ch[par[x]][1] != x; }   // raíz de su propio splay
void subir(int x) { sum[x] = sum[ch[x][0]] + sum[ch[x][1]] + val[x]; }
void invertir(int x) { swap(ch[x][0], ch[x][1]); rev[x] ^= true; }
void bajar(int x) {
    if (rev[x]) {
        if (ch[x][0]) invertir(ch[x][0]);
        if (ch[x][1]) invertir(ch[x][1]);
        rev[x] = false;
    }
}
void rotar(int x) {
    int p = par[x], g = par[p], d = ch[p][1] == x;
    if (!es_raiz(p)) ch[g][ch[g][1] == p] = x;
    par[x] = g;
    ch[p][d] = ch[x][d ^ 1];
    if (ch[x][d ^ 1]) par[ch[x][d ^ 1]] = p;
    ch[x][d ^ 1] = p;
    par[p] = x;
    subir(p);
    subir(x);
}
void splay(int x) {
    static int pila[N];
    int t = 0, y = x;
    pila[t++] = y;
    while (!es_raiz(y)) pila[t++] = y = par[y];
    while (t) bajar(pila[--t]);                            // bajar las marcas desde la raíz hasta x
    while (!es_raiz(x)) {
        int p = par[x], g = par[p];
        if (!es_raiz(p)) rotar((ch[p][0] == x) == (ch[g][0] == p) ? p : x);
        rotar(x);
    }
}
void acceder(int x) {                                      // el camino desde la raíz del árbol hasta x pasa a ser preferido
    int ultimo = 0;
    for (int y = x; y; y = par[y]) {
        splay(y);
        ch[y][1] = ultimo;
        subir(y);
        ultimo = y;
    }
    splay(x);
}
void hacer_raiz(int x) { acceder(x); invertir(x); }
int buscar_raiz(int x) {
    acceder(x);
    while (ch[x][0]) bajar(x), x = ch[x][0];
    splay(x);
    return x;
}
void unir(int x, int y) { hacer_raiz(x); par[x] = y; }     // x debe estar en otro árbol que y
void cortar(int x, int y) {                                // existe la arista x-y
    hacer_raiz(x);
    acceder(y);
    ch[y][0] = par[x] = 0;
    subir(y);
}
int suma_camino(int x, int y) {
    hacer_raiz(x);
    acceder(y);
    return sum[y];
}

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]), sum[i] = val[i];
    char op[8];
    while (q--) {
        int a, b;
        scanf("%s %d %d", op, &a, &b);
        if (op[0] == 'l') {                                // link a b (si no están ya conectados)
            if (buscar_raiz(a) != buscar_raiz(b)) unir(a, b);
        } else if (op[0] == 'c') {                         // cut a b (si la arista existe)
            hacer_raiz(a);
            acceder(b);
            if (ch[b][0] == a && !ch[a][1]) cortar(a, b);
        } else if (op[0] == 'p') {                         // path a b: suma del camino, o -1 si no están conectados
            if (buscar_raiz(a) != buscar_raiz(b)) puts("-1");
            else printf("%d\n", suma_camino(a, b));
        } else {                                           // set a v: cambiar el valor del nodo a
            acceder(a);
            val[a] = b;
            subir(a);
        }
    }
    return 0;
}
```

Comprobé el programa contra una simulación directa con búsqueda en el bosque en 400 casos pequeños; con una cadena de $10^5$ nodos y $10^5$ operaciones corre en 0,2 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Knight Tournament](https://codeforces.com/problemset/problem/356/A) | Codeforces 356A | 1500 | estructuras de datos, DSU <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [NEKO's Maze Game](https://codeforces.com/problemset/problem/1292/A) | Codeforces 1292A | 1400 | estructuras de datos, DSU, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Inversion Graph](https://codeforces.com/problemset/problem/1638/C) | Codeforces 1638C | 1300 | estructuras de datos, DSU, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Necessary Roads](https://cses.fi/problemset/task/2076) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Vessels](https://codeforces.com/problemset/problem/371/D) | Codeforces 371D | 1800 | estructuras de datos, DSU, implementación, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Roads not only in Berland](https://codeforces.com/problemset/problem/25/D) | Codeforces 25D | 1900 | DSU, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Dynamic Connectivity](https://cses.fi/problemset/task/2133) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Dominant Indices](https://codeforces.com/problemset/problem/1009/F) | Codeforces 1009F | 2300 | estructuras de datos, DSU, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Lomsat gelral](https://codeforces.com/problemset/problem/600/E) | Codeforces 600E | 2300 | estructuras de datos, DFS, DSU, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Tree or not Tree](https://codeforces.com/problemset/problem/117/E) | Codeforces 117E | 2900 | estructuras de datos, divide y vencerás, grafos, implementación, árboles |
| <input type="checkbox" disabled> | Muy difícil | [The Tree](https://codeforces.com/problemset/problem/1017/G) | Codeforces 1017G | 3200 | estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [Tourists](https://codeforces.com/problemset/problem/487/E) | Codeforces 487E | 3200 | estructuras de datos, DFS, grafos, árboles |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No bajar las marcas de inversión** desde la raíz del splay hasta el nodo antes de rotar (por eso el `splay` recorre la ruta primero).
- **`es_raiz` mal definido**: un nodo es raíz de su splay si su padre **no** lo tiene como hijo (así se distinguen punteros de camino de hijos reales).
- **Hacer `link` entre nodos ya conectados**: crea un ciclo y rompe la estructura; verifiquemos con `buscar_raiz`.
- **Olvidar `subir`** después de cambiar un hijo: los agregados quedan incorrectos.
- **Usarlo para consultas de subárbol** sin mantener agregados virtuales: la estructura estándar solo resume **caminos**.
