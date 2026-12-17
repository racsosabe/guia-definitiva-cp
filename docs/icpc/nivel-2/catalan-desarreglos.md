---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Números de Catalán y desarreglos

!!! abstract "En una frase"
    Los **números de Catalán** cuentan estructuras como las secuencias de paréntesis balanceadas y los caminos que no cruzan una diagonal; los **desarreglos** cuentan las permutaciones sin puntos fijos. Ambos tienen fórmulas cerradas y recurrencias sencillas.

## Qué cubre

- Catalán: definición, fórmula, recurrencia y los problemas que cuenta.
- El **principio de reflexión** para caminos que no cruzan una línea.
- Desarreglos: recurrencia y fórmula por inclusión-exclusión.

## Intuición

Ciertos conteos aparecen una y otra vez con los mismos números: $1, 1, 2, 5, 14, 42, 132, \dots$ Son los de Catalán, y nos conviene **reconocer** el patrón en lugar de deducirlo cada vez.

## Concepto

### Catalán

$$C_n = \frac{1}{n+1}\binom{2n}{n} = \binom{2n}{n} - \binom{2n}{n+1}, \qquad C_0 = 1,\quad C_{n+1} = \sum_{i=0}^{n} C_i\, C_{n-i}$$

Cuenta, entre otras cosas:

- secuencias de $n$ pares de paréntesis **balanceadas**;
- caminos de $(0, 0)$ a $(n, n)$ con pasos a la derecha y hacia arriba que **no pasan** por encima de la diagonal;
- árboles binarios con $n$ nodos;
- triangulaciones de un polígono convexo de $n + 2$ lados;
- formas de multiplicar $n + 1$ matrices con paréntesis.

Notemos que la recurrencia $C_{n+1} = \sum C_i C_{n-i}$ es la señal: "una estructura se parte en una parte izquierda y una derecha independientes".

### Principio de reflexión

Caminos de $(0,0)$ a $(a, b)$ con $b \le a$ que **no cruzan** la diagonal: restamos los caminos "malos", que se biyectan, **reflejando** el tramo hasta el primer contacto, con caminos que terminan en el punto reflejado:

$$\binom{a+b}{b} - \binom{a+b}{b-1}$$

Con esto, para $a = b = n$ obtenemos $\binom{2n}{n} - \binom{2n}{n-1}$, el Catalán.

### Desarreglos

$D_n$ es la cantidad de permutaciones de $n$ elementos **sin ningún punto fijo** ($p_i \ne i$ para todo $i$):

$$D_n = (n-1)(D_{n-1} + D_{n-2}), \qquad D_0 = 1,\; D_1 = 0, \qquad D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}$$

La segunda forma es **inclusión-exclusión** sobre el conjunto de puntos fijos. Valores: $1, 0, 1, 2, 9, 44, 265, \dots$ La proporción $D_n / n!$ converge a $1/e \approx 0{,}368$.

## Ejemplo resuelto

**Problema.** Para un $n \le 10^6$, imprima (módulo $10^9 + 7$) $C_n$, $D_n$ y el número de caminos de $(0, 0)$ a $(n, \lfloor n/2 \rfloor)$ que no cruzan la diagonal.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 1000000007;

ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

int main() {
    int N = 2000000;
    vector<ll> fact(N + 1), inv(N + 1);
    fact[0] = 1;
    for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[N] = pot(fact[N], MOD - 2);
    for (int i = N; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto C = [&](int n, int k) { return k < 0 || k > n ? 0 : fact[n] * inv[k] % MOD * inv[n - k] % MOD; };

    int n;
    cin >> n;
    // Catalan(n) = C(2n, n) / (n + 1) = C(2n, n) - C(2n, n + 1)
    ll catalan = (C(2 * n, n) - C(2 * n, n + 1) + MOD) % MOD;
    cout << catalan << "\n";                              // secuencias de paréntesis balanceadas con n pares

    // Desarreglos: permutaciones sin puntos fijos. D(n) = (n - 1) (D(n-1) + D(n-2))
    vector<ll> D(n + 2);
    D[0] = 1, D[1] = 0;
    for (int i = 2; i <= n; i++) D[i] = (ll)(i - 1) * ((D[i - 1] + D[i - 2]) % MOD) % MOD;
    cout << D[n] << "\n";

    // Caminos monótonos de (0,0) a (a,b) que no cruzan la diagonal: por reflexión, C(a+b, b) - C(a+b, b-1) con b <= a
    int a = n, b = n / 2;
    cout << (C(a + b, b) - C(a + b, b - 1) + MOD) % MOD << "\n";
    return 0;
}
```

Precalculamos los factoriales y sus inversos una vez; cada binomial es $O(1)$. Verifiqué los primeros términos de $C_n$ y $D_n$ enumerando por fuerza bruta todas las secuencias de paréntesis y todas las permutaciones hasta $n = 6$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Binomial Coefficients, Kind Of](https://codeforces.com/problemset/problem/2025/B) | Codeforces 2025B | 1100 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Non-Descending Arrays](https://codeforces.com/problemset/problem/2144/C) | Codeforces 2144C | 1300 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Raspberries](https://codeforces.com/problemset/problem/1883/C) | Codeforces 1883C | 1000 | DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Bracket Sequences I](https://cses.fi/problemset/task/2064) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Christmas Party](https://cses.fi/problemset/task/1717) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [How Does the Rook Move?](https://codeforces.com/problemset/problem/1957/C) | Codeforces 1957C | 1600 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Bracket Sequences II](https://cses.fi/problemset/task/2187) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Count The Blocks](https://codeforces.com/problemset/problem/1327/E) | Codeforces 1327E | 1800 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Intriguing Obsession](https://codeforces.com/problemset/problem/869/C) | Codeforces 869C | 1800 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Another Filling the Grid](https://codeforces.com/problemset/problem/1228/E) | Codeforces 1228E | 2300 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Team Work](https://codeforces.com/problemset/problem/932/E) | Codeforces 932E | 2400 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Distance to Different](https://codeforces.com/problemset/problem/1989/E) | Codeforces 1989E | 2300 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Dividir por $n + 1$ con un módulo mal elegido**: mejor usemos el inverso modular, o la forma $\binom{2n}{n} - \binom{2n}{n+1}$, que no divide.
- **Confundir "balanceado" con "no negativo en cada prefijo"**: son lo mismo, pero tenemos que exigir también que el total sea 0.
- **Aplicar el principio de reflexión cuando la frontera no es una recta** simple: la fórmula cambia.
- **$D_n$ con módulo y resta**: tenemos que normalizar sumas y restas con `+ MOD`.
