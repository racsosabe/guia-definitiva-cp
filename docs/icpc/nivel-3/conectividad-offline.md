---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Conectividad dinámica offline y DSU con reversión

!!! abstract "En una frase"
    Si conocemos **todas las operaciones de antemano**, podemos responder "¿están conectados?" o "¿cuántas componentes hay?" mientras se agregan y **quitan** aristas: cada arista vive en un intervalo de tiempo, la colocamos en $O(\log q)$ nodos de un *segment tree* sobre el tiempo y un DSU con **reversión** la aplica y la deshace en el recorrido.

## Qué cubre

- Un DSU sin compresión de caminos que se puede **deshacer**.
- El *segment tree* sobre el tiempo (*offline dynamic connectivity*).
- Cuándo reemplaza a un [*link-cut tree*](link-cut.md).

## Intuición

Un DSU solo sabe **unir**. Quitar una arista es lo difícil. Entonces, en lugar de borrar, **no agregamos la arista antes de tiempo**: cada arista existe durante un intervalo $[t_1, t_2]$. Si organizamos el tiempo como un árbol de intervalos, cada arista se agrega **una vez por cada nodo** que cubre su intervalo, y la **deshacemos** al terminar de recorrer ese nodo.

## Concepto

### DSU con reversión

- Unión **por tamaño o rango**, **sin compresión de caminos** (la compresión no se puede deshacer fácilmente).
- Cada unión guarda en una pila qué se modificó: `(hijo, raíz)`.
- `deshacer(k)` saca de la pila hasta dejarla con $k$ elementos, restaurando el padre y el tamaño.
- Cada `buscar` cuesta $O(\log n)$.

### Árbol de segmentos sobre el tiempo

1. Leemos todas las operaciones. Cuando una arista **se agrega** en $t_1$ y **se quita** en $t_2$, vive en $[t_1, t_2 - 1]$. Las que nunca se quitan viven hasta el final.
2. Insertamos cada arista en los $O(\log q)$ nodos del árbol que cubren su intervalo.
3. Recorremos el árbol con un DFS: al **entrar** en un nodo, unimos sus aristas (recordando el tamaño de la pila); en una **hoja** (un instante de tiempo), respondemos la consulta si hay una; al **salir**, deshacemos.

Total: $O(q \log q \log n)$.

!!! note "Otras consultas"
    Con el mismo esquema resolvemos: **¿está $u$ conectado con $v$ ahora?**, **componentes**, **¿es bipartito?** (DSU con paridad), **peso del árbol generador mínimo** (con ordenamiento adicional, más complejo). Para operaciones **en línea**, el [*link-cut tree*](link-cut.md) es la alternativa.

## Ejemplo resuelto

**Problema.** Un grafo con $n$ vértices y $q$ operaciones en orden: `+ a b` (agregar la arista), `- a b` (quitarla) o `?` (imprimir el número de componentes).

