---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Exponenciación de matrices y recurrencias lineales

!!! abstract "En una frase"
    Una recurrencia lineal de orden $k$ es una multiplicación por una matriz fija de $k \times k$: elevándola a la $n$ con potencia rápida, calculamos el término $n$ en $O(k^3 \log n)$ aunque $n$ llegue a $10^{18}$.

## Qué cubre

- La matriz de transición y la potencia rápida de matrices.
- Contar caminos de largo exacto $k$ en un grafo.
- El método de Kitamasa ($O(k^2 \log n)$) y **Berlekamp-Massey**, que descubre la recurrencia a partir de los primeros términos.

## Intuición

Fibonacci cumple $F_{n+1} = F_n + F_{n-1}$. Escrito con vectores:

$$\begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} F_n \\ F_{n-1} \end{pmatrix}$$

Aplicar eso $n$ veces es multiplicar por $M^n$, y $M^n$ lo calculamos con potencia rápida igual que $a^n$: $\log n$ multiplicaciones de matrices.

## Concepto

**Matriz de transición.** Para $a_n = c_1 a_{n-1} + \dots + c_k a_{n-k}$, el estado es $(a_n, a_{n-1}, \dots, a_{n-k+1})$ y la matriz tiene $c_1, \dots, c_k$ en la primera fila y unos en la subdiagonal. La aplicamos a vectores columna.

**Caminos en un grafo.** Si $A$ es la matriz de adyacencia (con $A_{ij}$ = número de aristas $i \to j$), entonces $(A^k)_{ij}$ es el **número de caminos de largo exactamente $k$** de $i$ a $j$. Con pesos y el producto $(\min, +)$ en lugar de $(+, \times)$, obtenemos caminos mínimos de $k$ aristas.

**Costos.** Multiplicar dos matrices de $k \times k$ es $O(k^3)$; la potencia, $O(k^3 \log n)$. Con $k \le 50$ y $n \le 10^{18}$ funciona.

### Kitamasa

Para $k$ más grande trabajamos con **polinomios**: $x^n \bmod (x^k - c_1 x^{k-1} - \dots - c_k)$ da coeficientes $r_0, \dots, r_{k-1}$ tales que $a_n = \sum r_i a_i$. La multiplicación de polinomios módulo ese polinomio cuesta $O(k^2)$, y la potencia $O(k^2 \log n)$ (con FFT, $O(k \log k \log n)$).

### Berlekamp-Massey

Si **no conocemos** la recurrencia pero tenemos los primeros $2k$ términos de una secuencia que la cumple (módulo un primo), Berlekamp-Massey devuelve la recurrencia **más corta** en $O(k^2)$. Con eso calculamos el término $n$ con Kitamasa. Es la herramienta de último recurso: calculamos por fuerza bruta (o DP lenta) los primeros 100 o 200 términos y averiguamos la recurrencia.

## Ejemplo resuelto

### Fibonacci y caminos de largo $k$

**Problema.** Imprima $F_n \bmod (10^9 + 7)$ con $n \le 10^{18}$ y, en un grafo dirigido de $v$ vértices, el número de caminos de largo exactamente $k$ del vértice 1 al $v$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef vector<vector<ll>> Mat;
const ll MOD = 1000000007;

Mat mul(const Mat &A, const Mat &B) {
    int n = A.size();
    Mat C(n, vector<ll>(n, 0));
    for (int i = 0; i < n; i++)
        for (int k = 0; k < n; k++) {
            if (A[i][k] == 0) continue;
            for (int j = 0; j < n; j++) C[i][j] = (C[i][j] + A[i][k] * B[k][j]) % MOD;
        }
    return C;
}

Mat potencia(Mat A, ll e) {
    int n = A.size();
    Mat R(n, vector<ll>(n, 0));
    for (int i = 0; i < n; i++) R[i][i] = 1;       // la identidad
    for (; e; e >>= 1, A = mul(A, A))
        if (e & 1) R = mul(R, A);
    return R;
}

int main() {
    // 1) Fibonacci: (F(n+1), F(n)) = M^n (1, 0) con M = [[1,1],[1,0]]
    ll n;
    cin >> n;
    Mat F = potencia({{1, 1}, {1, 0}}, n);
    cout << F[0][1] << "\n";                        // F(n) mod 1e9+7

    // 2) Caminos de largo exacto k entre dos vértices de un grafo dirigido: (A^k)[a][b]
    int v, m;
    ll k;
    cin >> v >> m >> k;
    Mat A(v, vector<ll>(v, 0));
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        A[a - 1][b - 1]++;
    }
    Mat P = potencia(A, k);
    cout << P[0][v - 1] << "\n";                    // caminos de largo k de 1 a v
    return 0;
}
```

Con $n = 10^{18}$ da `209783453`.

### Un término de una recurrencia con Kitamasa

**Problema.** Dada una recurrencia de orden $k$ módulo $998\,244\,353$ y sus $k$ primeros términos, calcule el término $n \le 10^{18}$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef vector<ll> Poly;
const ll MOD = 998244353;

// a[n] = c[0]*a[n-1] + c[1]*a[n-2] + ... + c[k-1]*a[n-k]. Se calcula a[n] con el método de Kitamasa:
// x^n mod (x^k - c[0] x^(k-1) - ... - c[k-1]) da los coeficientes sobre los k primeros términos.
// Costo O(k^2 log n), sin construir matrices de k x k.
int k;
vector<ll> c;

Poly mulmod(const Poly &a, const Poly &b) {
    Poly r(2 * k, 0);
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) r[i + j] = (r[i + j] + a[i] * b[j]) % MOD;
    for (int i = 2 * k - 1; i >= k; i--)           // reducir: x^i = sum c[j] x^(i-1-j)
        for (int j = 0; j < k; j++) r[i - 1 - j] = (r[i - 1 - j] + r[i] * c[j]) % MOD;
    r.resize(k);
    return r;
}

ll termino(const vector<ll> &ini, ll n) {
    if (n < k) return ini[n];
    Poly base(k, 0), res(k, 0);
    res[0] = 1;
    if (k == 1) base[0] = c[0];
    else base[1] = 1;                                // el polinomio x
    for (ll e = n; e; e >>= 1, base = mulmod(base, base))
        if (e & 1) res = mulmod(res, base);
    ll ans = 0;
    for (int i = 0; i < k; i++) ans = (ans + res[i] * ini[i]) % MOD;
    return ans;
}

int main() {
    ll n;
    cin >> k >> n;
    c.resize(k);
    vector<ll> ini(k);
    for (auto &x : c) cin >> x;
    for (auto &x : ini) cin >> x;
    cout << termino(ini, n) << "\n";
    return 0;
}
```

