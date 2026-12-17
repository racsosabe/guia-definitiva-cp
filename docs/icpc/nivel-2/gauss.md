---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Eliminación gaussiana (reales y módulo $p$)

!!! abstract "En una frase"
    La eliminación gaussiana convierte un sistema de ecuaciones lineales en uno triangular, y de paso entrega el **rango**, el **determinante** y la solución, en $O(n^3)$, sobre reales o módulo un primo.

## Qué cubre

- Resolver $Ax = b$: solución única, ninguna o infinitas.
- Determinante y rango.
- Pivote parcial para reales y módulo primo para contar.

## Intuición

Para resolver el sistema, elegimos una ecuación, la usamos para **eliminar** una incógnita de las demás, y repetimos. Al final queda una incógnita por ecuación (o descubrimos una contradicción $0 = c$).

## Concepto

Trabajamos sobre la matriz aumentada $[A \mid b]$ con tres operaciones: **intercambiar** filas, **multiplicar** una fila por un escalar no nulo y **sumar** un múltiplo de una fila a otra. Ninguna cambia el conjunto de soluciones.

Por cada columna, elegimos un **pivote** (una fila con valor no nulo), la normalizamos y eliminamos esa columna del resto. Si en una columna no hay pivote, la incógnita es **libre**.

- **Rango**: número de pivotes.
- **Incompatible**: una fila queda $0 = c$ con $c \ne 0$.
- **Infinitas soluciones**: compatible y rango $<$ número de incógnitas; las libres pueden valer cualquier cosa. Módulo $p$, hay $p^{\text{libres}}$ soluciones.
- **Determinante**: producto de los pivotes, con cambio de signo por cada intercambio de filas; $0$ si falta un pivote.

**Reales.** Con `double`, elegimos como pivote la fila de **mayor valor absoluto** de la columna (pivote parcial): así evitamos dividir por números casi nulos y reducimos el error. Un valor "cero" lo comparamos con una tolerancia (`1e-9`).

**Módulo un primo $p$.** No hay errores de redondeo: "distinto de cero" es exacto, y la división es multiplicar por el inverso (Fermat). Nos sirve para contar y para **determinantes enteros módulo $p$** (con los que contamos, por ejemplo, árboles de expansión: ver [Kirchhoff](../nivel-3/kirchhoff.md)).

!!! note "Sistemas con XOR"
    Los sistemas sobre $\mathbb{F}_2$ (cada ecuación es un XOR) se resuelven igual con `bitset`: la operación "sumar filas" es un XOR de bits, y cuesta $O(n^3 / 64)$.

## Ejemplo resuelto

**Problema.** Dado un sistema de $n$ ecuaciones con $m$ incógnitas módulo $998\,244\,353$, imprima el rango, el determinante (si es cuadrado) y una solución; o `INCOMPATIBLE`. Además, una versión con reales.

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

// Sistema A x = b módulo un primo. Devuelve el rango; deja la solución en x si existe (variables libres = 0).
// Se devuelve -1 si el sistema es incompatible. det recibe el determinante si A es cuadrada.
int gauss_mod(vector<vector<ll>> a, vector<ll> &x, ll &det) {
    int n = a.size(), m = a[0].size() - 1;          // la última columna es b
    vector<int> donde(m, -1);
    det = 1;
    int fila = 0;
    for (int col = 0; col < m && fila < n; col++) {
        int piv = -1;
        for (int i = fila; i < n; i++)
            if (a[i][col] != 0) { piv = i; break; }
        if (piv == -1) { det = 0; continue; }
        if (piv != fila) { swap(a[piv], a[fila]); det = (MOD - det) % MOD; }   // un intercambio cambia el signo
        det = det * a[fila][col] % MOD;
        ll inv = pot(a[fila][col], MOD - 2);
        for (int j = col; j <= m; j++) a[fila][j] = a[fila][j] * inv % MOD;
        for (int i = 0; i < n; i++)
            if (i != fila && a[i][col] != 0) {
                ll f = a[i][col];
                for (int j = col; j <= m; j++) a[i][j] = ((a[i][j] - f * a[fila][j]) % MOD + MOD) % MOD;
            }
        donde[col] = fila++;
    }
    x.assign(m, 0);
    for (int j = 0; j < m; j++)
        if (donde[j] != -1) x[j] = a[donde[j]][m];
    for (int i = fila; i < n; i++)
        if (a[i][m] != 0) return -1;                // 0 = algo distinto de 0: incompatible
    return fila;
}

