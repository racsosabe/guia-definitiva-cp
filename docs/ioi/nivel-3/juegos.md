---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3a"
---

# Juegos: posiciones ganadoras y *minimax*

!!! abstract "En una frase"
    En un juego de dos jugadores que juegan bien, cada posición es **ganadora** o **perdedora** para quien mueve, y la calculamos con programación dinámica empezando por las posiciones donde nadie puede mover.

## Qué cubre

- Posiciones ganadoras y perdedoras.
- Calcularlas con DP cuando el juego es finito y sin azar.
- El algoritmo *minimax* cuando los jugadores acumulan puntos.
- Qué se deja fuera: la teoría de Nim y de Sprague-Grundy.

## Intuición

Dos jugadores alternan jugadas. **Quien no puede mover, pierde.** Los dos juegan **perfecto**: cada uno elige siempre la mejor jugada. La pregunta es si quien mueve primero puede **forzar** la victoria.

La idea es retroceder desde el final:

- Una posición donde no se puede mover es **perdedora** para quien le toca.
- Una posición es **ganadora** si existe **una** jugada que deja al rival en una posición perdedora.
- Una posición es **perdedora** si **todas** las jugadas dejan al rival en una posición ganadora.

Es un mecanismo parecido al de la DP: el resultado de cada posición depende de las posiciones a las que podemos llegar desde ella.

## Concepto

Si el juego **termina siempre** (no hay ciclos), las posiciones forman un grafo dirigido acíclico, y podemos calcularlas en orden. Con un solo montón, el estado es la cantidad $i$ de objetos que quedan:

$$\text{gana}[i] = \bigvee_{x \in \text{jugadas},\; x \le i} \neg\,\text{gana}[i - x]$$

Es decir, `gana[i]` es verdadero si **alguna** jugada $x$ lleva a una posición donde el rival pierde. La base es `gana[0] = falso`.

### Cuando hay puntos: *minimax*

Si los jugadores no solo quieren ganar sino **acumular puntos**, definimos la mejor **diferencia** que puede lograr quien mueve (sus puntos menos los del rival). Si una jugada nos da $v$ puntos, entonces el rival, en la posición que queda, logra una diferencia $d$ para él, y para nosotros el resultado es $v - d$. Elegimos la jugada que **maximiza** eso, y el rival elige la suya para **minimizar nuestro resultado**: de ahí el nombre *minimax*.

!!! note "Por qué la diferencia y no los puntos"
    Con una sola cantidad (la diferencia) la jugada del rival se resume con el mismo cálculo, y los dos roles quedan intercambiados con un signo. Con los puntos de cada jugador por separado tenemos que cargar dos cantidades.

## Ejemplo resuelto

### Un montón de palitos

**Problema.** Hay $n$ palitos. En cada turno se quitan $x$ palitos, con $x$ en un conjunto de $k$ jugadas permitidas. Para cada $i$ de $1$ a $n$, indique si quien empieza con $i$ palitos gana (`W`) o pierde (`L`).

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    scanf("%d %d", &n, &k);
    vector<int> mov(k);                            // jugadas permitidas: se quitan mov[j] palitos
    for (int &x : mov) scanf("%d", &x);

    // gana[i] = true si quien juega con i palitos puede forzar la victoria
    vector<bool> gana(n + 1, false);               // gana[0] = false: quien no puede mover, pierde
    for (int i = 1; i <= n; i++)
        for (int x : mov)
            if (x <= i && !gana[i - x]) {          // existe una jugada que deja al rival en posición perdedora
                gana[i] = true;
                break;
            }

    for (int i = 1; i <= n; i++) putchar(gana[i] ? 'W' : 'L');
    putchar('\n');
    return 0;
}
```

Con `n = 10`, `k = 3` y jugadas `1 3 4`, imprime `WLWWWWLWLW`. En $i = 2$, la única jugada es quitar 1 palito, que deja 1 palito al rival y es una posición ganadora para él: por eso `L`. El costo es $O(n \cdot k)$.

### Tomar de los extremos

**Problema.** Hay $n$ números en fila. Dos jugadores alternan: en cada turno, quien mueve toma el número de uno de los **dos extremos** de la fila y lo suma a su total. Ambos juegan para maximizar su total. Imprima el total máximo que asegura quien empieza.

`dp[l][r]` es la mejor diferencia que logra quien mueve cuando solo quedan los números de `l` a `r`. Si toma `a[l]`, el rival queda con el segmento `l+1..r`, de modo que el resultado es `a[l] - dp[l+1][r]`; análogamente por la derecha.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<long long> a(n);
    for (auto &x : a) scanf("%lld", &x);

    // dp[l][r] = mejor diferencia (mis puntos - los del rival) que puede lograr
    // quien mueve en el segmento a[l..r]
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int i = 0; i < n; i++) dp[i][i] = a[i];
    for (int largo = 2; largo <= n; largo++)
        for (int l = 0; l + largo - 1 < n; l++) {
            int r = l + largo - 1;
            // tomo a[l] o a[r]; después mueve el rival, que busca maximizar SU diferencia
            dp[l][r] = max(a[l] - dp[l + 1][r], a[r] - dp[l][r - 1]);
        }

    long long total = accumulate(a.begin(), a.end(), 0LL);
    long long dif = dp[0][n - 1];                  // mis puntos - rival
    printf("%lld\n", (total + dif) / 2);           // mis puntos
    return 0;
}
```

