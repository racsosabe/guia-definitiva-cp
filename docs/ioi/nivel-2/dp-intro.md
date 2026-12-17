---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL2"
---

# Introducción a la programación dinámica

!!! abstract "En una frase"
    Resolvemos un problema grande guardando las respuestas de problemas más pequeños, para no recalcularlas.

## Intuición

Calcular los números de Fibonacci con la definición recursiva repite miles de veces los mismos cálculos. ¿Y si guardamos cada resultado la primera vez que lo calculamos? Entonces cada valor se calcula una sola vez.

## Concepto

Para resolver un problema con DP, seguimos estos pasos:

1. **Definir el estado.** Escribimos en palabras qué significa `dp[i]`.
2. **Definir la transición.** ¿Cómo se calcula `dp[i]` a partir de estados más pequeños?
3. **Definir los casos base.** Los valores que no dependen de otros.
4. **Definir el orden de cálculo** y **dónde está la respuesta**.

!!! tip "El truco para empezar"
    Antes de escribir código, completemos la frase: "`dp[i]` es la cantidad de … cuando … ". Si no podemos completarla, todavía no tenemos el estado.

## Ejemplo resuelto

**Problema.** ¿De cuántas formas se puede obtener la suma $n$ lanzando un dado (valores 1 a 6) las veces que haga falta? El resultado se da módulo $10^9 + 7$. ($n \le 10^6$)

- **Estado:** `dp[i]` = número de formas de obtener suma $i$.
- **Transición:** si la última tirada fue $k$ (1 a 6), entonces `dp[i] = dp[i-1] + dp[i-2] + … + dp[i-6]`.
- **Caso base:** `dp[0] = 1` (la suma 0 se logra sin tirar nada).
- **Respuesta:** `dp[n]`.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const int MOD = 1'000'000'007;
    int n;
    cin >> n;
    vector<int> dp(n + 1, 0);
    dp[0] = 1;
    for (int i = 1; i <= n; i++) {
        for (int k = 1; k <= 6 && k <= i; k++) {
            dp[i] += dp[i - k];
            if (dp[i] >= MOD) dp[i] -= MOD;
        }
    }
    cout << dp[n] << "\n";
    return 0;
}
```

Complejidad: $O(6n)$.

## Otro ejemplo: cambio mínimo de monedas

Con monedas de valores $c_1 \dots c_m$, ¿cuántas monedas mínimas hacen falta para sumar $x$?

- **Estado:** `dp[s]` = mínimo de monedas para sumar $s$ (infinito si no se puede).
- **Transición:** `dp[s] = 1 + min(dp[s - c])` para cada moneda $c \le s$.
- **Base:** `dp[0] = 0`.

```cpp
const int INF = 1e9;
vector<int> dp(x + 1, INF);
dp[0] = 0;
for (int s = 1; s <= x; s++)
    for (int c : coins)
        if (c <= s && dp[s - c] != INF)
            dp[s] = min(dp[s], dp[s - c] + 1);
// respuesta: dp[x] == INF ? -1 : dp[x]
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Dice Combinations](https://cses.fi/problemset/task/1633) | CSES | n/d | el ejemplo de arriba. |
| <input type="checkbox" disabled> | Fácil | [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | Codeforces 189A | 1300 | fuerza bruta, DP |
| <input type="checkbox" disabled> | Fácil | [WOW Factor](https://codeforces.com/problemset/problem/1178/B) | Codeforces 1178B | 1300 | DP, strings |
| <input type="checkbox" disabled> | Medio | [Minimizing Coins](https://cses.fi/problemset/task/1634) | CSES | n/d | el segundo ejemplo. |
| <input type="checkbox" disabled> | Medio | [Boredom](https://codeforces.com/problemset/problem/455/A) | Codeforces 455A | 1500 | DP |
| <input type="checkbox" disabled> | Medio | [Remove One Element](https://codeforces.com/problemset/problem/1272/D) | Codeforces 1272D | 1500 | fuerza bruta, DP |
| <input type="checkbox" disabled> | Difícil | [Edit Distance](https://cses.fi/problemset/task/1639) | CSES | n/d | DP con dos índices. |
| <input type="checkbox" disabled> | Difícil | [Magic Numbers](https://codeforces.com/problemset/problem/628/D) | Codeforces 628D | 2200 | DP |
| <input type="checkbox" disabled> | Difícil | [Round Subset](https://codeforces.com/problemset/problem/837/D) | Codeforces 837D | 2100 | DP, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Group Projects](https://codeforces.com/problemset/problem/626/F) | Codeforces 626F | 2400 | DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Rectangle Painting 1](https://codeforces.com/problemset/problem/1198/D) | Codeforces 1198D | 2300 | DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Appending Permutations (Easy Version)](https://codeforces.com/problemset/problem/2124/F1) | Codeforces 2124F1 | 2300 | combinatoria, DP <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- **No definir el estado con palabras.** Es la causa más frecuente de DP incorrecta.
- **Olvidar el módulo** en cada suma, o restarlo mal (en el ejemplo restamos `MOD` para no pasarnos).
- **Casos base mal inicializados**, por ejemplo poner `0` donde debería ser infinito.
- **Usar recursión profunda** con $n$ muy grande: puede dar error de ejecución por desbordar la pila. Mejor usemos el cálculo iterativo.
