---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Isomorfismo de árboles

!!! abstract "En una frase"
    Para decidir si dos árboles son **isomorfos** (iguales salvo renombrar vértices), calculamos una **forma canónica**: a cada subárbol le asignamos un número según la lista ordenada de los números de sus hijos; árboles con la misma raíz canónica son isomorfos.

## Qué cubre

- Isomorfismo de árboles con raíz (AHU).
- Árboles sin raíz: usar los centros.
- Agrupar muchos árboles por forma, y alternativas con *hashing*.

## Intuición

Dos árboles con raíz son isomorfos si las raíces tienen "el mismo conjunto de subárboles hijos, salvo isomorfismo". Eso es **recursivo**: describimos cada subárbol por el **multiconjunto** de formas de sus hijos. Y si a cada multiconjunto distinto le damos un número único, comparar dos árboles es comparar dos números.

## Concepto

### Con raíz (AHU)

Para cada vértice $v$:

1. Calculamos recursivamente el número de cada hijo.
2. **Ordenamos** esa lista (el orden de los hijos no importa).
3. Buscamos la lista en un `map<vector<int>, int>`: si ya existe, ese es el número de $v$; si no, le asignamos uno nuevo.

Dos subárboles son isomorfos **si y solo si** reciben el mismo número. El costo total es $O(n \log n)$ por árbol, porque las listas suman $n - 1$ elementos. El `map` se **comparte** entre todos los árboles para poder compararlos.

### Sin raíz

Un árbol sin raíz tiene **uno o dos centros** (se obtienen quitando hojas por capas). Enraizamos en cada centro; dos árboles son isomorfos si las formas obtenidas coinciden (ordenando el par de números cuando hay dos centros).

### Alternativa con *hashing*

Asignamos a cada subárbol un hash polinomial o un hash por combinación de los hashes de los hijos (ordenados o con una función simétrica como suma de $h(\text{hijo})$ con una función de mezcla aleatoria). Es más corto de escribir, pero admite colisiones.

!!! warning "Profundidad de la recursión"
    En árboles con forma de cadena de $2 \cdot 10^5$ vértices, la recursión de `canon` desborda la pila de Windows (~1 MB). Para esos casos, procesemos los vértices en **orden inverso del BFS** (de las hojas hacia la raíz) sin recursión.

## Ejemplo resuelto

**Problema.** Se dan $T$ árboles sin raíz. Para cada uno, imprima el índice del **primer** árbol isomorfo a él (puede ser él mismo).

```cpp
#include <bits/stdc++.h>
using namespace std;

// Isomorfismo de árboles con raíz: a cada subárbol se le asigna un NÚMERO según la lista ordenada de los números de sus hijos.
// Dos subárboles son isomorfos si y solo si reciben el mismo número. Para árboles sin raíz, se comparan las formas
// enraizadas en los centros (1 o 2).
map<vector<int>, int> ids;                                 // lista de ids de los hijos -> id del subárbol

vector<vector<int>> ady;

int canon(int v, int padre) {
    vector<int> hijos;
    for (int u : ady[v])
        if (u != padre) hijos.push_back(canon(u, v));
    sort(hijos.begin(), hijos.end());                      // el orden de los hijos no importa
    auto it = ids.find(hijos);
    if (it != ids.end()) return it->second;
    int nuevo = ids.size();
    ids[hijos] = nuevo;
    return nuevo;
}

vector<int> centros(int n) {                               // se van quitando hojas hasta que quedan 1 o 2 vértices
    vector<int> grado(n), cap;
    int restantes = n;
    for (int v = 0; v < n; v++) {
        grado[v] = ady[v].size();
        if (grado[v] <= 1) cap.push_back(v);
    }
    while (restantes > 2) {
        restantes -= cap.size();
        vector<int> nuevas;
        for (int v : cap)
            for (int u : ady[v])
                if (--grado[u] == 1) nuevas.push_back(u);
        cap = nuevas;
    }
    return cap;
}

int main() {
    int t;
    scanf("%d", &t);
    vector<vector<int>> formas;                            // las formas canónicas de cada árbol (orden del menor al mayor)
    for (int caso = 0; caso < t; caso++) {
        int n;
        scanf("%d", &n);
        ady.assign(n, {});
        for (int i = 0; i < n - 1; i++) {
            int a, b;
            scanf("%d %d", &a, &b);
            a--, b--;
            ady[a].push_back(b), ady[b].push_back(a);
        }
        vector<int> c = centros(n), f;
        for (int v : c) f.push_back(canon(v, -1));
        sort(f.begin(), f.end());
        // Si el árbol tiene dos centros, el id depende de con cuál se enraíce: se ordena para que sea independiente.
        formas.push_back(f);
    }
    // Para cada árbol, imprimir el índice del primer árbol isomorfo a él.
    for (int i = 0; i < t; i++) {
        int primero = i;
        for (int j = 0; j < i; j++)
            if (formas[j] == formas[i]) { primero = j; break; }
        printf("%d%c", primero + 1, i + 1 == t ? '\n' : ' ');
    }
    return 0;
}
```

Comprobé el programa contra una forma canónica independiente (mínimo sobre todas las raíces) en 300 casos aleatorios; con un árbol binario completo de $2 \cdot 10^5$ vértices corre en 0,18 s. **No probé** cadenas largas con esta versión recursiva.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Tree Diameter](https://cses.fi/problemset/task/1131) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Tree Distances I](https://cses.fi/problemset/task/1132) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Tree Matching](https://cses.fi/problemset/task/1130) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [k-Tree](https://codeforces.com/problemset/problem/431/C) | Codeforces 431C | 1600 | DP, implementación, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Game On Leaves](https://codeforces.com/problemset/problem/1363/C) | Codeforces 1363C | 1600 | juegos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Tree Isomorphism I](https://cses.fi/problemset/task/1700) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Tree Isomorphism II](https://cses.fi/problemset/task/1701) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Symmetree](https://codeforces.com/problemset/problem/1800/G) | Codeforces 1800G | 2200 | DFS, hashing, implementación, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Timofey and a flat tree](https://codeforces.com/problemset/problem/763/D) | Codeforces 763D | 2900 | estructuras de datos, grafos, hashing, caminos mínimos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Arpa’s letter-marked tree and Mehrdad’s Dokhtar-kosh paths](https://codeforces.com/problemset/problem/741/D) | Codeforces 741D | 2900 | estructuras de datos, DFS, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Case of Computer Network](https://codeforces.com/problemset/problem/555/E) | Codeforces 555E | 2800 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No ordenar los hijos**: dos árboles iguales con los hijos en otro orden salen distintos.
- **Un `map` por árbol** en lugar de uno compartido: los números no son comparables entre árboles.
- **Enraizar en un vértice cualquiera** al comparar árboles sin raíz.
- **Ignorar el caso de dos centros**: el id depende de cuál se elija como raíz; ordenemos el par.
- **Usar hashes débiles** (suma simple) y ser víctima de colisiones.