Con los números `1 5 2 4`, imprime `9`: quien empieza toma el `4` y, haga lo que haga el rival (el `2` o el `1`), después puede tomar el `5`; el rival se queda con `3` de los `12` puntos. El costo es $O(n^2)$ tiempo y memoria.

## Lo que el sílabo deja fuera

El sílabo incluye solo lo básico: **posiciones ganadoras y perdedoras** y el algoritmo *minimax*. **Excluye** la teoría de juegos combinatoria avanzada, por ejemplo la solución del juego de Nim con XOR y la teoría de Sprague-Grundy, así como la poda alfa-beta. Esos temas útiles para ICPC y Codeforces están en el [track ICPC](../../icpc/index.md). Un problema de la IOI que involucre un juego debe poder resolverse con lo de esta página.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Even-Odd Game](https://codeforces.com/problemset/problem/1472/D) | Codeforces 1472D | 1200 | DP, juegos, voraz, ordenamiento |
| <input type="checkbox" disabled> | Fácil | [Number Game](https://codeforces.com/problemset/problem/1370/C) | Codeforces 1370C | 1400 | juegos, matemática, teoría de números |
| <input type="checkbox" disabled> | Fácil | [Removal Game](https://cses.fi/problemset/task/1097) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Game On Leaves](https://codeforces.com/problemset/problem/1363/C) | Codeforces 1363C | 1600 | juegos, árboles |
| <input type="checkbox" disabled> | Medio | [Deleting Divisors](https://codeforces.com/problemset/problem/1537/D) | Codeforces 1537D | 1700 | juegos, matemática, teoría de números |
| <input type="checkbox" disabled> | Medio | [Stoned Game](https://codeforces.com/problemset/problem/1396/B) | Codeforces 1396B | 1800 | fuerza bruta, constructivo, juegos, voraz |
| <input type="checkbox" disabled> | Difícil | [Stick Game](https://cses.fi/problemset/task/1729) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Fox and Card Game](https://codeforces.com/problemset/problem/388/C) | Codeforces 388C | 2000 | juegos, voraz, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Sleepy Game](https://codeforces.com/problemset/problem/936/B) | Codeforces 936B | 2100 | DFS, DP, juegos, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Game With String](https://codeforces.com/problemset/problem/1221/E) | Codeforces 1221E | 2500 | juegos |
| <input type="checkbox" disabled> | Muy difícil | [Choosing Carrot](https://codeforces.com/problemset/problem/794/E) | Codeforces 794E | 2800 | juegos, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Omkar and Akmar](https://codeforces.com/problemset/problem/1536/F) | Codeforces 1536F | 2600 | teorema chino del resto, combinatoria, constructivo, FFT, juegos, geometría, matemática, meet in the middle, estructuras de sufijos |


## Errores comunes

- Calcular quién gana a partir del **estado actual** sin ver que el rival también juega bien: una jugada "buena" para nosotros debe seguir siéndolo con la mejor respuesta del rival.
- Olvidar la base: quien no puede mover **pierde**, así que `gana[0] = falso`. En algunos juegos "no poder mover" es una victoria (juego *misère*): leamos bien el enunciado.
- Confundir "gana el que quita el último" con "pierde el que quita el último".
- Mezclar los signos en *minimax*: el valor del rival entra **restando**.
- Querer simular el juego jugada por jugada, que crece exponencialmente, en vez de calcular la tabla de estados.
