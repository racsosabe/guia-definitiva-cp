---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "Fuera del sílabo"
---

# MCD extendido y test de primalidad (Miller-Rabin)

!!! abstract "En una frase"
    Con el algoritmo de Euclides extendido encontramos $x, y$ con $ax + by = \gcd(a, b)$ (y con eso, inversos modulares con módulo cualquiera); con Miller-Rabin decidimos si un número de hasta $10^{18}$ es primo en una fracción de milisegundo.

## Qué cubre

- Euclides extendido y ecuaciones diofánticas lineales.
- Inverso modular cuando el módulo **no** es primo.
- Miller-Rabin determinista para $n < 2^{64}$.

## Intuición

La criba de Eratóstenes y la prueba por $\sqrt{n}$ de [Divisibilidad](divisibilidad.md) no alcanzan en dos situaciones:

- Tenemos que resolver $ax + by = c$ o dividir módulo un número compuesto: necesitamos los coeficientes de Bézout.
- Te dan un número de $10^{18}$ y debes saber si es primo: $\sqrt{n} = 10^9$ es demasiado.

## Concepto

### Euclides extendido

Euclides calcula $\gcd(a, b) = \gcd(b, a \bmod b)$. Si ya tenemos $x_1, y_1$ con $b x_1 + (a \bmod b) y_1 = g$, como $a \bmod b = a - \lfloor a/b \rfloor b$:

$$a \cdot y_1 + b \cdot \left(x_1 - \left\lfloor \tfrac{a}{b} \right\rfloor y_1\right) = g$$

así que $x = y_1$ e $y = x_1 - \lfloor a/b \rfloor y_1$. El caso base es $b = 0$: $x = 1,\; y = 0$.

**Ecuación diofántica $ax + by = c$.** Tiene solución si y solo si $g = \gcd(a, b)$ divide a $c$. Entonces $(x_0 c/g,\; y_0 c/g)$ es una solución, y **todas** son $(x + k\,b/g,\; y - k\,a/g)$ para cualquier entero $k$.

**Inverso modular.** $a^{-1} \bmod m$ existe si y solo si $\gcd(a, m) = 1$; en ese caso es el $x$ de $ax + my = 1$. A diferencia de Fermat, **no exige que $m$ sea primo**.

### Miller-Rabin

Si $n$ es primo y $n - 1 = d \cdot 2^s$ con $d$ impar, para cualquier base $a$ coprima con $n$ ocurre una de dos cosas: $a^d \equiv 1 \pmod n$, o $a^{d \cdot 2^r} \equiv -1 \pmod n$ para algún $0 \le r < s$. Si **ninguna** ocurre, $n$ es compuesto con certeza (*a* es un "testigo").

Con las **12 primeras bases primas** ($2, 3, \dots, 37$) el test es **determinista para todo $n < 2^{64}$**. Cada base cuesta $O(\log n)$ multiplicaciones modulares; con `__int128` evitamos el overflow.

!!! note "Por qué hace falta más de una base"
    Notemos que existen compuestos que parecen primos para una base concreta (por ejemplo, 561 y 1105 son *pseudoprimos de Fermat*). Pero con varias bases fijas se ha demostrado que ninguno sobrevive por debajo de $2^{64}$.

## Ejemplo resuelto

### Euclides extendido, diofántica e inverso

