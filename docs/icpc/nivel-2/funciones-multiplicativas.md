---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Funciones multiplicativas, criba lineal y teoremas de Euler y Fermat

!!! abstract "En una frase"
    Una función es **multiplicativa** si $f(nm) = f(n)f(m)$ cuando $\gcd(n, m) = 1$; con una criba lineal calculamos $\varphi$, $\mu$ y el número de divisores de todos los $n \le 10^6$ en $O(n)$.

## Qué cubre

- Funciones multiplicativas: $\varphi$ (Euler), $\mu$ (Möbius), $d$ (cantidad de divisores), $\sigma$ (suma de divisores).
- La criba lineal.
- Teoremas de Fermat y Euler y la inversión de Möbius.

## Intuición

Si conocemos $f$ en las **potencias de primos**, la conocemos en todo $n$: nos basta factorizar. Y como calcular $f(n)$ para **todos** los $n$ hasta $10^6$ con una factorización cada uno sería lento, usamos la criba lineal, que marca cada compuesto **una sola vez**, con su primo más pequeño.

## Concepto

### Las funciones

Si $n = p_1^{e_1} \cdots p_k^{e_k}$:

| Función | Fórmula |
|---|---|
| $\varphi(n)$ = cantidad de $k \le n$ coprimos con $n$ | $n \prod (1 - 1/p_i)$ |
| $d(n)$ = cantidad de divisores | $\prod (e_i + 1)$ |
| $\sigma(n)$ = suma de divisores | $\prod \dfrac{p_i^{e_i + 1} - 1}{p_i - 1}$ |
| $\mu(n)$ (Möbius) | $0$ si algún $e_i > 1$; si no, $(-1)^k$ |

### Criba lineal

Para cada $i$ y cada primo $p \le \text{menor}(i)$ (el primo más pequeño de $i$) marcamos $i \cdot p$, cuyo primo más pequeño es $p$. Cada compuesto se marca exactamente una vez, y en ese momento calculamos $f(i p)$ según si $p$ **divide o no** a $i$:

- si $p \nmid i$: $f(ip) = f(i) f(p)$ (multiplicativa);
- si $p \mid i$: tenemos que usar la fórmula de la potencia (por ejemplo, $\varphi(ip) = \varphi(i)\,p$ y $\mu(ip) = 0$).

### Teoremas

- **Fermat:** si $p$ es primo y $p \nmid a$, $a^{p-1} \equiv 1 \pmod p$. De ahí $a^{-1} \equiv a^{p-2}$.
- **Euler:** si $\gcd(a, m) = 1$, $a^{\varphi(m)} \equiv 1 \pmod m$ (generaliza Fermat).
- **Exponentes grandes:** para $\gcd(a, m) = 1$, $a^{e} \equiv a^{e \bmod \varphi(m)} \pmod m$. Cuando $a$ y $m$ **no** son coprimos y $e \ge \log_2 m$, se cumple $a^e \equiv a^{(e \bmod \varphi(m)) + \varphi(m)} \pmod m$.

### Inversión de Möbius

Como $\sum_{d \mid n} \mu(d) = [n = 1]$, podemos **filtrar los coprimos**:

$$\#\{(a, b) \le N : \gcd(a, b) = 1\} = \sum_{d=1}^{N} \mu(d) \left\lfloor \tfrac{N}{d} \right\rfloor^2$$

## Ejemplo resuelto

### $\varphi$, $\mu$ y $d$ hasta $10^6$

**Problema.** Responda consultas de $\varphi(n)$, $\mu(n)$ y $d(n)$ para $n \le 10^6$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 1000000;
int phi[N + 1], mu[N + 1], divs[N + 1], menor[N + 1];   // menor[i] = primo más pequeño que divide a i
int pot_menor[N + 1];                                  // pot_menor[i] = potencia de ese primo en i (p^e exacta)
vector<int> primos;