### Descubrir la recurrencia con Berlekamp-Massey

**Problema.** Dados los primeros $N$ términos de una secuencia, imprima los coeficientes de la recurrencia lineal más corta que los genera.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 998244353;

ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Berlekamp-Massey: dados los primeros términos s[0..N-1] de una recurrencia lineal módulo p,
// devuelve el vector c más corto con s[i] = c[0]*s[i-1] + c[1]*s[i-2] + ... (para i >= |c|).
vector<ll> berlekamp_massey(const vector<ll> &s) {
    vector<ll> C = {1}, B = {1};                    // polinomios de conexión, con C[0] = 1
    int L = 0, m = 1;
    ll b = 1;
    for (size_t n = 0; n < s.size(); n++) {
        ll d = 0;                                   // discrepancia: cuánto falla C en predecir s[n]
        for (int i = 0; i <= L; i++) d = (d + C[i] * s[n - i]) % MOD;
        if (d == 0) {
            m++;
            continue;
        }
        vector<ll> T = C;
        ll coef = d * pot(b, MOD - 2) % MOD;
        if (C.size() < B.size() + m) C.resize(B.size() + m, 0);
        for (size_t i = 0; i < B.size(); i++) C[i + m] = ((C[i + m] - coef * B[i]) % MOD + MOD) % MOD;
        if (2 * L <= (int)n) {
            L = n + 1 - L;
            B = T;
            b = d;
            m = 1;
        } else m++;
    }
    C.resize(L + 1);
    vector<ll> c(L);
    for (int i = 1; i <= L; i++) c[i - 1] = (MOD - C[i]) % MOD;
    return c;
}

int main() {
    int n;
    cin >> n;
    vector<ll> s(n);
    for (auto &x : s) cin >> x;
    vector<ll> c = berlekamp_massey(s);
    cout << c.size() << "\n";
    for (ll x : c) cout << x << " ";
    cout << "\n";
    return 0;
}
```

La salida es $L$ y $c_1 \dots c_L$ con $s_i = c_1 s_{i-1} + c_2 s_{i-2} + \dots$. Para estar seguro, entreguemos al menos $2L$ términos (más si queremos comprobar). Verifiqué el programa generando recurrencias aleatorias de orden hasta 5 y comprobando que lo devuelto reproduce todos los términos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Fibonacci Numbers](https://cses.fi/problemset/task/1722) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Throwing Dice](https://cses.fi/problemset/task/1096) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Plant](https://codeforces.com/problemset/problem/185/A) | Codeforces 185A | 1300 | matemática |
| <input type="checkbox" disabled> | Medio | [Graph Paths I](https://cses.fi/problemset/task/1723) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Tetrahedron](https://codeforces.com/problemset/problem/166/E) | Codeforces 166E | 1500 | DP, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | Codeforces 1398C | 1600 | estructuras de datos, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Graph Paths II](https://cses.fi/problemset/task/1724) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Xor-sequences](https://codeforces.com/problemset/problem/691/E) | Codeforces 691E | 1900 | matrices |
| <input type="checkbox" disabled> | Difícil | [Magic Gems](https://codeforces.com/problemset/problem/1117/D) | Codeforces 1117D | 2100 | DP, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Product Oriented Recurrence](https://codeforces.com/problemset/problem/1182/E) | Codeforces 1182E | 2300 | DP, matemática, matrices, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Mahmoud and Ehab and yet another xor task](https://codeforces.com/problemset/problem/959/F) | Codeforces 959F | 2400 | máscaras de bits, DP, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Stranger Trees](https://codeforces.com/problemset/problem/917/D) | Codeforces 917D | 2600 | DP, matemática, matrices, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Olvidar el módulo en cada producto**: los valores crecen sin control.
- **Usar una matriz de $k \times k$ con $k$ grande** ($k = 200$ da $8 \cdot 10^6 \log n$): mejor pasemos a Kitamasa.
- **Ordenar mal el vector de estado**: la primera fila de la matriz debe corresponder a $a_n$ y el vector inicial a $(a_{k-1}, \dots, a_0)$.
- **Dar a Berlekamp-Massey muy pocos términos**: con menos de $2L$ puede devolver una recurrencia falsa.
- **Aplicarlo sin ser un primo el módulo**: Berlekamp-Massey usa inversos; con módulos compuestos puede fallar.
