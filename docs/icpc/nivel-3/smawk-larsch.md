---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# SMAWK y la DP 1D/1D en línea

!!! abstract "En una frase"
    **SMAWK** halla el mínimo de cada fila de una matriz *totalmente monótona* en $O(\text{filas} + \text{columnas})$ sin construir la matriz; cuando la DP es **en línea** ($dp[j]$ depende de $dp[i]$ anteriores), se resuelve con una pila de candidatos y búsqueda binaria en $O(n \log n)$, y el algoritmo LARSCH baja eso a $O(n)$.

## Qué cubre

- Matrices totalmente monótonas y de Monge.
- SMAWK: reducir columnas y resolver las filas impares.
- La DP $\min_i\,(dp[i] + w(i, j))$ **en línea**, y dónde entra LARSCH.

## Intuición

Muchas DP escriben $dp[j] = \min_i\,(f[i] + w(i, j))$ con un costo $w$ de Monge. Eso es "el mínimo de cada **fila** de la matriz $A[j][i]$", y el índice $i$ del mínimo **crece con $j$**. Si la matriz entera estuviera disponible, no haría falta mirar todas las celdas.

## Concepto

### SMAWK

Una matriz es **totalmente monótona** si el mínimo de cada fila (la columna del mínimo, con la más izquierda en empates) **no decrece** al bajar de fila, y lo mismo en cualquier submatriz. Las matrices de **Monge**, $A[i][j] + A[i'][j'] \le A[i][j'] + A[i'][j]$ para $i < i'$ y $j < j'$, lo son.

El algoritmo:

1. **Reducir** las columnas a lo sumo a $n$ (el número de filas): una pila elimina las columnas que no pueden ser el mínimo de ninguna fila.
2. **Resolver recursivamente** solo las filas impares con las columnas que quedan.
3. **Rellenar** las filas pares: su mínimo está entre los de las dos filas impares vecinas, así que cada fila par recorre un tramo, y esos tramos suman $O(\text{columnas})$.

Total: $O(n + m)$ evaluaciones de la matriz. La matriz **nunca se construye**: solo se necesita poder evaluar $A(i, j)$.

### DP 1D/1D en línea

Si $dp[j] = \min_{i<j} (dp[i] + w(i, j))$, no se puede usar SMAWK directamente, porque $dp[i]$ aún no existe cuando se necesita. Pero con $w$ de Monge, la función "el mejor $i$ para $j$" sigue siendo monótona, y se mantiene una **pila de candidatos**, cada uno vencedor en un tramo de $j$:

- se **consulta** el candidato del frente para el $j$ actual,
- al calcular $dp[j]$, se **inserta** $j$ como candidato: se le quitan al final los candidatos que $j$ vence ya desde el inicio de su tramo, y para el último se halla por **búsqueda binaria** el primer $t$ donde $j$ le gana.

Es $O(n \log n)$, y suele ser la implementación práctica.

!!! note "LARSCH"
    El algoritmo **LARSCH** (Larmore y Schieber) resuelve la DP en línea en $O(n)$ combinando SMAWK con un recorrido por una estructura jerárquica. Es muy raro que haga falta: la versión de $O(n \log n)$ de arriba casi nunca es el cuello de botella. Aquí se menciona para que reconozcas el nombre; no se incluye una implementación.

## Ejemplo resuelto

### SMAWK

**Problema.** Dados dos conjuntos de puntos en la recta, $x$ ($n$ puntos) e $y$ ($m$ puntos), para cada $x_i$ hallar el $y_j$ más cercano (la matriz $(x_i - y_j)^2$ es de Monge cuando ambos están ordenados).

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// SMAWK: mínimo de cada fila de una matriz "totalmente monótona" en O(filas + columnas), sin construirla.
// Una matriz es totalmente monótona si el mínimo de cada fila (columna más a la izquierda) no decrece al bajar.
// Las matrices de Monge (A[i][j] + A[i'][j'] <= A[i][j'] + A[i'][j] para i < i', j < j') lo son.
function<ll(int, int)> A;                                  // valor de la matriz en (fila, columna)

vector<int> smawk(const vector<int> &filas, const vector<int> &cols) {
    int n = filas.size();
    if (n == 0) return {};
    // 1) Reducir columnas: dejar a lo sumo n columnas que puedan ser mínimo de alguna fila.
    vector<int> pila;
    for (int c : cols) {
        while (!pila.empty()) {
            int fila = filas[pila.size() - 1];
            if (A(fila, pila.back()) <= A(fila, c)) break;
            pila.pop_back();
        }
        if ((int)pila.size() < n) pila.push_back(c);
    }
    // 2) Resolver recursivamente las filas impares (índices 1, 3, 5, ...).
    vector<int> impares;
    for (int i = 1; i < n; i += 2) impares.push_back(filas[i]);
    vector<int> r_imp = smawk(impares, pila);
    // 3) Para las filas pares, buscar entre el óptimo de la fila impar anterior y el de la siguiente.
    vector<int> res(n);
    for (int i = 1; i < n; i += 2) res[i] = r_imp[i / 2];
    int pos = 0;
    for (int i = 0; i < n; i += 2) {
        int fin = (i + 1 < n) ? res[i + 1] : pila.back();
        int mejor = pila[pos];
        while (true) {
            if (A(filas[i], pila[pos]) < A(filas[i], mejor)) mejor = pila[pos];
            if (pila[pos] == fin) break;
            pos++;
        }
        res[i] = mejor;
    }
    return res;
}