**Problema.** Resuelva $ax + by = c$ en enteros, o diga que no hay solución, y calcule inversos módulo 10.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Devuelve g = gcd(a, b) y deja en x, y números con a*x + b*y = g.
ll gcd_ext(ll a, ll b, ll &x, ll &y) {
    if (b == 0) {
        x = 1, y = 0;
        return a;
    }
    ll x1, y1;
    ll g = gcd_ext(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}

// Inverso de a módulo m (m no tiene que ser primo); -1 si no existe.
ll inverso(ll a, ll m) {
    ll x, y;
    ll g = gcd_ext(((a % m) + m) % m, m, x, y);
    if (g != 1) return -1;
    return ((x % m) + m) % m;
}

int main() {
    ll a, b, c;
    cin >> a >> b >> c;                   // resolver a*x + b*y = c en enteros
    ll x, y;
    ll g = gcd_ext(a, b, x, y);
    if (c % g != 0) {
        cout << "SIN SOLUCION\n";
    } else {
        x *= c / g, y *= c / g;           // una solución particular
        cout << x << " " << y << "\n";
        // Todas son (x + k*b/g, y - k*a/g) para cualquier entero k.
    }
    cout << inverso(3, 10) << " " << inverso(4, 10) << "\n";   // 7 y -1
    return 0;
}
```

### Miller-Rabin

**Problema.** Para cada uno de $q$ números ($< 2^{64}$), diga si es primo.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long ull;

ull mulmod(ull a, ull b, ull m) { return (unsigned __int128)a * b % m; }

ull potmod(ull b, ull e, ull m) {
    ull r = 1;
    b %= m;
    for (; e; e >>= 1, b = mulmod(b, b, m))
        if (e & 1) r = mulmod(r, b, m);
    return r;
}

// Miller-Rabin determinista para todo n < 2^64 con estas 12 bases.
bool es_primo(ull n) {
    if (n < 2) return false;
    for (ull p : {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37}) {
        if (n % p == 0) return n == p;
    }
    ull d = n - 1;
    int s = 0;
    while (d % 2 == 0) d /= 2, s++;                  // n - 1 = d * 2^s con d impar
    for (ull a : {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37}) {
        ull x = potmod(a, d, n);
        if (x == 1 || x == n - 1) continue;
        bool compuesto = true;
        for (int r = 1; r < s && compuesto; r++) {
            x = mulmod(x, x, n);
            if (x == n - 1) compuesto = false;
        }
        if (compuesto) return false;
    }
    return true;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        ull n;
        cin >> n;
        cout << (es_primo(n) ? "primo" : "compuesto") << "\n";
    }
    return 0;
}
```

Probé el programa contra una prueba por división en los primeros 3000 enteros, contra los pseudoprimos de Carmichael 561, 1105, 1729, 2465, 2821 y 6601, y con primos grandes como $2^{61} - 1$ y $2^{64} - 59$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Game with Integers](https://codeforces.com/problemset/problem/1899/A) | Codeforces 1899A | 800 | juegos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Odd Divisor](https://codeforces.com/problemset/problem/1475/A) | Codeforces 1475A | 900 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Design Tutorial: Learn from Math](https://codeforces.com/problemset/problem/472/A) | Codeforces 472A | 800 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Common Divisors](https://cses.fi/problemset/task/1081) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | Codeforces 1294C | 1300 | voraz, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Buying Shovels](https://codeforces.com/problemset/problem/1360/D) | Codeforces 1360D | 1300 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Counting Coprime Pairs](https://cses.fi/problemset/task/2417) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Next Prime](https://cses.fi/problemset/task/3396) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Another Problem About Dividing Numbers](https://codeforces.com/problemset/problem/1538/D) | Codeforces 1538D | 1700 | constructivo, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Ant colony](https://codeforces.com/problemset/problem/474/F) | Codeforces 474F | 2100 | estructuras de datos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The Number of Pairs](https://codeforces.com/problemset/problem/1499/D) | Codeforces 1499D | 2100 | DP, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Reverse Card (Hard Version)](https://codeforces.com/problemset/problem/1967/B2) | Codeforces 1967B2 | 2200 | fuerza bruta, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Desbordar al multiplicar módulo $n$ grande.** Con $n$ cerca de $10^{18}$, `a * b` no cabe en 64 bits: usemos `__int128` (como `mulmod`).
- **No ajustar el signo del inverso.** `x` puede salir negativo: normalicemos con `((x % m) + m) % m`.
- **Usar Fermat para el inverso con módulo compuesto.** Solo vale si el módulo es primo.
- **Miller-Rabin con bases insuficientes.** Con menos de las 12 bases listadas no hay garantía para $n$ de 64 bits; con las 7 bases $\{2, 325, 9375, 28178, 450775, 9780504, 1795265022\}$ también se cumple, pero requiere reducir cada base módulo $n$.
- **Olvidar los casos pequeños**: el programa revisa divisibilidad por las bases antes de la prueba; sin eso, $n = 2, 3, 5, \dots$ fallan.
