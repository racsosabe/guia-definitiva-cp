---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# DP de dígitos

!!! abstract "En una frase"
    Para contar cuántos números de un rango cumplen una propiedad de sus **dígitos**, armamos el número dígito a dígito con una DP cuyo estado incluye si el prefijo sigue **pegado** al límite superior.

## Qué cubre

- El estado `(posición, resumen de los dígitos, ¿pegado al límite?)`.
- Rangos $[L, R]$ como $f(R) - f(L-1)$.
- Cómo elegir el "resumen" (suma, residuo, último dígito, máscara de dígitos usados).

## Intuición

"¿Cuántos números entre $1$ y $10^{18}$ tienen suma de dígitos múltiplo de $7$?" No podemos recorrerlos todos. Pero un número es una **cadena de a lo sumo 18 dígitos**, y la propiedad depende de pocos datos de esa cadena. Entonces decidimos dígito a dígito, de izquierda a derecha, **sin pasarnos** del límite $N$.

## Concepto

Sea $N$ con dígitos $d_0 d_1 \dots d_{k-1}$. Al construir $x \le N$:

- Mientras los dígitos puestos **igualen** el prefijo de $N$ (estado "pegado"), el siguiente dígito no puede superar $d_{pos}$.
- En cuanto ponemos un dígito **menor** que el de $N$, el resto es libre (0 a 9): nos "despegamos" y ya no importa $N$.

El estado es:

$$\text{f}(\text{pos},\; \text{resumen},\; \text{pegado})$$

y memorizamos solo lo necesario. Con 18 posiciones, a lo sumo unos cientos de valores de resumen y 2 de `pegado`, tenemos miles de estados.

**Elegir el resumen.** Lo mínimo para decidir al final si el número sirve:

| Propiedad | Resumen |
|---|---|
| suma de dígitos múltiplo de $D$ | suma módulo $D$ |
| múltiplo de $D$ | el número módulo $D$ |
| sin dos dígitos iguales seguidos | último dígito |
| sin dígitos repetidos | máscara de 10 bits |

!!! note "Ceros a la izquierda"
    Si la propiedad depende de **dónde empieza** el número (por ejemplo, "último dígito distinto del anterior"), los ceros iniciales cuentan como dígitos y estropean el resultado. Agreguemos un indicador "ya empezó" al estado.

## Ejemplo resuelto

**Problema.** Dados $L \le R \le 10^{18}$ y $D \le 99$, ¿cuántos $x \in [L, R]$ tienen la suma de dígitos divisible por $D$?

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Cuántos x en [0, N] tienen la suma de sus dígitos divisible por D.
string s;
int D;
ll memo[20][100][2];
bool visto[20][100][2];

// pos: dígito que se decide; resto: suma de dígitos mod D; justo: ¿los dígitos puestos igualan a N?
ll f(int pos, int resto, bool justo) {
    if (pos == (int)s.size()) return resto == 0;
    if (visto[pos][resto][justo]) return memo[pos][resto][justo];
    visto[pos][resto][justo] = true;
    int tope = justo ? s[pos] - '0' : 9;              // si aún "pegado" a N, no se puede pasar de su dígito
    ll total = 0;
    for (int d = 0; d <= tope; d++) total += f(pos + 1, (resto + d) % D, justo && d == tope);
    return memo[pos][resto][justo] = total;
}

ll contar(ll N) {                                     // x en [0, N]
    if (N < 0) return 0;
    s = to_string(N);
    memset(visto, 0, sizeof visto);
    return f(0, 0, true);
}

int main() {
    ll L, R;
    cin >> L >> R >> D;
    cout << contar(R) - contar(L - 1) << "\n";        // el rango [L, R] sale por diferencia
    return 0;
}
```

El recorrido por posiciones con `justo` es la DP; `contar(R) - contar(L - 1)` resuelve el rango. Revisé el programa contra una cuenta directa en 300 rangos pequeños. Con $L = 0$, $R = 10^{18}$ y $D = 7$ responde `142857142856594042`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Counting Numbers](https://cses.fi/problemset/task/2220) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Raspberries](https://codeforces.com/problemset/problem/1883/C) | Codeforces 1883C | 1000 | DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Filling Shapes](https://codeforces.com/problemset/problem/1182/A) | Codeforces 1182A | 1000 | DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | Codeforces 1398C | 1600 | estructuras de datos, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [I Hate 1111](https://codeforces.com/problemset/problem/1526/B) | Codeforces 1526B | 1400 | DP, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Divisibility by Eight](https://codeforces.com/problemset/problem/550/C) | Codeforces 550C | 1500 | fuerza bruta, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Magic Numbers](https://codeforces.com/problemset/problem/628/D) | Codeforces 628D | 2200 | DP |
| <input type="checkbox" disabled> | Difícil | [The least round way](https://codeforces.com/problemset/problem/2/B) | Codeforces 2B | 2000 | DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Count The Blocks](https://codeforces.com/problemset/problem/1327/E) | Codeforces 1327E | 1800 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Beautiful numbers](https://codeforces.com/problemset/problem/55/D) | Codeforces 55D | 2500 | DP, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Segment Sum](https://codeforces.com/problemset/problem/1073/E) | Codeforces 1073E | 2300 | máscaras de bits, combinatoria, DP, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Another Filling the Grid](https://codeforces.com/problemset/problem/1228/E) | Codeforces 1228E | 2300 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No limpiar la memoria entre llamadas** cuando el límite cambia: el estado "pegado" depende de $N$. En el código se reinicia `visto` en cada `contar`.
- **Memorizar el estado "pegado"**: es válido si la memoria incluye ese bit (como arriba); si se omite, se mezclan casos.
- **Olvidar $x = 0$**: en este problema cuenta (suma $0$ es divisible), pero en otros hay que restarlo.
- **Contar $f(L)$ en vez de $f(L - 1)$**: se pierde el propio $L$.