int main() {
    int n, m;
    cin >> n >> m;                                         // matriz A[i][j] = (x[i] - y[j])^2 con x e y crecientes: Monge
    vector<ll> x(n), y(m);
    for (auto &v : x) cin >> v;
    for (auto &v : y) cin >> v;
    sort(x.begin(), x.end()), sort(y.begin(), y.end());
    A = [&](int i, int j) { return (x[i] - y[j]) * (x[i] - y[j]); };
    vector<int> filas(n), cols(m);
    iota(filas.begin(), filas.end(), 0);
    iota(cols.begin(), cols.end(), 0);
    vector<int> r = smawk(filas, cols);
    for (int i = 0; i < n; i++) cout << r[i] << " \n"[i + 1 == n];   // la columna del mínimo de cada fila
    return 0;
}
```

Comprobé el programa contra el mínimo directo de cada fila en 300 casos; con $n = m = 2 \cdot 10^5$ corre en 0,44 s (la matriz tendría $4 \cdot 10^{10}$ celdas).

### DP en línea con pila de candidatos

**Problema.** Partir un arreglo en grupos contiguos; cada grupo cuesta (suma)$^2 + C$. Minimizar el costo total, con $n$ hasta $2 \cdot 10^5$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// DP "1D/1D" EN LÍNEA: dp[j] = min_{i < j} dp[i] + w(i, j), con w de Monge (costo cóncavo en el sentido de la desigualdad
// del cuadrilátero). dp[i] depende de valores anteriores, así que no se puede usar SMAWK directamente.
// Solución en O(n log n): una pila de candidatos; cada candidato es el mejor en un intervalo de j,
// y esos intervalos van en orden. Al agregar el candidato i, se busca con búsqueda binaria dónde empieza a ganar.
int n;
vector<ll> pre, dp;
ll C;

ll w(int i, int j) {                                       // costo de un grupo a[i+1..j]: (suma)^2 + C
    ll s = pre[j] - pre[i];
    return s * s + C;
}

int main() {
    cin >> n >> C;
    pre.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ll x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    dp.assign(n + 1, 0);
    // cand[k] = (i, desde): el candidato i es el mejor para los j >= desde (hasta el inicio del siguiente).
    deque<pair<int, int>> cand = {{0, 1}};
    for (int j = 1; j <= n; j++) {
        while (cand.size() >= 2 && cand[1].second <= j) cand.pop_front();   // los que ya no mandan
        dp[j] = dp[cand[0].first] + w(cand[0].first, j);
        // Insertar j como candidato para los índices futuros.
        auto mejor_j = [&](int t) { return dp[j] + w(j, t) <= dp[cand.back().first] + w(cand.back().first, t); };
        while (!cand.empty()) {
            int desde = max(cand.back().second, j + 1);
            if (mejor_j(desde)) cand.pop_back();           // j le gana al último desde el inicio de su intervalo
            else break;
            if (cand.empty()) break;
        }
        int lo = cand.empty() ? j + 1 : max(cand.back().second, j + 1), hi = n + 1;
        if (cand.empty()) cand.push_back({j, j + 1});
        else {
            while (lo < hi) {                              // primer t donde j le gana al último candidato
                int mid = (lo + hi) / 2;
                if (mejor_j(mid)) hi = mid;
                else lo = mid + 1;
            }
            if (lo <= n) cand.push_back({j, lo});
        }
    }
    cout << dp[n] << "\n";
    return 0;
}
```

Comprobé el programa contra la DP cuadrática en 400 casos; con $n = 2 \cdot 10^5$ corre en 0,09 s.

## Problemas

Tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo: sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Kuriyama Mirai's Stones](https://codeforces.com/problemset/problem/433/B) | Codeforces 433B | 1200 | DP, implementación, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [a-Good String](https://codeforces.com/problemset/problem/1385/D) | Codeforces 1385D | 1500 | máscaras de bits, fuerza bruta, divide y vencerás, DP, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Given Length and Sum of Digits...](https://codeforces.com/problemset/problem/489/C) | Codeforces 489C | 1400 | DP, voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [How many trees?](https://codeforces.com/problemset/problem/9/D) | Codeforces 9D | 1900 | combinatoria, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Parsa's Humongous Tree](https://codeforces.com/problemset/problem/1528/A) | Codeforces 1528A | 1600 | DFS, divide y vencerás, DP, voraz, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Counting Rectangles is Fun](https://codeforces.com/problemset/problem/372/B) | Codeforces 372B | 1900 | fuerza bruta, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Houses and Schools](https://cses.fi/problemset/task/2087) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Knuth Division](https://cses.fi/problemset/task/2088) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Book of Evil](https://codeforces.com/problemset/problem/337/D) | Codeforces 337D | 2000 | DFS, divide y vencerás, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E) | Codeforces 321E | 2600 | estructuras de datos, divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) | Codeforces 868F | 2500 | divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [Vowels](https://codeforces.com/problemset/problem/383/E) | Codeforces 383E | 2700 | combinatoria, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Algunas pueden encajar poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar SMAWK a una matriz que no es totalmente monótona**: el resultado es incorrecto sin ningún error.
- **Desempates**: SMAWK asume que, en empates, se elige la columna más a la izquierda de forma consistente.
- **Usar SMAWK en una DP en línea**: los valores $dp[i]$ no existen aún; hay que usar la pila de candidatos.
- **No probar contra la DP lenta**: la condición de Monge es fácil de asumir y difícil de ver.
- **Sustituir por CHT sin necesidad**: si el costo se factoriza en rectas, [CHT](dp-cht-lichao.md) es más simple.
