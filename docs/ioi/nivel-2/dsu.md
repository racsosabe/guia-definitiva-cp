---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3b"
---

# DSU (*union-find*)

!!! abstract "En una frase"
    Mantenemos grupos que se van uniendo, y respondemos rápido "¿estos dos elementos están en el mismo grupo?".

## Qué cubre

- Las operaciones `find` y `unite`.
- Compresión de caminos y unión por tamaño.
- Aplicaciones: componentes que se forman con el tiempo.

## Intuición

Cada grupo tiene un **representante**. Para saber si $a$ y $b$ están juntos, comparamos sus representantes. Para unir dos grupos, hacemos que el representante de uno apunte al del otro.

## Concepto

Si usamos **compresión de caminos** (al buscar, cada nodo apunta directo a la raíz) y **unión por tamaño** (el grupo menor se cuelga del mayor), cada operación cuesta prácticamente $O(1)$ (en teoría, $O(\alpha (n))$, casi constante).

```cpp
struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    bool unite(int a, int b) {       // devuelve false si ya estaban juntos
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        return true;
    }
};
```

## Ejemplo resuelto

**Problema.** Hay $n$ ciudades sin caminos. Se construyen $m$ caminos uno tras otro. Después de cada camino, imprima cuántos grupos de ciudades conectadas hay y el tamaño del grupo más grande.

```cpp
#include <bits/stdc++.h>
using namespace std;

struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    DSU d(n);
    int grupos = n, mayor = 1;
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        if (d.unite(a, b)) {
            grupos--;
            mayor = max(mayor, d.sz[d.find(a)]);
        }
        cout << grupos << " " << mayor << "\n";
    }
    return 0;
}
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Building Roads](https://cses.fi/problemset/task/1666) | CSES | n/d | otra forma de resolverlo, uniendo con DSU. |
| <input type="checkbox" disabled> | Fácil | [Books Exchange (easy version)](https://codeforces.com/problemset/problem/1249/B1) | Codeforces 1249B1 | 1000 | DSU, matemática |
| <input type="checkbox" disabled> | Fácil | [Coloring a Tree](https://codeforces.com/problemset/problem/902/B) | Codeforces 902B | 1200 | DFS, DSU, voraz |
| <input type="checkbox" disabled> | Medio | [Road Construction](https://cses.fi/problemset/task/1676) | CSES | n/d | es el ejemplo de arriba. |
| <input type="checkbox" disabled> | Medio | [Road Reparation](https://cses.fi/problemset/task/1675) | CSES | n/d | DSU dentro del algoritmo de Kruskal (ver [árbol de expansión mínima](mst.md)). |
| <input type="checkbox" disabled> | Medio | [Asya And Kittens](https://codeforces.com/problemset/problem/1131/F) | Codeforces 1131F | 1700 | constructivo, DSU |
| <input type="checkbox" disabled> | Difícil | [The Child and Zoo](https://codeforces.com/problemset/problem/437/D) | Codeforces 437D | 1900 | DSU, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Make It Connected](https://codeforces.com/problemset/problem/1095/F) | Codeforces 1095F | 1900 | DSU, grafos, voraz |
| <input type="checkbox" disabled> | Difícil | [Roads not only in Berland](https://codeforces.com/problemset/problem/25/D) | Codeforces 25D | 1900 | DSU, grafos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Dynamic Connectivity](https://cses.fi/problemset/task/2133) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Lomsat gelral](https://codeforces.com/problemset/problem/600/E) | Codeforces 600E | 2300 | estructuras de datos, DFS, DSU, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Holes](https://codeforces.com/problemset/problem/13/E) | Codeforces 13E | 2700 | estructuras de datos, DSU |

## Errores comunes

- Comparar `p[a] == p[b]` en vez de `find(a) == find(b)`: los padres directos no son los representantes.
- Olvidar actualizar el tamaño al unir.
- Usar DSU cuando también tenemos que **separar** grupos: no lo permite.
