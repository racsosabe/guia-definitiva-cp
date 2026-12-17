---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# SMAWK y LARSCH: DP 1D/1D con matrices de Monge

!!! abstract "En una frase"
    Cuando una DP $dp[j] = \min_{i<j}\,(dp[i] + w(i, j))$ tiene un costo $w$ de **Monge**, el mejor $i$ nunca retrocede al avanzar $j$. Con eso, **SMAWK** nos da todos los mínimos por fila en $O(n)$ si la matriz está disponible completa (*offline*), y **LARSCH** lo logra en $O(n)$ cuando los valores se van descubriendo en orden (*en línea*), que es el caso real de una DP.

## Qué cubre

- Matrices de Monge y totalmente monótonas, y por qué dan "argmin que no retrocede".
- SMAWK paso a paso (el caso *offline*).
- Por qué la DP en línea no se puede resolver con SMAWK, y tres formas de resolverla: pila de candidatos con búsqueda binaria ($O(n \log n)$), divide y vencerás ($O(n \log n)$) y **LARSCH** ($O(n)$).

## Intuición

Veamos la DP como una matriz: la fila $j$ es el estado que calculamos y la columna $i$ es de dónde venimos, con $A[j][i] = dp[i] + w(i, j)$. Calcular $dp[j]$ es hallar el **mínimo de la fila $j$**, y que $w$ sea de Monge nos garantiza que la **columna del mínimo no disminuye** al bajar de fila. Es la misma propiedad que usan la [optimización de divide y vencerás](dp-dc-knuth.md) y [Knuth](dp-dc-knuth.md), vista ahora como un problema de matrices.

## Concepto

### Monge y total monotonía

$A$ es de **Monge** si para $i < i'$ y $j < j'$:

$$A[i][j] + A[i'][j'] \le A[i][j'] + A[i'][j]$$

Es **totalmente monótona** si el mínimo de cada fila (columna más a la izquierda en empates) no decrece al bajar, y lo mismo en **cualquier submatriz**. Monge implica total monotonía.

### SMAWK (offline)

Dada la matriz (como una función $A(i, j)$, sin construirla), calculamos el mínimo de cada fila con $O(\text{filas} + \text{columnas})$ evaluaciones:

1. **Reducimos** las columnas a lo sumo a $n$ (el número de filas) con una pila: la columna nueva elimina a las de la cima que ya no pueden ganar en ninguna fila.
2. **Resolvemos recursivamente** solo las filas impares con las columnas que quedan.
3. **Rellenamos** las filas pares: su mínimo está entre los de las dos filas impares vecinas, y esos tramos suman $O(\text{columnas})$ en total.

### El problema de la DP en línea

La DP $dp[j] = \min_{i<j} (dp[i] + w(i, j))$ tiene dos diferencias con SMAWK:

- solo existe el **triángulo inferior** ($i < j$);
- la columna $i$ **no se conoce** hasta que la fila $i$ está terminada, porque $A[j][i]$ usa $dp[i]$.

SMAWK necesita ver la matriz entera desde el principio, así que no aplica. Pero la propiedad de Monge sigue valiendo, y podemos aprovecharla de tres formas.

### Opción 1: pila de candidatos con búsqueda binaria, $O(n \log n)$

Mantenemos una pila de candidatos $i$, cada uno el mejor en un **tramo** de $j$. Al terminar $dp[j]$, lo agregamos como candidato: quitamos de la cima los que $j$ vence desde el inicio de su tramo, y para el último hallamos por **búsqueda binaria** el primer $t$ donde $j$ gana. Es el método más corto y el que casi siempre basta.

### Opción 2: divide y vencerás, $O(n \log n)$

Una versión simplificada de LARSCH (descrita por noshi91). Para una función `resolver(l, r)` con la precondición *las filas $0..l$ están terminadas y la fila $r$ ya fue buscada en las columnas $[0, l]$*:

1. Sea $m$ el punto medio. El argmin de la fila $m$ está entre el de $l$ y el de $r$ (monotonía), así que recorremos ese tramo.
2. `resolver(l, m)` termina las filas $l+1..m$.
3. Ahora la fila $r$ puede mirar también las columnas $l+1..m$, que ya conocemos.
4. `resolver(m, r)`.

