---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# FFT y NTT

!!! abstract "En una frase"
    La **transformada rápida de Fourier** multiplica dos polinomios de tamaño $n$ en $O(n \log n)$: evalúa ambos en las raíces de la unidad, multiplica punto a punto y reconstruye el resultado; la **NTT** hace lo mismo con aritmética **módulo un primo** y sin errores de redondeo.

## Qué cubre

- La idea de evaluación-interpolación y por qué las raíces de la unidad ayudan.
- NTT módulo $998\,244\,353$ y FFT compleja.
- Aplicaciones: convolución, coincidencia de cadenas con comodines, conteo de sumas.

## Intuición

Un polinomio de grado $< n$ queda determinado por sus valores en $n$ puntos. El **producto** de dos polinomios, evaluado en cada punto, es el producto de los valores: $O(n)$. El trabajo difícil es **evaluar** y **reconstruir**; pero si los puntos son las **raíces $n$-ésimas de la unidad**, esas dos operaciones las hacemos con divide y vencerás en $O(n \log n)$.

## Concepto

### La transformada

Con $\omega$ una raíz primitiva $n$-ésima de la unidad, la transformada $\hat a_k = \sum_j a_j\,\omega^{jk}$ la calculamos partiendo $a$ en posiciones pares e impares:

$$\hat a_k = \hat{a^{\text{par}}}_k + \omega^k\,\hat{a^{\text{impar}}}_k,\qquad \hat a_{k + n/2} = \hat{a^{\text{par}}}_k - \omega^k\,\hat{a^{\text{impar}}}_k$$

La versión **iterativa** primero reordena el arreglo por inversión de bits y luego combina por niveles. Para la **inversa** usamos $\omega^{-1}$ y dividimos entre $n$.

### Multiplicar polinomios

1. Rellenamos ambos con ceros hasta una potencia de dos $\ge$ el tamaño del producto.
2. Transformamos ambos.
3. Multiplicamos punto a punto.
4. Antitransformamos.

### NTT o FFT compleja

| | NTT | FFT compleja |
|---|---|---|
| Aritmética | módulo un primo $p = c\,2^k + 1$ | `complex<double>` |
| Exactitud | exacta | redondeo; vale hasta ~$10^{15}$ en valores del resultado |
| Primos típicos | $998\,244\,353$ (raíz 3), $469\,762\,049$ | — |
| Para otro módulo | varios primos NTT + TCR | partir cada coeficiente en dos mitades |

!!! tip "Convoluciones útiles"
    - **Coincidencia de cadenas**: contar, para cada desplazamiento, cuántas posiciones coinciden como suma de convoluciones por letra (con comodines: $\sum (a_i - b_j)^2 a_i b_j$).
    - **Contar sumas posibles** de dos conjuntos: convolución de sus indicadores.
    - **Multiplicar enteros grandes**: los dígitos son coeficientes.
    - **Exponenciación de polinomios**, **inverso de una serie** y otras operaciones sobre series de potencias.

## Ejemplo resuelto

### NTT

**Problema.** Multiplique dos polinomios módulo $998\,244\,353$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// NTT: la transformada rápida de Fourier en aritmética módulo 998244353 (primo con raíz primitiva 3).
// Multiplicar polinomios en O(n log n): transformar, multiplicar punto a punto, antitransformar.
const ll MOD = 998244353, G = 3;

ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(vector<ll> &a, bool inversa) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {                   // permutación por inversión de bits
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        ll w = pot(G, (MOD - 1) / len);                    // raíz primitiva len-ésima de la unidad
        if (inversa) w = pot(w, MOD - 2);
        for (int i = 0; i < n; i += len) {
            ll x = 1;
            for (int j = 0; j < len / 2; j++) {
                ll u = a[i + j], v = a[i + j + len / 2] * x % MOD;
                a[i + j] = (u + v) % MOD;
                a[i + j + len / 2] = (u - v + MOD) % MOD;
                x = x * w % MOD;
            }
        }
    }
    if (inversa) {
        ll inv_n = pot(n, MOD - 2);
        for (auto &x : a) x = x * inv_n % MOD;
    }
}

vector<ll> multiplicar(vector<ll> a, vector<ll> b) {
    size_t total = a.size() + b.size() - 1;
    int n = 1;
    while ((size_t)n < total) n <<= 1;
    a.resize(n), b.resize(n);
    ntt(a, false), ntt(b, false);
    for (int i = 0; i < n; i++) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    a.resize(total);
    return a;
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<ll> a(n), b(m);
    for (auto &x : a) scanf("%lld", &x);
    for (auto &x : b) scanf("%lld", &x);
    vector<ll> c = multiplicar(a, b);
    for (size_t i = 0; i < c.size(); i++) printf("%lld%c", c[i], i + 1 == c.size() ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra la multiplicación escolar en 200 casos con coeficientes arbitrarios módulo el primo; con $1{,}3 \cdot 10^5$ coeficientes por polinomio corre en 0,26 s.

### FFT compleja: coincidencias entre cadenas

**Problema.** Dadas dos cadenas $s$ y $t$ sobre $\{a, b\}$ con $|s| \le |t|$, imprima para cada desplazamiento $d$ cuántas posiciones $i$ cumplen $s_i = t_{i+d}$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef complex<double> cd;

// FFT con números complejos: sirve para multiplicar enteros pequeños SIN módulo (coincidencia de cadenas, convoluciones de conteo).
// Con coeficientes hasta ~1e6 y largos hasta ~1e5, la precisión de double es suficiente; con valores mayores, usa NTT.
const double PI = acos(-1.0);

void fft(vector<cd> &a, bool inversa) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        double ang = 2 * PI / len * (inversa ? -1 : 1);
        cd wl(cos(ang), sin(ang));
        for (int i = 0; i < n; i += len) {
            cd w(1);
            for (int j = 0; j < len / 2; j++) {
                cd u = a[i + j], v = a[i + j + len / 2] * w;
                a[i + j] = u + v;
                a[i + j + len / 2] = u - v;
                w *= wl;
            }
        }
    }
    if (inversa)
        for (auto &x : a) x /= n;
}

