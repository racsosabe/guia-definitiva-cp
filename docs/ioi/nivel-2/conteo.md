---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "DS4"
---

# Conteo básico: Pascal e inclusión-exclusión

!!! abstract "En una frase"
    Contamos de cuántas formas se puede elegir u ordenar algo, usando solo sumas y productos: con el triángulo de Pascal y el principio de inclusión-exclusión.

## Qué cubre

- Factoriales, permutaciones y combinaciones.
- El coeficiente binomial y el **triángulo de Pascal**.
- Inclusión-exclusión.
- El principio del palomar.

!!! info "Lo que incluye el sílabo de la IOI"
    El sílabo incluye los factoriales, los coeficientes binomiales, la identidad de Pascal, el teorema del binomio, la inclusión-exclusión y el principio del palomar. **No** incluye la división modular, así que la técnica de "factoriales e inversos" no se necesita: está en [Combinatoria con factoriales e inversos](../../icpc/nivel-2/combinatoria.md), fuera del track.

## Concepto

| Idea | Fórmula |
|---|---|
| Ordenar $n$ elementos distintos | $n!$ |
| Elegir $k$ de $n$ sin importar el orden | $\dbinom{n}{k}$ |
| Identidad de Pascal | $\dbinom{n}{k} = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$ |
| Teorema del binomio | $(x + y)^n = \displaystyle\sum_{k=0}^{n} \dbinom{n}{k} x^k y^{n-k}$ |

**Triángulo de Pascal.** La identidad de Pascal se lee así: para elegir $k$ de $n$ elementos, fijamos uno de ellos: o lo elegimos (nos falta elegir $k-1$ de los otros $n-1$) o no lo elegimos (nos falta elegir $k$ de los otros $n-1$). Con eso llenamos una tabla `C[n][k]` usando **solo sumas**, que podemos hacer módulo $p$ sin problema. Cuesta $O(N^2)$ para todos los valores hasta $N$.

**Inclusión-exclusión.** Para contar los elementos que están en **al menos uno** de varios conjuntos $A_1, \dots, A_k$, sumamos los tamaños de uno en uno, restamos las intersecciones de dos en dos, sumamos las de tres en tres, y así sucesivamente:

$$\left|\bigcup_{i} A_i\right| = \sum \lvert A_i \rvert - \sum \lvert A_i \cap A_j \rvert + \sum \lvert A_i \cap A_j \cap A_l \rvert - \cdots$$

Con $k$ conjuntos hay $2^k - 1$ términos, que recorremos con una máscara de bits (ver [DP con máscaras de bits](../nivel-3/dp-bitmask.md)). El signo depende de cuántos conjuntos tiene la máscara: positivo si son impares y negativo si son pares.

**Palomar.** Si metemos más de $k$ objetos en $k$ cajas, alguna caja tiene al menos dos. Parece trivial, pero nos sirve para demostrar que **cierto caso siempre existe**.

## Ejemplo resuelto 1: Pascal

**Problema.** Responda $q$ consultas "$\binom{n}{k} \bmod (10^9 + 7)$", con $n \le 1000$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1'000'000'007;
const int N = 1000;
long long C[N + 1][N + 1];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    for (int n = 0; n <= N; n++) {
        C[n][0] = 1;
        for (int k = 1; k <= n; k++) {
            C[n][k] = (C[n - 1][k - 1] + C[n - 1][k]) % MOD;
        }
    }

    int q;
    cin >> q;
    while (q--) {
        int n, k;
        cin >> n >> k;
        cout << (k < 0 || k > n ? 0 : C[n][k]) << "\n";
    }
    return 0;
}
```

Para `5 2`, el programa imprime `10`; para `10 3`, `120`. Preparación: $O(N^2)$; cada consulta: $O(1)$.

## Ejemplo resuelto 2: inclusión-exclusión

**Problema.** Dados $n$ y $k$ números primos distintos, cuente cuántos enteros entre 1 y $n$ **no** son divisibles por ninguno de ellos. ($k \le 15$)

**Idea.** Contamos los que **sí** son divisibles por al menos un primo con inclusión-exclusión: para cada subconjunto de primos, los números divisibles por **todos** ellos son $\lfloor n / \text{producto} \rfloor$. Al total $n$ le restamos eso.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    ll n;
    int k;
    cin >> n >> k;
    vector<ll> p(k);
    for (ll &x : p) cin >> x;

    ll divisibles = 0;
    for (int mask = 1; mask < (1 << k); mask++) {
        ll prod = 1;
        bool pasa = true;
        for (int i = 0; i < k; i++) {
            if (mask >> i & 1) {
                if (prod > n / p[i]) { pasa = false; break; }   // el producto supera n: aporta 0
                prod *= p[i];
            }
        }
        if (!pasa) continue;
        int bits = __builtin_popcount(mask);
        divisibles += (bits % 2 == 1 ? 1 : -1) * (n / prod);
    }
    cout << n - divisibles << "\n";
    return 0;
}
```