// Versión con reales: pivote parcial (el de mayor valor absoluto) para controlar el error.
bool gauss_real(vector<vector<double>> a, vector<double> &x) {
    int n = a.size();                               // sistema cuadrado n x (n+1)
    for (int col = 0; col < n; col++) {
        int piv = col;
        for (int i = col + 1; i < n; i++)
            if (fabs(a[i][col]) > fabs(a[piv][col])) piv = i;
        if (fabs(a[piv][col]) < 1e-9) return false; // singular
        swap(a[piv], a[col]);
        for (int i = 0; i < n; i++)
            if (i != col) {
                double f = a[i][col] / a[col][col];
                for (int j = col; j <= n; j++) a[i][j] -= f * a[col][j];
            }
    }
    x.resize(n);
    for (int i = 0; i < n; i++) x[i] = a[i][n] / a[i][i];
    return true;
}

int main() {
    int n, m;
    cin >> n >> m;                                  // n ecuaciones, m incógnitas
    vector<vector<ll>> a(n, vector<ll>(m + 1));
    for (auto &f : a)
        for (auto &v : f) {
            cin >> v;
            v = ((v % MOD) + MOD) % MOD;
        }
    vector<ll> x;
    ll det;
    int rango = gauss_mod(a, x, det);
    if (rango == -1) {
        cout << "INCOMPATIBLE\n";
        return 0;
    }
    cout << "rango " << rango << "\n";
    if (n == m) cout << "det " << (rango == n ? det : 0) << "\n";
    for (int j = 0; j < m; j++) cout << x[j] << " \n"[j + 1 == m];

    vector<vector<double>> r = {{2, 1, -1, 8}, {-3, -1, 2, -11}, {-2, 1, 2, -3}};
    vector<double> y;
    if (gauss_real(r, y)) printf("%.4f %.4f %.4f\n", y[0], y[1], y[2]);   // 2 3 -1
    return 0;
}
```

La versión modular deja las variables libres en $0$. La de reales usa pivote parcial: para $2x + y - z = 8$, $-3x - y + 2z = -11$, $-2x + y + 2z = -3$ da $(2, 3, -1)$. Comprobé la modular contra el determinante y el rango calculados con fracciones exactas en 400 sistemas pequeños.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Rock and Lever](https://codeforces.com/problemset/problem/1420/B) | Codeforces 1420B | 1200 | máscaras de bits, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [AND 0, Sum Big](https://codeforces.com/problemset/problem/1514/B) | Codeforces 1514B | 1200 | máscaras de bits, combinatoria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Maximal AND](https://codeforces.com/problemset/problem/1669/H) | Codeforces 1669H | 1300 | máscaras de bits, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [System of Linear Equations](https://cses.fi/problemset/task/3154) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Moamen and XOR](https://codeforces.com/problemset/problem/1557/C) | Codeforces 1557C | 1700 | máscaras de bits, combinatoria, DP, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Tetrahedron](https://codeforces.com/problemset/problem/166/E) | Codeforces 166E | 1500 | DP, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Apollo versus Pan](https://codeforces.com/problemset/problem/1466/E) | Codeforces 1466E | 1800 | máscaras de bits, fuerza bruta, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [XOR-convenience (Hard Version)](https://codeforces.com/problemset/problem/2189/C2) | Codeforces 2189C2 | 1800 | máscaras de bits, constructivo, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Binary Wine](https://codeforces.com/problemset/problem/2165/C) | Codeforces 2165C | 2000 | máscaras de bits, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Mahmoud and Ehab and yet another xor task](https://codeforces.com/problemset/problem/959/F) | Codeforces 959F | 2400 | máscaras de bits, DP, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Sasha and Array](https://codeforces.com/problemset/problem/718/C) | Codeforces 718C | 2300 | estructuras de datos, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Xum](https://codeforces.com/problemset/problem/1427/E) | Codeforces 1427E | 2500 | máscaras de bits, constructivo, matemática, matrices, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

Pocos problemas fáciles usan eliminación gaussiana de forma directa; las primeras filas practican álgebra con tablas.

## Errores comunes

- **Elegir el primer valor distinto de cero en reales**: da resultados muy imprecisos; mejor usemos el mayor valor absoluto.
- **Usar `==` para comparar un `double` con cero.**
- **No normalizar los restos negativos** en el caso modular.
- **Confundir "incompatible" con "múltiples soluciones"**: la primera exige una fila $0 = c$ con $c \ne 0$; la segunda, rango menor que el número de incógnitas.
- **Determinante de una matriz grande con reales**: se desborda o pierde precisión; usemos el caso modular si la respuesta es un entero módulo $p$.