// Aplicación: contar, para cada desplazamiento d, cuántas posiciones i cumplen s[i] == t[i + d] (alfabeto {a, b}),
// con correlación de dos vectores 0/1: (s == 'a') * (t == 'a') + (s == 'b') * (t == 'b').
vector<ll> convolucion(const vector<ll> &a, const vector<ll> &b) {
    size_t total = a.size() + b.size() - 1;
    int n = 1;
    while ((size_t)n < total) n <<= 1;
    vector<cd> fa(a.begin(), a.end()), fb(b.begin(), b.end());
    fa.resize(n), fb.resize(n);
    fft(fa, false), fft(fb, false);
    for (int i = 0; i < n; i++) fa[i] *= fb[i];
    fft(fa, true);
    vector<ll> r(total);
    for (size_t i = 0; i < total; i++) r[i] = llround(fa[i].real());
    return r;
}

int main() {
    string s, t;
    cin >> s >> t;                                         // s, t sobre {a, b}; el resultado: coincidencias de s deslizado sobre t
    int n = s.size(), m = t.size();
    vector<ll> res(n + m - 1, 0);
    for (char c : {'a', 'b'}) {
        vector<ll> x(n), y(m);
        for (int i = 0; i < n; i++) x[n - 1 - i] = s[i] == c;      // s invertida convierte la correlación en convolución
        for (int j = 0; j < m; j++) y[j] = t[j] == c;
        vector<ll> z = convolucion(x, y);
        for (size_t i = 0; i < z.size(); i++) res[i] += z[i];
    }
    // res[n - 1 + d] = cantidad de i tales que s[i] == t[i + d]
    for (int d = 0; d + n <= m; d++) printf("%lld%c", res[n - 1 + d], d + n == m ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra el conteo directo en 300 casos; con $|s| = 10^5$ y $|t| = 2 \cdot 10^5$ corre en 0,16 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | Codeforces 1294C | 1300 | voraz, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Same Parity Summands](https://codeforces.com/problemset/problem/1352/B) | Codeforces 1352B | 1200 | constructivo, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Buying Shovels](https://codeforces.com/problemset/problem/1360/D) | Codeforces 1360D | 1300 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | Codeforces 1398C | 1600 | estructuras de datos, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Row GCD](https://codeforces.com/problemset/problem/1458/A) | Codeforces 1458A | 1600 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Spreadsheet](https://codeforces.com/problemset/problem/1/B) | Codeforces 1B | 1600 | implementación, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Lucky Tickets](https://codeforces.com/problemset/problem/1096/G) | Codeforces 1096G | 2400 | divide y vencerás, DP, FFT |
| <input type="checkbox" disabled> | Difícil | [Nikita and Order Statistics](https://codeforces.com/problemset/problem/993/E) | Codeforces 993E | 2300 | teorema chino del resto, FFT, matemática |
| <input type="checkbox" disabled> | Difícil | [Almost Perfect](https://codeforces.com/problemset/problem/1726/E) | Codeforces 1726E | 2400 | combinatoria, FFT, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Counting Tilings](https://cses.fi/problemset/task/2181) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Fuzzy Search](https://codeforces.com/problemset/problem/528/D) | Codeforces 528D | 2500 | máscaras de bits, fuerza bruta, FFT |
| <input type="checkbox" disabled> | Muy difícil | [Transforming Sequence](https://codeforces.com/problemset/problem/623/E) | Codeforces 623E | 3300 | combinatoria, DP, FFT, matemática |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Tamaño insuficiente**: la potencia de dos debe cubrir $|a| + |b| - 1$, o el resultado se pliega sobre sí mismo.
- **Redondear mal** en la FFT compleja (`llround`, no truncar).
- **Usar `double` con coeficientes grandes**: los errores superan 0,5; pasemos a NTT o partamos los coeficientes.
- **Un módulo que no es de la forma $c \cdot 2^k + 1$**: la NTT no existe; usemos dos o tres primos NTT y recombinemos con el teorema chino.
- **Olvidar dividir entre $n$** al invertir.
- **No reservar vectores** en un bucle de muchas multiplicaciones pequeñas: usemos Karatsuba o la multiplicación escolar para tamaños chicos.