Para `100` y los primos `2 3 5`, el programa imprime `26`. Complejidad: $O(2^k \cdot k)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Pashmak and Flowers](https://codeforces.com/problemset/problem/459/B) | Codeforces 459B | 1300 | combinatoria, implementación, ordenamiento |
| <input type="checkbox" disabled> | Fácil | [Wet Shark and Bishops](https://codeforces.com/problemset/problem/621/B) | Codeforces 621B | 1300 | combinatoria, implementación |
| <input type="checkbox" disabled> | Fácil | [Chocolate](https://codeforces.com/problemset/problem/617/B) | Codeforces 617B | 1300 | combinatoria |
| <input type="checkbox" disabled> | Medio | [Christmas Party](https://cses.fi/problemset/task/1717) | CSES | n/d | desordenamientos; se calcula con una recurrencia que solo usa sumas y productos. |
| <input type="checkbox" disabled> | Medio | [Binary Search](https://codeforces.com/problemset/problem/1436/C) | Codeforces 1436C | 1500 | búsqueda binaria, combinatoria |
| <input type="checkbox" disabled> | Medio | [Two Arrays](https://codeforces.com/problemset/problem/1288/C) | Codeforces 1288C | 1600 | combinatoria, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Number Of Permutations](https://codeforces.com/problemset/problem/1207/D) | Codeforces 1207D | 1800 | combinatoria |
| <input type="checkbox" disabled> | Difícil | [Rescue Nibel!](https://codeforces.com/problemset/problem/1420/D) | Codeforces 1420D | 1800 | combinatoria, estructuras de datos, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Shaass and Lights](https://codeforces.com/problemset/problem/294/C) | Codeforces 294C | 1900 | combinatoria, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Bracket Sequences I](https://cses.fi/problemset/task/2064) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Sky Full of Stars](https://codeforces.com/problemset/problem/997/C) | Codeforces 997C | 2500 | combinatoria, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Clues](https://codeforces.com/problemset/problem/156/D) | Codeforces 156D | 2500 | combinatoria, grafos |

**Para pensar**

- [ ] calcular $\binom{n}{2}$ a mano para entender qué cuenta (pares sin orden) y verificar con la tabla.
- [ ] el segundo ejemplo: cuántos números de 1 a $n$ son coprimos con un conjunto de primos.
- [ ] contar los caminos de la esquina superior izquierda a la inferior derecha de una cuadrícula con obstáculos (es DP; ver [Introducción a DP](dp-intro.md)).

## Errores comunes

- Calcular $n!$ sin módulo y desbordar (a partir de $n = 21$ ya no cabe en `long long`): ten cuidado con el overflow.
- Llenar `C[n][k]` con $k > n$ y leer basura: la tabla solo es válida para $k \le n$.
- En inclusión-exclusión, olvidar el signo alterno o contar el subconjunto vacío.
- Multiplicar los primos del subconjunto y desbordar: por eso cortamos cuando `prod > n / p[i]`.