Cada nivel de recursión cuesta $O(n)$ y hay $\log n$ niveles.

### Opción 3: LARSCH, $O(n)$

El algoritmo de **Larmore y Schieber** (1991) es "SMAWK hecho en línea". Mantiene la idea de SMAWK (reducir columnas y resolver las filas impares recursivamente), pero **entrelazada** con el orden en que se piden las filas. Pedimos el argmin de las filas **en orden**, y antes de pedir la fila $r$ ya conocemos $dp[0..r]$.

Dos estructuras que se llaman entre sí:

- **Reducir filas** (con $n$ filas). Las filas **pares** $2k$ las resolvemos recorriendo solo las columnas entre el argmin de la fila par anterior y el de la fila impar siguiente (que viene de la recursión). Las filas **impares** las delegamos.
- **Reducir columnas** (con $n$ filas, que son las impares del padre). Cada vez que llega una fila, se vuelven visibles **dos columnas nuevas** ($2k-1$ y $2k$). Aplicamos el paso REDUCE de SMAWK con una **pila**: la columna nueva elimina a la cima si le gana en la fila donde esa cima "manda". Con las columnas que quedan (a lo sumo $n$), se llama a **Reducir filas**.

La profundidad de recursión es $\log n$ y cada nivel hace un trabajo constante amortizado por fila: **$O(n)$ evaluaciones** en total.

!!! note "Qué tan práctico es"
    Medí unas **9 evaluaciones de $f$ por fila**, constantes de $n = 12\,500$ a $n = 400\,000$ (en el ejemplo de abajo). Pero la constante y la recursión con `std::function` hacen que, en la práctica, la pila de candidatos o el divide y vencerás suelan ser igual de rápidos. Entonces, LARSCH conviene cuando **evaluar $w$ es costoso** (cada evaluación pesa más que la estructura) o cuando un problema pide exactamente $O(n)$, por ejemplo junto con el [*aliens trick*](aliens-trick.md).

!!! info "Fuentes"
    LARSCH proviene de Larmore y Schieber, "On-line dynamic programming with applications to the prediction of RNA secondary structure" (*Journal of Algorithms*, 1991). La implementación de abajo sigue la estructura de la versión de noshi91, que aparece también en un fork de KACTL (`content/math/larsch.cpp` en `peon-pasado/kactl`); está escrita de nuevo y probada para esta guía. No lo encontré en el KACTL oficial, en `ecnerwala/cp-book` (solo trae SMAWK) ni en la librería de Nyaan; revisé las listas de archivos, así que puede haber versiones que me hayan escapado.

## Ejemplo resuelto

### SMAWK

**Problema.** Dados dos conjuntos de puntos en la recta, $x$ ($n$ puntos) e $y$ ($m$ puntos), para cada $x_i$ halle el $y_j$ más cercano (la matriz $(x_i - y_j)^2$ es de Monge cuando ambos están ordenados).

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

### DP en línea con pila de candidatos (opción 1)

**Problema.** Parta un arreglo en grupos contiguos; cada grupo cuesta (suma)$^2 + C$. Minimice el costo total, con $n$ hasta $2 \cdot 10^5$.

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

### DP en línea con divide y vencerás (opción 2)

El mismo problema, con la recursión `resolver(l, r)`.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// DP 1D/1D en línea:  dp[i] = min_{k < i} dp[k] + w(k, i),  con w de Monge.
// Es el mínimo de cada FILA i de la matriz A[i][k] = dp[k] + w(k, i), pero la columna k solo se conoce
// cuando la fila k ya está terminada. Versión simplificada de LARSCH: O(n log n) evaluaciones, con divide y vencerás.
//
// solve(l, r):  precondición:  las filas 0..l están terminadas, y la fila r ya fue buscada en las columnas [0, l].
//               postcondición: las filas l+1..r están terminadas.
// Se apoya en que el argmin de cada fila no decrece al bajar de fila (propiedad de Monge).
int n;
ll C;
vector<ll> pre, mini;
vector<int> amin;

