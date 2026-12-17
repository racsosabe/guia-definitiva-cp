---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Esperanza, método de la contribución y cadenas de Markov

!!! abstract "En una frase"
    La **esperanza** es lineal: el valor esperado de una suma es la suma de los valores esperados, aunque las partes no sean independientes. Eso nos permite resolver, **sumando contribuciones**, problemas que parecen exigir recorrer todos los casos.

## Qué cubre

- Probabilidad y esperanza: las fórmulas que más se usan.
- Linealidad de la esperanza y el método de la contribución.
- Cadenas de Markov simples: esperanza como sistema de ecuaciones.

## Intuición

"¿Cuántas inversiones tiene en promedio una permutación aleatoria?" No necesitamos las $n!$ permutaciones: cada par de posiciones $(i, j)$ está invertido con probabilidad $1/2$, y hay $\binom{n}{2}$ pares, así que la respuesta es $\binom{n}{2}/2$.

## Concepto

### Esperanza y linealidad

$$E[X] = \sum_x x\,P(X = x), \qquad E[X + Y] = E[X] + E[Y]$$

Esto vale **siempre**, sin independencia. Para una variable indicadora $I$ (vale 1 si ocurre un evento), $E[I] = P(\text{evento})$. Así, contar "cuántas cosas pasan" se reduce a sumar probabilidades.

### Método de la contribución

Para una **suma sobre muchos objetos**, en lugar de enumerar los objetos, nos preguntamos **cuánto aporta cada elemento** a la suma total y sumamos esas aportaciones. Ejemplo: la suma del máximo de **todos** los subconjuntos no vacíos de un conjunto de $n$ números. Ordenados de menor a mayor, el $i$-ésimo ($i$ desde 0) es el máximo de exactamente $2^i$ subconjuntos (los que lo incluyen y usan solo elementos más pequeños). La suma es $\sum_i a_i\, 2^i$.

### Cadenas de Markov

Un proceso que pasa por **estados**, donde la probabilidad de la transición depende solo del estado actual. Si nos piden la **esperanza de pasos hasta llegar a un estado final**, escribimos una ecuación por estado:

$$E_s = 1 + \sum_{t} P(s \to t)\,E_t, \qquad E_{\text{final}} = 0$$

- Si los estados forman un **orden** (el proceso avanza), lo resolvemos hacia atrás, como una DP.
- Si hay **ciclos** (se puede volver atrás), es un sistema lineal: lo resolvemos con [eliminación gaussiana](gauss.md), o con el truco $E_i = a_i + b_i E_0$ cuando solo se puede volver a un estado.

**Ejemplo.** Lanzamientos esperados hasta ver $k$ caras seguidas: si llevamos $i$ caras, un lanzamiento nos sube a $i + 1$ (prob. $1/2$) o nos baja a $0$ (prob. $1/2$). La respuesta es $2^{k+1} - 2$.

!!! note "Módulos"
    Cuando el enunciado pide una probabilidad módulo $p$, escribimos la fracción $a/b$ como $a \cdot b^{-1} \bmod p$ con el inverso modular.

## Ejemplo resuelto

**Problema.** (1) lanzamientos esperados hasta ver $k$ caras seguidas; (2) la suma del máximo de todos los subconjuntos no vacíos de $n$ números, módulo $10^9 + 7$; (3) las inversiones esperadas de una permutación aleatoria de $n$ elementos.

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
    // 1) Esperanza por cadena de Markov: lanzamientos esperados hasta ver k caras seguidas.
    //    E[i] = esperanza desde el estado "llevo i caras seguidas". E[k] = 0.
    //    E[i] = 1 + (E[i+1] + E[0]) / 2   (un lanzamiento: cara sube, sello vuelve a 0)
    //    Se despeja con la forma E[i] = a_i + b_i * E[0] y se resuelve la ecuación en E[0].
    int k;
    cin >> k;
    double a = 0, b = 0;                                  // E[k] = 0 + 0 * E[0]
    for (int i = k - 1; i >= 0; i--) {
        // E[i] = 1 + (a + b E0)/2 + E0/2
        double na = 1 + a / 2, nb = b / 2 + 0.5;
        a = na, b = nb;
    }
    // E[0] = a + b E[0]  =>  E[0] = a / (1 - b)
    printf("%.4f\n", a / (1 - b));                        // = 2^(k+1) - 2

    // 2) Método de la contribución: suma del máximo de TODOS los subconjuntos no vacíos.
    //    El i-ésimo menor (en orden) es el máximo de 2^i subconjuntos (los que lo incluyen y solo usan menores).
    int n;
    cin >> n;
    vector<ll> v(n);
    for (auto &x : v) cin >> x;
    sort(v.begin(), v.end());
    ll suma = 0;
    for (int i = 0; i < n; i++) suma = (suma + v[i] % MOD * pot(2, i)) % MOD;
    cout << suma << "\n";

    // 3) Linealidad de la esperanza: puntos fijos esperados de una permutación al azar = n * (1/n) = 1
    //    y inversiones esperadas = C(n, 2) / 2.
    cout << n * (n - 1) / 4.0 << "\n";
    return 0;
}
```

El primer bloque calcula $E[0]$ despejando $E_i = a_i + b_i E_0$ de atrás hacia adelante y luego resolviendo $E_0 = a_0 + b_0 E_0$. Para $k = 1, 2, 3, 5, 10$ coincide con $2^{k+1} - 2$. La suma de máximos la comprobé contra la enumeración de subconjuntos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Dice Probability](https://cses.fi/problemset/task/1725) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Hexadecimal's Numbers](https://codeforces.com/problemset/problem/9/C) | Codeforces 9C | 1200 | fuerza bruta, implementación, matemática |
| <input type="checkbox" disabled> | Fácil | [Filling Shapes](https://codeforces.com/problemset/problem/1182/A) | Codeforces 1182A | 1000 | DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Moving Robots](https://cses.fi/problemset/task/1726) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Candy Lottery](https://cses.fi/problemset/task/1727) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Random Events](https://codeforces.com/problemset/problem/1461/C) | Codeforces 1461C | 1500 | DP, matemática, probabilidades <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Inversion Probability](https://cses.fi/problemset/task/1728) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Bag of mice](https://codeforces.com/problemset/problem/148/D) | Codeforces 148D | 1800 | DP, juegos, matemática, probabilidades |
| <input type="checkbox" disabled> | Difícil | [Let's Play Osu!](https://codeforces.com/problemset/problem/235/B) | Codeforces 235B | 2000 | DP, matemática, probabilidades |
| <input type="checkbox" disabled> | Muy difícil | [Broken robot](https://codeforces.com/problemset/problem/24/D) | Codeforces 24D | 2400 | DP, matemática, probabilidades <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Inversion Expectation](https://codeforces.com/problemset/problem/1096/F) | Codeforces 1096F | 2300 | DP, matemática, probabilidades <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Vasya and Magic Matrix](https://codeforces.com/problemset/problem/1042/E) | Codeforces 1042E | 2300 | DP, matemática, probabilidades <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Pensar que la linealidad exige independencia**: no la exige; la suma de esperanzas siempre funciona. (El **producto** sí la exige.)
- **Olvidar que $E_{\text{final}} = 0$** al plantear el sistema, o contar mal los pasos (un paso por transición).
- **Dividir con `double` cuando piden módulo**: usemos inversos modulares.
- **Confundir probabilidad con esperanza**: $P$ está entre 0 y 1; $E$ puede ser cualquier número.
