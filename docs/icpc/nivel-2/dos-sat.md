---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# 2-SAT

!!! abstract "En una frase"
    Si cada restricción es "$a$ o $b$" sobre variables booleanas, el problema se convierte en un **grafo de implicaciones**, y tiene solución si y solo si ninguna variable queda en la misma componente fuertemente conexa que su negación.

## Qué cubre

- Modelar cláusulas de dos literales como implicaciones.
- Detectar la insatisfacibilidad con componentes fuertes (SCC).
- Construir una asignación válida.

## Intuición

Decisiones de sí/no con restricciones por **pares**: "si Ana va, Beto no va"; "al menos uno de los dos debe ir". Cada restricción "$a$ o $b$" nos dice: **si $a$ es falso, $b$ tiene que ser verdadero**, y simétricamente. ¿Notamos algo? Eso es un grafo.

## Concepto

Cada variable $x$ genera dos nodos: $x$ y $\lnot x$. La cláusula $(a \lor b)$ añade dos aristas:

$$\lnot a \rightarrow b \qquad \lnot b \rightarrow a$$

Una arista $u \to v$ significa "si $u$ es verdadero, $v$ debe serlo".

- **No hay solución** si $x$ y $\lnot x$ están en la misma componente fuertemente conexa: $x \Rightarrow \lnot x$ y $\lnot x \Rightarrow x$ es contradictorio.
- **Si no ocurre**, hay solución, y la construimos así: calculamos las SCC, las ordenamos topológicamente, y hacemos verdadero el literal cuya componente aparece **más tarde** en el orden topológico ($x$ es verdadero si $\text{comp}[x]$ viene después que $\text{comp}[\lnot x]$).

Con Kosaraju, las componentes se numeran en un orden topológico del grafo original, así que "más tarde" es "número mayor". En total, todo cuesta $O(n + m)$.

**Casos habituales de modelado.**

| Restricción | Cláusulas |
|---|---|
| $a$ o $b$ | $(a \lor b)$ |
| no ambas | $(\lnot a \lor \lnot b)$ |
| $a \Rightarrow b$ | $(\lnot a \lor b)$ |
| $a$ y $b$ iguales | $(\lnot a \lor b),\ (a \lor \lnot b)$ |
| $a$ obligatorio | $(a \lor a)$ |
| a lo sumo uno de $k$ | $O(k^2)$ cláusulas "no ambas" (o prefijos auxiliares) |

## Ejemplo resuelto

**Problema.** $n$ variables y $m$ cláusulas $(a \lor b)$, donde un entero negativo es la variable negada. Diga si hay solución e imprima una asignación (`+i` si la variable $i$ es verdadera, `-i` si es falsa).

```cpp
#include <bits/stdc++.h>
using namespace std;

// Variable i (1..n): nodo 2*(i-1) es "i verdadera", nodo 2*(i-1)+1 es "i falsa".
int n, m;
vector<vector<int>> g, gr;

int nodo(int lit) { return lit > 0 ? 2 * (lit - 1) : 2 * (-lit - 1) + 1; }

int main() {
    cin >> n >> m;
    g.assign(2 * n, {});
    gr.assign(2 * n, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;                        // cláusula (a o b); un negativo es la variable negada
        // (a o b) equivale a (no a -> b) y (no b -> a)
        g[nodo(-a)].push_back(nodo(b));
        g[nodo(-b)].push_back(nodo(a));
        gr[nodo(b)].push_back(nodo(-a));
        gr[nodo(a)].push_back(nodo(-b));
    }

    // Kosaraju iterativo: orden de salida en g, y luego componentes en el grafo inverso.
    int N = 2 * n;
    vector<int> orden, comp(N, -1);
    vector<bool> vis(N, false);
    for (int s = 0; s < N; s++) {
        if (vis[s]) continue;
        vector<pair<int, int>> pila = {{s, 0}};
        vis[s] = true;
        while (!pila.empty()) {
            auto &[u, i] = pila.back();
            if (i < (int)g[u].size()) {
                int v = g[u][i++];
                if (!vis[v]) vis[v] = true, pila.push_back({v, 0});
            } else {
                orden.push_back(u);
                pila.pop_back();
            }
        }
    }
    int c = 0;
    for (int k = N - 1; k >= 0; k--) {
        int s = orden[k];
        if (comp[s] != -1) continue;
        vector<int> pila = {s};
        comp[s] = c;
        while (!pila.empty()) {
            int u = pila.back();
            pila.pop_back();
            for (int v : gr[u])
                if (comp[v] == -1) comp[v] = c, pila.push_back(v);
        }
        c++;                                  // las componentes salen en orden topológico del grafo original
    }

    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) {
            cout << "IMPOSIBLE\n";            // x y no-x se implican mutuamente
            return 0;
        }
    for (int i = 0; i < n; i++)               // x es verdadera si su componente va DESPUÉS que la de no-x
        cout << (comp[2 * i] > comp[2 * i + 1] ? "+" : "-") << (i + 1) << " \n"[i + 1 == n];
    return 0;
}
```

El Kosaraju es **iterativo** para evitar desbordar la pila con $n = 10^5$ variables. Comprobé el programa contra una búsqueda exhaustiva en 500 instancias pequeñas, verificando que cada asignación cumple todas las cláusulas.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [New Year Transportation](https://codeforces.com/problemset/problem/500/A) | Codeforces 500A | 1000 | DFS, grafos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Long Jumps](https://codeforces.com/problemset/problem/1472/C) | Codeforces 1472C | 1100 | DP, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Rumor](https://codeforces.com/problemset/problem/893/C) | Codeforces 893C | 1300 | DFS, grafos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Giant Pizza](https://cses.fi/problemset/task/1684) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | Codeforces 580C | 1500 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Ball in Berland](https://codeforces.com/problemset/problem/1475/C) | Codeforces 1475C | 1400 | combinatoria, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Door Problem](https://codeforces.com/problemset/problem/776/D) | Codeforces 776D | 2000 | 2-SAT, DFS, DSU, grafos |
| <input type="checkbox" disabled> | Difícil | [The Road to Berland is Paved With Good Intentions](https://codeforces.com/problemset/problem/228/E) | Codeforces 228E | 1900 | 2-SAT, DFS, DSU, grafos |
| <input type="checkbox" disabled> | Difícil | [Dijkstra?](https://codeforces.com/problemset/problem/20/C) | Codeforces 20C | 1900 | grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [New Language](https://codeforces.com/problemset/problem/568/C) | Codeforces 568C | 2600 | 2-SAT, voraz |
| <input type="checkbox" disabled> | Muy difícil | [Radio Stations](https://codeforces.com/problemset/problem/1215/F) | Codeforces 1215F | 2700 | 2-SAT |
| <input type="checkbox" disabled> | Muy difícil | [Catowice City](https://codeforces.com/problemset/problem/1239/D) | Codeforces 1239D | 2400 | 2-SAT, DFS, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Olvidar la arista simétrica.** Cada cláusula agrega **dos** aristas; con una sola, la respuesta es incorrecta.
- **Asignar al revés.** Si usamos Tarjan, las componentes salen en orden topológico **inverso**, así que la regla de elegir "la más tardía" se invierte.
- **Cláusulas de un literal.** $(a)$ se escribe $(a \lor a)$.
- **Restricciones con tres literales**: eso es 3-SAT, que es NP-completo; tenemos que reformular el problema.