// Criba lineal: cada compuesto se marca UNA vez, por su primo más pequeño: O(n).
void criba() {
    phi[1] = mu[1] = divs[1] = 1;
    pot_menor[1] = 1;
    for (int i = 2; i <= N; i++) {
        if (menor[i] == 0) {                            // i es primo
            menor[i] = i;
            primos.push_back(i);
            phi[i] = i - 1, mu[i] = -1, divs[i] = 2, pot_menor[i] = i;
        }
        for (int p : primos) {
            if (p > menor[i] || (long long)i * p > N) break;
            int j = i * p;
            menor[j] = p;
            if (p == menor[i]) {                        // p ya divide a i: se repite el primo
                phi[j] = phi[i] * p;
                mu[j] = 0;
                pot_menor[j] = pot_menor[i] * p;
                divs[j] = divs[i / pot_menor[i]] * (divs[pot_menor[i]] + 1);   // un exponente más en p
            } else {                                    // p es nuevo: f(i*p) = f(i) * f(p)
                phi[j] = phi[i] * (p - 1);
                mu[j] = -mu[i];
                pot_menor[j] = p;
                divs[j] = divs[i] * 2;
            }
        }
    }
}

int main() {
    criba();
    int q;
    cin >> q;
    while (q--) {
        int n;
        cin >> n;
        cout << phi[n] << " " << mu[n] << " " << divs[n] << "\n";
    }
    return 0;
}
```

### Parejas coprimas por Möbius

**Problema.** Cuente parejas $(a, b)$, $1 \le a, b \le N$, con $\gcd(a, b) = 1$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Parejas (a, b) con 1 <= a, b <= N y gcd(a, b) = 1, por inversión de Möbius:
//   cantidad = suma sobre d de mu(d) * (N / d)^2.
int main() {
    int N;
    cin >> N;
    vector<int> mu(N + 1, 1);
    vector<bool> compuesto(N + 1, false);
    for (int p = 2; p <= N; p++) {                      // mu con una criba simple, O(n log log n)
        if (compuesto[p]) continue;
        for (int j = p; j <= N; j += p) {
            if (j > p) compuesto[j] = true;
            mu[j] = -mu[j];
        }
        if ((ll)p * p <= N)
            for (ll j = (ll)p * p; j <= N; j += (ll)p * p) mu[j] = 0;
    }
    ll total = 0;
    for (int d = 1; d <= N; d++) total += (ll)mu[d] * (N / d) * (N / d);
    cout << total << "\n";
    return 0;
}
```

Para $N = 10^6$, el programa responde `607927104783`. Es $\approx \frac{6}{\pi^2} N^2$, como se espera.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Counting Divisors](https://cses.fi/problemset/task/1713) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Arpa’s hard exam and Mehrdad’s naive cheat](https://codeforces.com/problemset/problem/742/A) | Codeforces 742A | 1000 | implementación, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Product of Three Numbers](https://codeforces.com/problemset/problem/1294/C) | Codeforces 1294C | 1300 | voraz, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Sum of Divisors](https://cses.fi/problemset/task/1082) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Divisor Analysis](https://cses.fi/problemset/task/2182) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Prime Multiples](https://cses.fi/problemset/task/2185) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Counting Coprime Pairs](https://cses.fi/problemset/task/2417) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Ant colony](https://codeforces.com/problemset/problem/474/F) | Codeforces 474F | 2100 | estructuras de datos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Two Divisors](https://codeforces.com/problemset/problem/1366/D) | Codeforces 1366D | 2000 | constructivo, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [DZY Loves Fibonacci Numbers](https://codeforces.com/problemset/problem/446/C) | Codeforces 446C | 2400 | estructuras de datos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Kuroni and the Punishment](https://codeforces.com/problemset/problem/1305/F) | Codeforces 1305F | 2500 | matemática, teoría de números, probabilidades <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Prefix Product Sequence](https://codeforces.com/problemset/problem/487/C) | Codeforces 487C | 2300 | constructivo, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar Euler sin coprimalidad**: $a^{\varphi(m)} \equiv 1$ solo si $\gcd(a, m) = 1$.
- **Olvidar el caso $p \mid i$ en la criba lineal**: el producto $f(i) f(p)$ solo vale si son coprimos.
- **Desbordar `int`** al calcular $i \cdot p$ en la criba (usemos `long long` para el producto).
- **Reducir el exponente módulo $p$ en vez de módulo $p - 1$**: la base va módulo $m$ y el exponente módulo $\varphi(m)$.
