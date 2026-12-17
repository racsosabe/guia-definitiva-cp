---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Hall, König y Dilworth

!!! abstract "En una frase"
    Tres teoremas conectan el emparejamiento máximo con **otras cantidades**: **Hall** nos dice cuándo se puede emparejar un lado completo, **König** iguala el emparejamiento máximo con la cobertura mínima de vértices (y nos da el conjunto independiente máximo), y **Dilworth** iguala la anticadena máxima de un orden parcial con el mínimo de cadenas que lo cubren.

## Qué cubre

- Condición de Hall.
- Teorema de König y cómo **construir** la cobertura y el conjunto independiente.
- Teorema de Dilworth y su reducción a emparejamiento.

## Intuición

Muchos problemas de "elegir el mayor conjunto sin conflictos" o "cubrir todo con la menor cantidad de piezas" son **el mismo problema visto de dos formas**. Los teoremas nos dicen que los dos valores coinciden, así que calculamos uno con emparejamiento y obtenemos el otro.

## Concepto

### Hall

Un grafo bipartito con lados $L$ y $R$ tiene un emparejamiento que cubre todo $L$ si y solo si, para todo subconjunto $S \subseteq L$:

$$|N(S)| \ge |S|$$

Es una condición exponencial para verificar a mano, pero equivale a que el emparejamiento máximo (por Kuhn, Hopcroft-Karp o flujo) tenga tamaño $|L|$. Si falla, el emparejamiento deja un "testigo" $S$: los vértices de $L$ alcanzables por caminos alternantes desde un vértice libre.

### König

En un grafo bipartito:

- **Cobertura mínima de vértices** $=$ **emparejamiento máximo** (en tamaño).
- **Conjunto independiente máximo** $= |V| -$ emparejamiento máximo.

**Construcción de la cobertura** a partir de un emparejamiento máximo:

1. Partimos de los vértices **libres** de $L$ y recorremos caminos **alternantes** (arista fuera del emparejamiento de $L$ a $R$; arista del emparejamiento de $R$ a $L$). Sea $Z$ el conjunto alcanzado.
2. La cobertura mínima es $(L \setminus Z) \cup (R \cap Z)$. El independiente máximo es su complemento.

### Dilworth

En un orden parcial de $n$ elementos:

- **Anticadena** = conjunto de elementos dos a dos incomparables.
- **Cadena** = conjunto totalmente ordenado.
- **Dilworth**: tamaño de la **anticadena máxima** $=$ **mínimo de cadenas** que cubren todos los elementos.

Reducción: construimos el grafo bipartito con una arista $i \to j$ por cada relación $i < j$ (**cerradura transitiva**). Entonces

$$\text{cadenas mínimas} = n - \text{emparejamiento máximo}.$$

Con la cobertura mínima de König, la anticadena máxima la obtenemos como los elementos cuyas **dos copias** (la izquierda y la derecha) quedan fuera de la cobertura.

!!! note "Variantes"
    Si las cadenas deben ser caminos **disjuntos en vértices** de un DAG (sin cerradura transitiva), la respuesta es $n - $ emparejamiento. Si pueden **compartir** vértices, usamos la cerradura transitiva.

## Ejemplo resuelto

**Problema.** Un orden parcial de $n$ elementos dado por relaciones $a < b$. Imprima el mínimo de cadenas que lo cubren (igual al tamaño de la anticadena máxima) y una anticadena máxima.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Emparejamiento bipartito (Kuhn) y tres consecuencias:
//  - König: en un grafo bipartito, |cobertura mínima de vértices| = |emparejamiento máximo|, y el conjunto independiente máximo es n - eso.
//  - Hall: hay un emparejamiento que cubre toda la izquierda sii |N(S)| >= |S| para todo S.
//  - Dilworth: en un orden parcial, |cadenas mínimas que cubren| = |anticadena máxima| = n - emparejamiento máximo en el cierre transitivo.
int nl, nr;
vector<vector<int>> g;
vector<int> mate_r, mate_l;
vector<bool> vis;