```cpp
#include <bits/stdc++.h>
using namespace std;

// Conectividad dinámica OFFLINE: se agregan y quitan aristas con el tiempo y se pregunta cuántas componentes hay.
// Cada arista existe durante un intervalo de tiempo; se inserta en O(log q) nodos de un segment tree sobre el tiempo,
// y un DFS sobre ese árbol aplica las aristas con un DSU con REVERSIÓN (rollback) y las deshace al salir.
int n, q;
vector<int> padre, tam;
vector<pair<int, int>> historia;                           // (hijo, raíz) para deshacer
int componentes;
vector<vector<pair<int, int>>> arbol;                      // aristas por nodo del segment tree
vector<int> es_consulta, respuesta;

int buscar(int x) {
    while (padre[x] != x) x = padre[x];                    // sin compresión de caminos: así se puede deshacer
    return x;
}
void unir(int a, int b) {
    a = buscar(a), b = buscar(b);
    if (a == b) return;
    if (tam[a] < tam[b]) swap(a, b);
    padre[b] = a, tam[a] += tam[b];
    historia.push_back({b, a});
    componentes--;
}
void deshacer(size_t hasta) {
    while (historia.size() > hasta) {
        auto [b, a] = historia.back();
        historia.pop_back();
        padre[b] = b, tam[a] -= tam[b];
        componentes++;
    }
}

void agregar(int v, int l, int r, int ql, int qr, pair<int, int> e) {
    if (qr < l || r < ql) return;
    if (ql <= l && r <= qr) { arbol[v].push_back(e); return; }
    int m = (l + r) / 2;
    agregar(2 * v, l, m, ql, qr, e);
    agregar(2 * v + 1, m + 1, r, ql, qr, e);
}

void dfs(int v, int l, int r) {
    size_t marca = historia.size();
    for (auto [a, b] : arbol[v]) unir(a, b);
    if (l == r) {
        if (es_consulta[l]) respuesta[l] = componentes;
    } else {
        int m = (l + r) / 2;
        dfs(2 * v, l, m);
        dfs(2 * v + 1, m + 1, r);
    }
    deshacer(marca);                                       // al salir del nodo, se deshacen sus uniones
}

int main() {
    scanf("%d %d", &n, &q);
    padre.resize(n), tam.assign(n, 1);
    iota(padre.begin(), padre.end(), 0);
    componentes = n;
    arbol.assign(4 * q, {});
    es_consulta.assign(q, 0), respuesta.assign(q, 0);
    map<pair<int, int>, int> inicio;                       // arista -> instante en que se agregó
    for (int t = 0; t < q; t++) {
        char op[4];
        scanf("%s", op);
        if (op[0] == '?') es_consulta[t] = 1;
        else {
            int a, b;
            scanf("%d %d", &a, &b);
            a--, b--;
            if (a > b) swap(a, b);
            if (op[0] == '+') inicio[{a, b}] = t;
            else {                                         // '-': la arista vivió en [inicio, t - 1]
                agregar(1, 0, q - 1, inicio[{a, b}], t - 1, {a, b});
                inicio.erase({a, b});
            }
        }
    }
    for (auto &[e, t0] : inicio) agregar(1, 0, q - 1, t0, q - 1, e);    // las que nunca se quitaron
    dfs(1, 0, q - 1);
    for (int t = 0; t < q; t++)
        if (es_consulta[t]) printf("%d\n", respuesta[t]);
    return 0;
}
```

Comprobé el programa contra un recálculo de componentes con un DSU nuevo en cada consulta, en 400 casos pequeños; con $n = 10^5$ y $2 \cdot 10^5$ operaciones corre en 0,25 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Dynamic Connectivity](https://cses.fi/problemset/task/2133) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Road Construction](https://cses.fi/problemset/task/1676) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [News Distribution](https://codeforces.com/problemset/problem/1167/C) | Codeforces 1167C | 1400 | DFS, DSU, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Path Queries](https://codeforces.com/problemset/problem/1213/G) | Codeforces 1213G | 1800 | divide y vencerás, DSU, grafos, ordenamiento, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Split Into Two Sets](https://codeforces.com/problemset/problem/1702/E) | Codeforces 1702E | 1600 | DFS, DSU, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Cow and Snacks](https://codeforces.com/problemset/problem/1209/D) | Codeforces 1209D | 1700 | DFS, DSU, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Envy](https://codeforces.com/problemset/problem/891/C) | Codeforces 891C | 2300 | estructuras de datos, DSU, grafos |
| <input type="checkbox" disabled> | Difícil | [Dima and Bacteria](https://codeforces.com/problemset/problem/400/D) | Codeforces 400D | 2000 | DSU, grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Connected Components?](https://codeforces.com/problemset/problem/920/E) | Codeforces 920E | 2100 | estructuras de datos, DFS, DSU, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Joker](https://codeforces.com/problemset/problem/1386/C) | Codeforces 1386C | 2800 | especial, máscaras de bits, estructuras de datos, divide y vencerás, DSU |
| <input type="checkbox" disabled> | Muy difícil | [Fairy](https://codeforces.com/problemset/problem/19/E) | Codeforces 19E | 2900 | DFS, divide y vencerás, DSU <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Lucky Country](https://codeforces.com/problemset/problem/95/E) | Codeforces 95E | 2500 | DP, DSU, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Usar compresión de caminos** en el DSU: no se puede revertir.
- **Olvidar las aristas que nunca se quitan**: deben agregarse hasta el final del tiempo.
- **Intervalos mal cerrados**: una arista quitada en $t$ vive hasta $t - 1$ (no incluye $t$).
- **Aristas agregadas dos veces**: normalicemos `(a, b)` con `a < b` y decidamos qué hacer con las repetidas.
- **Pensar que sirve en línea**: necesitamos conocer todas las operaciones antes de empezar.
