---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "DS5, AL3a"
---

# Orden topológico

!!! abstract "En una frase"
    Ordenar las tareas de un grafo dirigido para que cada tarea aparezca después de todas las que dependen de ella.

## Qué cubre

- Grafos dirigidos acíclicos (DAG).
- El algoritmo de Kahn.
- Detectar ciclos.
- DP sobre un DAG.

## Intuición

Pensemos en los cursos de una malla, donde algunos tienen prerrequisitos. Un **orden topológico** es una secuencia en la que nunca llevamos un curso antes de sus prerrequisitos, y existe si y solo si no hay ciclos.

## Concepto

**Algoritmo de Kahn.** Contamos para cada nodo cuántos prerrequisitos le faltan (grado de entrada).

1. Metemos en una cola todos los nodos con grado de entrada 0.
2. Sacamos un nodo, lo agregamos al orden y restamos 1 al grado de cada nodo al que apunta.
3. Los que lleguen a 0 entran a la cola.
4. Si al final el orden no tiene los $n$ nodos, **hay un ciclo**.

Complejidad: $O(n + m)$.

## Ejemplo resuelto

**Problema.** Hay $n$ cursos y $m$ pares `a b` que significan "el curso $a$ es prerrequisito de $b$". Imprima un orden válido para llevarlos, o `IMPOSSIBLE` si no existe.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n + 1);
    vector<int> grado(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        g[a].push_back(b);
        grado[b]++;
    }

    queue<int> q;
    for (int i = 1; i <= n; i++)
        if (grado[i] == 0) q.push(i);

    vector<int> orden;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        orden.push_back(u);
        for (int v : g[u])
            if (--grado[v] == 0) q.push(v);
    }

    if ((int)orden.size() < n) {
        cout << "IMPOSSIBLE\n";
    } else {
        for (int x : orden) cout << x << " ";
        cout << "\n";
    }
    return 0;
}
```

## Aplicación: DP sobre un DAG

Con el orden topológico podemos calcular, por ejemplo, el camino más largo o la cantidad de caminos: procesamos los nodos en ese orden y cada nodo ya tiene resueltos a todos sus predecesores.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Road Construction](https://codeforces.com/problemset/problem/330/B) | Codeforces 330B | 1300 | constructivo, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Abraham's Great Escape](https://codeforces.com/problemset/problem/2155/B) | Codeforces 2155B | 1100 | constructivo, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Belted Rooms](https://codeforces.com/problemset/problem/1428/B) | Codeforces 1428B | 1200 | grafos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Course Schedule](https://cses.fi/problemset/task/1679) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Longest Flight Route](https://cses.fi/problemset/task/1680) | CSES | n/d | camino más largo en un DAG. |
| <input type="checkbox" disabled> | Medio | [Fox And Names](https://codeforces.com/problemset/problem/510/C) | Codeforces 510C | 1600 | DFS, grafos, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Game Routes](https://cses.fi/problemset/task/1681) | CSES | n/d | contar caminos en un DAG, módulo 10⁹ + 7. |
| <input type="checkbox" disabled> | Difícil | [Journey](https://codeforces.com/problemset/problem/721/C) | Codeforces 721C | 1800 | DP, grafos |
| <input type="checkbox" disabled> | Difícil | [Directing Edges](https://codeforces.com/problemset/problem/1385/E) | Codeforces 1385E | 2000 | constructivo, DFS, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Teleporters Path](https://cses.fi/problemset/task/1693) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Garden of the Sun](https://codeforces.com/problemset/problem/1495/C) | Codeforces 1495C | 2300 | constructivo, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Useful Edges](https://codeforces.com/problemset/problem/1482/F) | Codeforces 1482F | 2400 | grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Olvidar comprobar si quedaron nodos sin procesar (ciclo).
- Sumar al grado de entrada más de una vez por la misma arista al construir.
- Aplicarlo a un grafo no dirigido: el orden topológico solo existe en grafos dirigidos.