bool kuhn(int v) {
    for (int u : g[v]) {
        if (vis[u]) continue;
        vis[u] = true;
        if (mate_r[u] == -1 || kuhn(mate_r[u])) { mate_r[u] = v; mate_l[v] = u; return true; }
    }
    return false;
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);                                // un orden parcial de n elementos: m relaciones a < b (se toma la cerradura transitiva)
    vector<vector<bool>> menor(n, vector<bool>(n, false));
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        menor[a - 1][b - 1] = true;
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            if (menor[i][k])
                for (int j = 0; j < n; j++)
                    if (menor[k][j]) menor[i][j] = true;
    nl = nr = n;
    g.assign(n, {});
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (menor[i][j]) g[i].push_back(j);            // grafo bipartito: el lado izquierdo "sale" de i, el derecho "entra" a j
    mate_r.assign(n, -1), mate_l.assign(n, -1);
    int emp = 0;
    for (int v = 0; v < n; v++) {
        vis.assign(n, false);
        if (kuhn(v)) emp++;
    }
    printf("%d\n", n - emp);                               // Dilworth: mínimo de cadenas = tamaño de la anticadena máxima

    // König: cobertura mínima desde el emparejamiento máximo (alcanzables por caminos alternantes desde los libres de la izquierda)
    vector<bool> zl(n, false), zr(n, false);
    queue<int> q;
    for (int v = 0; v < n; v++)
        if (mate_l[v] == -1) zl[v] = true, q.push(v);
    while (!q.empty()) {
        int v = q.front();
        q.pop();
        for (int u : g[v])
            if (!zr[u] && mate_l[v] != u) {
                zr[u] = true;
                if (mate_r[u] != -1 && !zl[mate_r[u]]) zl[mate_r[u]] = true, q.push(mate_r[u]);
            }
    }
    // cobertura = (izquierda NO alcanzada) + (derecha alcanzada); independiente = el complemento
    // La anticadena máxima: elementos i cuyo nodo izquierdo i y cuyo nodo derecho i NO están en la cobertura.
    vector<int> anti;
    for (int i = 0; i < n; i++)
        if (zl[i] && !zr[i]) anti.push_back(i + 1);
    printf("%d\n", (int)anti.size());
    for (size_t i = 0; i < anti.size(); i++) printf("%d%c", anti[i], i + 1 == anti.size() ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra una enumeración de todas las anticadenas en 400 órdenes aleatorios de hasta 8 elementos, verificando que lo impreso sea realmente una anticadena del tamaño correcto.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [School Dance](https://cses.fi/problemset/task/1696) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Teleporters Path](https://cses.fi/problemset/task/1693) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Ball in Berland](https://codeforces.com/problemset/problem/1475/C) | Codeforces 1475C | 1400 | combinatoria, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Coin Grid](https://cses.fi/problemset/task/1709) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Distinct Routes](https://cses.fi/problemset/task/1711) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Secret Santa](https://codeforces.com/problemset/problem/1530/D) | Codeforces 1530D | 1600 | constructivo, flujos, grafos, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Maximize Mex](https://codeforces.com/problemset/problem/1139/E) | Codeforces 1139E | 2400 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Petya and Graph](https://codeforces.com/problemset/problem/1082/G) | Codeforces 1082G | 2400 | flujos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Build String](https://codeforces.com/problemset/problem/237/E) | Codeforces 237E | 2000 | flujos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Double Sort II](https://codeforces.com/problemset/problem/1783/F) | Codeforces 1783F | 2500 | DFS, flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [k-Maximum Subsequence Sum](https://codeforces.com/problemset/problem/280/D) | Codeforces 280D | 2800 | estructuras de datos, flujos, grafos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Best Subsequence](https://codeforces.com/problemset/problem/2026/E) | Codeforces 2026E | 2500 | máscaras de bits, DFS, flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No usar la cerradura transitiva** cuando las cadenas pueden saltar elementos.
- **Confundir cobertura de vértices con cobertura de aristas**: son duales distintos (Gallai).
- **Usar König en grafos no bipartitos**: la igualdad no vale (por ejemplo, un triángulo).
- **Recorrer caminos alternantes sin respetar el sentido** (no emparejadas de $L$ a $R$, emparejadas de $R$ a $L$).
- **Construir mal el testigo de Hall**: el conjunto $S$ es la parte de $L$ en $Z$.