ll w(int k, int i) {                                       // costo de que el último grupo sea a[k+1..i]
    ll s = pre[i] - pre[k];
    return s * s + C;
}

void verificar(int i, int k) {                             // mira la celda (i, k): usa mini[k], que ya es definitivo
    ll v = mini[k] + w(k, i);
    if (v < mini[i]) mini[i] = v, amin[i] = k;
}

void solve(int l, int r) {
    if (r - l == 1) return;                                // la fila r ya vio todas sus columnas válidas [0, l]
    int m = (l + r) / 2;
    for (int k = amin[l]; k <= amin[r]; k++) verificar(m, k);   // el óptimo de la fila m cae entre el de l y el de r
    solve(l, m);                                           // termina las filas l+1..m
    for (int k = l + 1; k <= m; k++) verificar(r, k);      // ahora la fila r también puede usar las columnas l+1..m
    solve(m, r);
}

int main() {
    scanf("%d %lld", &n, &C);
    pre.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ll x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    mini.assign(n + 1, (ll)4e18), amin.assign(n + 1, 0);
    mini[0] = 0;                                           // dp[0] = 0
    verificar(n, 0);                                       // la fila n ya vio la columna 0
    solve(0, n);
    printf("%lld\n", mini[n]);
    return 0;
}
```

Comprobé el programa contra la DP cuadrática en 1000 casos y contra la opción 1 en 50 casos medianos; con $n = 2 \cdot 10^5$ corre en 0,06 s.

### DP en línea con LARSCH (opción 3)

El mismo problema, con LARSCH. Las filas se piden en orden con `argmin()`, y entre pedido y pedido se define $dp[r+1]$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// LARSCH (Larmore-Schieber): DP 1D/1D en línea en O(n) evaluaciones de f.
//   dp[t] = min_{k < t} dp[k] + w(k, t)   con w de Monge.
// Filas r = 0..n-1 (la fila r calcula dp[r+1]); la celda f(r, k), con k <= r, es dp[k] + w(k, r+1).
// Se pide el argmin de cada fila EN ORDEN; antes de pedir la fila r, dp[0..r] ya están definidos.
//
// Dos estructuras que se llaman entre sí (estructura tomada del algoritmo de noshi91):
//   ReducirFilas(n):  atiende n filas. Las filas PARES las resuelve recorriendo solo las columnas entre el argmin
//                     de la fila par anterior y el de la impar siguiente. Las filas IMPARES las delega en ReducirColumnas.
//   ReducirColumnas(n): recibe las filas impares como si fueran una matriz más chica de n filas, y a medida que
//                     llegan filas agrega 2 columnas nuevas y descarta con una PILA las columnas que ya no pueden ser
//                     argmin de ninguna fila futura (REDUCE). Después llama a un ReducirFilas sobre las columnas que quedan.
struct ReducirColumnas;

struct ReducirFilas {
    int n, fila = 0, anterior = 0;                         // 'anterior': argmin de la última fila par resuelta
    function<ll(int, int)> f;
    unique_ptr<ReducirColumnas> hijo;                      // atiende las filas impares: 1, 3, 5, ...
    ReducirFilas(int n);
    void poner_f(function<ll(int, int)> g);
    int argmin();
};

struct ReducirColumnas {
    int n, fila = 0;
    function<ll(int, int)> f;
    vector<int> cols;                                      // columnas que sobreviven (pila)
    ReducirFilas sub;                                      // problema sobre las columnas de 'cols'
    ReducirColumnas(int n) : n(n), sub(n) {}
    void poner_f(function<ll(int, int)> g) {
        f = g;
        sub.poner_f([this](int i, int j) { return f(i, cols[j]); });
    }
    int argmin() {
        int i = fila++;
        vector<int> nuevas = (i == 0) ? vector<int>{0} : vector<int>{2 * i - 1, 2 * i};   // columnas que se vuelven visibles
        for (int j : nuevas) {
            // REDUCE: la columna j le gana a la última de la pila si es mejor en la fila donde esa última "manda"
            while ((int)cols.size() != i && f(cols.size() - 1, cols.back()) > f(cols.size() - 1, j)) cols.pop_back();
            if ((int)cols.size() != n) cols.push_back(j);
        }
        return cols[sub.argmin()];
    }
};

ReducirFilas::ReducirFilas(int n) : n(n) {
    if (n / 2 != 0) hijo = make_unique<ReducirColumnas>(n / 2);
}
void ReducirFilas::poner_f(function<ll(int, int)> g) {
    f = g;
    if (hijo) hijo->poner_f([this](int i, int j) { return f(2 * i + 1, j); });   // fila i del hijo = fila 2i+1 de este
}
int ReducirFilas::argmin() {
    int r = fila++;
    if (r % 2 == 0) {                                      // fila par: se mira entre 'anterior' y el argmin de la fila impar siguiente
        int siguiente = (r + 1 == n) ? n - 1 : hijo->argmin();
        int mejor = anterior;
        for (int j = anterior + 1; j <= siguiente; j++)
            if (f(r, mejor) > f(r, j)) mejor = j;
        anterior = siguiente;
        return mejor;
    }
    // fila impar: el hijo ya entregó su argmin sin la columna diagonal; solo falta compararlo con ella
    return f(r, anterior) <= f(r, r) ? anterior : r;
}

int main() {
    int n;
    ll C;
    scanf("%d %lld", &n, &C);
    vector<ll> pre(n + 1, 0), dp(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ll x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    auto f = [&](int r, int k) {                           // fila r (calcula dp[r+1]), columna k <= r
        ll s = pre[r + 1] - pre[k];
        return dp[k] + s * s + C;
    };
    ReducirFilas L(n);
    L.poner_f(f);
    for (int r = 0; r < n; r++) {
        int k = L.argmin();
        dp[r + 1] = f(r, k);
    }
    printf("%lld\n", dp[n]);
    return 0;
}
```

