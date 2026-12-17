---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Teorema de Kirchhoff

!!! abstract "En una frase"
    El número de **árboles generadores** de un grafo es el **determinante** de cualquier menor principal de su **matriz laplaciana** $L = D - A$; lo calculamos con eliminación gaussiana en $O(n^3)$.

## Qué cubre

- La matriz laplaciana y el teorema matriz-árbol.
- Multigrafos, lazos y grafos no conexos.
- Fórmulas relacionadas (Cayley) y variantes con pesos.

## Intuición

Contar subgrafos de un tipo especial (los árboles generadores) parece un problema combinatorio. Kirchhoff lo convierte en **álgebra lineal**: el determinante de una matriz que describe los grados y las adyacencias da exactamente esa cantidad. Es el mismo [determinante por Gauss](../nivel-2/gauss.md) que ya vimos.

## Concepto

Para un grafo con $n$ vértices:

- $D$ es la matriz diagonal de **grados**,
- $A$ es la matriz de **adyacencias** (con $A_{ij}$ = número de aristas entre $i$ y $j$),
- $L = D - A$ es la **laplaciana**.

**Teorema.** Si eliminamos una fila y una columna cualquiera (la misma) de $L$, el determinante del resultado es el número de árboles generadores.

- **Multigrafos**: las aristas paralelas suman en $A_{ij}$ y en los grados; cada una cuenta como un árbol distinto.
- **Lazos**: se ignoran.
- **No conexo**: el determinante es 0.
- **Con pesos**: si cada arista tiene un peso, el determinante da la **suma, sobre los árboles, del producto de los pesos**.
- **Módulo un primo**: usamos el determinante con eliminación gaussiana modular (y un cambio de signo por cada intercambio de filas).

**Casos conocidos.**

- Grafo completo $K_n$: $n^{n-2}$ (fórmula de Cayley).
- Ciclo $C_n$: $n$.
- Grafo bipartito completo $K_{a,b}$: $a^{b-1} b^{a-1}$.

!!! tip "Conteo de ciclos eulerianos"
    El teorema **BEST** (Bruijn, Ehrenfest, Smith, Tutte) usa el mismo determinante, aplicado a la laplaciana de un grafo **dirigido**, para contar circuitos eulerianos.

## Ejemplo resuelto

**Problema.** Dado un multigrafo, imprima el número de árboles generadores módulo $998\,244\,353$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Teorema de Kirchhoff (matrix-tree): el número de árboles generadores de un grafo es el determinante de cualquier cofactor
// de su matriz laplaciana L = D - A (grados menos adyacencias). Aquí, módulo un primo, con eliminación gaussiana.
// Multigrafos: A[i][j] cuenta las aristas paralelas.
const ll MOD = 998244353;
ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

ll determinante(vector<vector<ll>> a) {
    int n = a.size();
    ll det = 1;
    for (int c = 0; c < n; c++) {
        int p = -1;
        for (int i = c; i < n; i++)
            if (a[i][c] != 0) { p = i; break; }
        if (p == -1) return 0;
        if (p != c) swap(a[p], a[c]), det = (MOD - det) % MOD;
        det = det * a[c][c] % MOD;
        ll inv = pot(a[c][c], MOD - 2);
        for (int i = c + 1; i < n; i++) {
            ll f = a[i][c] * inv % MOD;
            if (f == 0) continue;
            for (int j = c; j < n; j++) a[i][j] = ((a[i][j] - f * a[c][j]) % MOD + MOD) % MOD;
        }
    }
    return det;
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<vector<ll>> L(n, vector<ll>(n, 0));
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        a--, b--;
        if (a == b) continue;                              // los lazos no afectan a los árboles generadores
        L[a][a]++, L[b][b]++;
        L[a][b]--, L[b][a]--;
    }
    vector<vector<ll>> M(n - 1, vector<ll>(n - 1));        // se elimina la última fila y columna
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1; j++) M[i][j] = (L[i][j] % MOD + MOD) % MOD;
    printf("%lld\n", n == 1 ? 1LL : determinante(M));
    return 0;
}
```

Comprobé el programa contra el conteo de subconjuntos de $n - 1$ aristas que forman un árbol, en 300 multigrafos pequeños con lazos, y contra la fórmula de Cayley para $K_n$ con $n$ de 2 a 7. Con $n = 400$ y 3000 aristas corre en una fracción de segundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Counting Permutations](https://cses.fi/problemset/task/1075) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Ball in Berland](https://codeforces.com/problemset/problem/1475/C) | Codeforces 1475C | 1400 | combinatoria, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Cyclic Permutations ](https://codeforces.com/problemset/problem/1391/C) | Codeforces 1391C | 1500 | combinatoria, DP, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Quantity of Strings](https://codeforces.com/problemset/problem/150/B) | Codeforces 150B | 1600 | combinatoria, DFS, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Directed Roads](https://codeforces.com/problemset/problem/711/D) | Codeforces 711D | 1900 | combinatoria, DFS, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Triangles](https://codeforces.com/problemset/problem/229/C) | Codeforces 229C | 1900 | combinatoria, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Height All the Same](https://codeforces.com/problemset/problem/1332/E) | Codeforces 1332E | 2100 | combinatoria, constructivo, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [She knows...](https://codeforces.com/problemset/problem/2092/E) | Codeforces 2092E | 2100 | combinatoria, constructivo, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Omkar and Forest](https://codeforces.com/problemset/problem/1536/E) | Codeforces 1536E | 2300 | combinatoria, grafos, matemática, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Clues](https://codeforces.com/problemset/problem/156/D) | Codeforces 156D | 2500 | combinatoria, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Stranger Trees](https://codeforces.com/problemset/problem/917/D) | Codeforces 917D | 2600 | DP, matemática, matrices, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Lust](https://codeforces.com/problemset/problem/891/E) | Codeforces 891E | 3000 | combinatoria, matemática, matrices <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No eliminar una fila y columna**: la laplaciana es singular (su determinante es siempre 0).
- **Contar lazos** en los grados: rompen la fórmula.
- **Olvidar el signo** al intercambiar filas en el determinante.
- **Módulo no primo**: la eliminación con inversos no funciona; mejor usemos el algoritmo tipo MCD (Euclides sobre filas).
- **Grafos con $n$ grande y aristas densas**: $O(n^3)$ limita a $n \approx 500$ en un segundo.
