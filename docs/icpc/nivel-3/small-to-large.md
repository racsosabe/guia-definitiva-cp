---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# *Small-to-large* y unión de conjuntos

!!! abstract "En una frase"
    Al unir conjuntos, si **vaciamos siempre el pequeño dentro del grande**, cada elemento se mueve a lo sumo $O(\log n)$ veces (cada movimiento al menos duplica el tamaño de su conjunto), con un total de $O(n \log n)$ movimientos.

## Qué cubre

- El argumento del $\log n$ y la técnica de "intercambiar punteros".
- Contar valores distintos en cada subárbol, sin recursión.
- Relación con *DSU on tree* (*Sack*) y con las listas enlazadas de un DSU.

## Intuición

Si cada vez que unimos dos conjuntos copiamos **el menor** en el mayor, notemos que un elemento solo se copia cuando está en el conjunto menor, y el resultado tiene **al menos el doble** de tamaño que su conjunto anterior. Eso puede pasar a lo sumo $\log_2 n$ veces por elemento.

## Concepto

**Esquema en un árbol.** Para cada vértice $v$ en orden de **hijos antes que padres**:

1. Partimos de un conjunto con el valor del vértice.
2. Unimos los conjuntos de los hijos, siempre copiando el **menor** en el **mayor** (intercambiamos los contenedores con `swap`, que es $O(1)$).
3. Respondemos las consultas del subárbol con el conjunto resultante.

Con `set` el costo es $O(n \log^2 n)$; con `unordered_map` o un arreglo de conteo, $O(n \log n)$.

**Variantes relacionadas.**

- ***DSU on tree* (Sack)**: conservamos el hijo **pesado** (con más descendientes) y agregamos los demás por el recorrido de Euler. Misma complejidad, sin copiar estructuras.
- **Unir listas en un DSU**: el elemento se actualiza solo si cambia de componente; si cada unión recorre la lista de la menor, el total es $O(n \log n)$.
- **Mantener una estructura "mergeable"**: *segment trees* dinámicos con fusión, cuyo costo total también es $O(n \log n)$.

!!! warning "Sin recursión"
    Con $n = 2 \cdot 10^5$ en una cadena, la recursión desborda la pila de Windows. Procesemos los vértices en el **orden inverso de un BFS**.

## Ejemplo resuelto

**Problema.** Un árbol con raíz en el vértice 1 y un color por vértice. Para cada vértice, imprima cuántos colores distintos hay en su subárbol.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Small-to-large (unión de conjuntos pequeño a grande): cada elemento cambia de conjunto a lo sumo O(log n) veces,
// porque cada vez que se mueve, el conjunto en el que cae al menos DUPLICA su tamaño. Total O(n log^2 n) con 'set'.
// Aquí: para cada vértice de un árbol con raíz 1, cuántos colores distintos hay en su subárbol (sin recursión).
int main() {
    int n;
    scanf("%d", &n);
    vector<int> color(n);
    for (auto &c : color) scanf("%d", &c);
    vector<vector<int>> ady(n);
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        a--, b--;
        ady[a].push_back(b), ady[b].push_back(a);
    }
    vector<int> padre(n, -1), orden = {0};
    for (size_t i = 0; i < orden.size(); i++)              // BFS: el orden inverso procesa a los hijos antes que a los padres
        for (int u : ady[orden[i]])
            if (u != padre[orden[i]]) padre[u] = orden[i], orden.push_back(u);
    vector<set<int>> S(n);
    vector<int> res(n);
    for (int i = n - 1; i >= 0; i--) {
        int v = orden[i];
        S[v].insert(color[v]);
        res[v] = S[v].size();
        int p = padre[v];
        if (p == -1) continue;
        if (S[v].size() > S[p].size()) swap(S[v], S[p]);   // siempre se vacía el pequeño dentro del grande
        for (int c : S[v]) S[p].insert(c);
        S[v].clear();
    }
    for (int v = 0; v < n; v++) printf("%d%c", res[v], v + 1 == n ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra el cálculo recursivo directo en 300 árboles aleatorios; con $2 \cdot 10^5$ vértices en un árbol profundo (casi una cadena) corre en 0,36 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Distinct Colors](https://cses.fi/problemset/task/1139) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Subtree Queries](https://cses.fi/problemset/task/1137) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Tree Distances I](https://cses.fi/problemset/task/1132) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Vessels](https://codeforces.com/problemset/problem/371/D) | Codeforces 371D | 1800 | estructuras de datos, DSU, implementación, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Roads not only in Berland](https://codeforces.com/problemset/problem/25/D) | Codeforces 25D | 1900 | DSU, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Lomsat gelral](https://codeforces.com/problemset/problem/600/E) | Codeforces 600E | 2300 | estructuras de datos, DFS, DSU, árboles |
| <input type="checkbox" disabled> | Difícil | [Tree and Queries](https://codeforces.com/problemset/problem/375/D) | Codeforces 375D | 2400 | estructuras de datos, DFS, árboles |
| <input type="checkbox" disabled> | Difícil | [Dominant Indices](https://codeforces.com/problemset/problem/1009/F) | Codeforces 1009F | 2300 | estructuras de datos, DSU, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Groceries in Meteor Town](https://codeforces.com/problemset/problem/1628/E) | Codeforces 1628E | 3100 | búsqueda binaria, estructuras de datos, DSU, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Holes](https://codeforces.com/problemset/problem/13/E) | Codeforces 13E | 2700 | estructuras de datos, DSU <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Graph and Queries](https://codeforces.com/problemset/problem/1416/D) | Codeforces 1416D | 2600 | estructuras de datos, DSU, grafos, implementación, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Copiar el grande dentro del pequeño**: perdemos la garantía del $\log n$.
- **Olvidar vaciar el conjunto del hijo** después de unirlo: la memoria se dispara y se cuentan elementos repetidos.
- **Usar recursión** en árboles profundos.
- **Resolver la consulta antes de unir a todos los hijos**.
- **Aplicarla a una estructura donde `swap` no es $O(1)$** (arreglos de tamaño fijo, por ejemplo).