Comprobé el programa contra la DP cuadrática en 1500 casos de hasta 30 elementos y contra la opción 1 en 50 casos medianos y en $n = 2 \cdot 10^5$ (mismo resultado); en ese tamaño corre en 0,07 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | Codeforces 189A | 1300 | fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Bewitching Stargazer](https://codeforces.com/problemset/problem/2053/C) | Codeforces 2053C | 1500 | máscaras de bits, divide y vencerás, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Boredom](https://codeforces.com/problemset/problem/455/A) | Codeforces 455A | 1500 | DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Painting Fence](https://codeforces.com/problemset/problem/448/C) | Codeforces 448C | 1900 | divide y vencerás, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Maximum Sum on Even Positions](https://codeforces.com/problemset/problem/1373/D) | Codeforces 1373D | 1600 | divide y vencerás, DP, voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [How many trees?](https://codeforces.com/problemset/problem/9/D) | Codeforces 9D | 1900 | combinatoria, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Houses and Schools](https://cses.fi/problemset/task/2087) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Knuth Division](https://cses.fi/problemset/task/2088) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Skyline Photo](https://codeforces.com/problemset/problem/1482/E) | Codeforces 1482E | 2100 | estructuras de datos, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E) | Codeforces 321E | 2600 | estructuras de datos, divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) | Codeforces 868F | 2500 | divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [Vowels](https://codeforces.com/problemset/problem/383/E) | Codeforces 383E | 2700 | combinatoria, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar SMAWK a una matriz que no es totalmente monótona**: el resultado es incorrecto sin ningún error.
- **Desempates inconsistentes**: SMAWK y LARSCH asumen que, en empates, se elige siempre la columna más a la izquierda. Usemos `>` estricto al comparar.
- **Usar SMAWK en una DP en línea**: los valores $dp[i]$ no existen aún; usemos una de las tres opciones.
- **Pedir una fila con $dp$ todavía sin definir en LARSCH**: entre dos llamadas a `argmin()` tenemos que fijar $dp[r+1]$.
- **No probar contra la DP lenta**: la condición de Monge es fácil de asumir y difícil de ver.
- **Complicarse sin necesidad**: si el costo se factoriza en rectas, [CHT](dp-cht-lichao.md) es más simple que cualquiera de estas.
