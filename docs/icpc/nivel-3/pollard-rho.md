---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Factorización con *Pollard's rho*

!!! abstract "En una frase"
    Para factorizar un número de hasta $10^{18}$ no podemos probar todos los divisores hasta $\sqrt{n}$; con *Pollard's rho* encontramos un factor en unos $O(n^{1/4})$ pasos usando una sucesión pseudoaleatoria que termina en un ciclo.

## Qué cubre

- La paradoja del cumpleaños detrás del método.
- Detección de ciclos de Floyd y el cálculo de `gcd`.
- Factorización completa con Miller-Rabin y rho.

## Intuición

Probar divisores hasta $\sqrt{n}$ cuesta $10^9$ operaciones con $n = 10^{18}$. Pero si $n = p\,q$, existe una forma de **encontrar $p$ sin saber cuál es**: generamos números pseudoaleatorios módulo $n$ y esperamos a que dos coincidan **módulo $p$** (sin coincidir módulo $n$). Entonces su diferencia es múltiplo de $p$, y `gcd(diferencia, n)` revela $p$.

Por la paradoja del cumpleaños, hacen falta unos $\sqrt{p}$ números para que dos coincidan módulo $p$: si $p \le \sqrt{n}$ son unos $n^{1/4}$ pasos.

## Concepto

La sucesión $x_{i+1} = (x_i^2 + c) \bmod n$ es determinista, así que tarde o temprano **se repite** y entra en un ciclo (la forma de la letra griega $\rho$). Módulo $p$ el ciclo es más corto que módulo $n$.

**Floyd.** Avanzamos $x$ un paso y $y$ dos pasos en cada vuelta. Cuando $x \equiv y \pmod p$, `gcd(|x - y|, n)` es un múltiplo de $p$. Si el `gcd` es $n$, ambos factores se cerraron a la vez, y reintentamos con otro $c$.

**Factorización completa.**

1. Quitamos los factores pequeños por división directa.
2. Si $n$ es primo (**Miller-Rabin**), terminamos.
3. Si no, `rho(n)` nos da un divisor $d$; factorizamos $d$ y $n / d$ recursivamente.

Las multiplicaciones modulares las hacemos con `__int128`.

## Ejemplo resuelto

**Problema.** Para cada uno de $q$ números ($< 2^{64}$), imprima su factorización en primos, en orden creciente.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long ull;
typedef unsigned __int128 u128;

ull mulmod(ull a, ull b, ull m) { return (u128)a * b % m; }
ull potmod(ull b, ull e, ull m) {
    ull r = 1;
    for (b %= m; e; e >>= 1, b = mulmod(b, b, m))
        if (e & 1) r = mulmod(r, b, m);
    return r;
}

bool es_primo(ull n) {
    if (n < 2) return false;
    for (ull p : {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37}) {
        if (n % p == 0) return n == p;
    }
    ull d = n - 1;
    int s = 0;
    while (d % 2 == 0) d /= 2, s++;
    for (ull a : {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37}) {
        ull x = potmod(a, d, n);
        if (x == 1 || x == n - 1) continue;
        bool comp = true;
        for (int r = 1; r < s && comp; r++) {
            x = mulmod(x, x, n);
            if (x == n - 1) comp = false;
        }
        if (comp) return false;
    }
    return true;
}

mt19937_64 rng(712367);

// Devuelve un divisor no trivial de n (n compuesto e impar), con el método rho de Pollard (ciclo de Floyd).
// La sucesión x -> x^2 + c (mod n) entra en un ciclo; si en módulo p (un factor) se repite antes que en módulo n,
// gcd(|x - y|, n) revela p.
ull rho(ull n) {
    if (n % 2 == 0) return 2;
    while (true) {
        ull c = rng() % (n - 1) + 1, x = rng() % n, y = x, d = 1;
        auto f = [&](ull v) { return (mulmod(v, v, n) + c) % n; };
        while (d == 1) {
            x = f(x);
            y = f(f(y));                                   // la liebre avanza el doble que la tortuga
            d = __gcd(x > y ? x - y : y - x, n);
        }
        if (d != n) return d;                              // si d == n el ciclo coincidió en todos los factores: otro c
    }
}

void factorizar(ull n, vector<ull> &fs) {
    if (n == 1) return;
    if (es_primo(n)) { fs.push_back(n); return; }
    ull d = rho(n);
    factorizar(d, fs);
    factorizar(n / d, fs);
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        ull n;
        cin >> n;
        vector<ull> fs;
        for (ull p : {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37}) {   // los factores chicos: división directa
            while (n % p == 0) fs.push_back(p), n /= p;
        }
        factorizar(n, fs);
        sort(fs.begin(), fs.end());
        for (size_t i = 0; i < fs.size(); i++) cout << fs[i] << " \n"[i + 1 == fs.size()];
        if (fs.empty()) cout << "1\n";
    }
    return 0;
}
```

Comparé el resultado con la factorización por división directa en los primeros 300 números y en 40 aleatorios de hasta $10^{12}$; para productos de primos grandes (como $10^9 + 7$ por $998\,244\,353$) comprobé que el producto de los factores devueltos reconstruye el número, y que $2^{64} - 59$ y $2^{61} - 1$ salen primos. Cada número tarda una fracción de milisegundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Next Prime](https://cses.fi/problemset/task/3396) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | Codeforces 1294C | 1300 | voraz, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Buying Shovels](https://codeforces.com/problemset/problem/1360/D) | Codeforces 1360D | 1300 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Row GCD](https://codeforces.com/problemset/problem/1458/A) | Codeforces 1458A | 1600 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Orac and LCM](https://codeforces.com/problemset/problem/1349/A) | Codeforces 1349A | 1600 | estructuras de datos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Partitioning the Array](https://codeforces.com/problemset/problem/1920/C) | Codeforces 1920C | 1600 | fuerza bruta, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Ant colony](https://codeforces.com/problemset/problem/474/F) | Codeforces 474F | 2100 | estructuras de datos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Two Divisors](https://codeforces.com/problemset/problem/1366/D) | Codeforces 1366D | 2000 | constructivo, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Football Season](https://codeforces.com/problemset/problem/1244/C) | Codeforces 1244C | 2000 | fuerza bruta, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Kuroni and the Punishment](https://codeforces.com/problemset/problem/1305/F) | Codeforces 1305F | 2500 | matemática, teoría de números, probabilidades <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Power Tower](https://codeforces.com/problemset/problem/906/D) | Codeforces 906D | 2700 | teorema chino del resto, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Two Arithmetic Progressions](https://codeforces.com/problemset/problem/710/D) | Codeforces 710D | 2500 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No probar la primalidad primero**: *rho* sobre un primo no termina (el `gcd` siempre es $n$).
- **`gcd` igual a $n$**: no es un fallo; tenemos que reintentar con otra constante $c$ (o semilla).
- **Multiplicar sin `__int128`** cuando $n > 2^{32}$: se desborda.
- **Números pares**: `rho` no funciona bien con $n$ par; quitemos los factores 2 antes.
- **Usarlo para muchos números pequeños**: para $n \le 10^7$ una criba de menor primo es más rápida y simple.
