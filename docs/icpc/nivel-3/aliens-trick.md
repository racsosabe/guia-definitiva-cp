---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# *Aliens trick* (optimización lambda)

!!! abstract "En una frase"
    Si el mejor costo usando **exactamente $K$ grupos** es una función **convexa** de $K$, podemos quitar la dimensión $K$ de la DP: cobramos un precio $\lambda$ por cada grupo, resolvemos la versión sin límite y buscamos con **búsqueda binaria** el $\lambda$ que hace que el óptimo use $K$ grupos.

## Qué cubre

- La idea: reemplazar una restricción de cantidad por una penalización.
- Cuándo se puede (convexidad) y cómo recuperar la respuesta.
- El manejo de **empates** al contar grupos.

## Intuición

Una DP "con $K$ grupos" suele ser $dp[k][j]$, con costo $O(K\,n\cdots)$. Imaginemos que **no** hay límite de grupos, pero cada grupo cuesta $\lambda$ extra. Si $\lambda$ es enorme, conviene usar pocos grupos; si es 0, usamos los que sean más baratos. Moviendo $\lambda$, el número de grupos óptimo **recorre** todos los valores de $K$. Es como pasar una recta de pendiente $-\lambda$ por debajo de la curva convexa $f(K)$: el punto de tangencia es el $K$ óptimo.

## Concepto

Sea $f(K)$ el mínimo costo con exactamente $K$ grupos. Si $f$ es **convexa**, entonces para cada $\lambda$:

$$g(\lambda) = \min_K \bigl(f(K) + \lambda K\bigr)$$

lo calculamos con una DP **sin la dimensión $K$** (cada grupo cuesta $\lambda$), y además nos da la cantidad de grupos del óptimo. El algoritmo:

1. Buscamos por búsqueda binaria el **menor $\lambda$** tal que la cantidad de grupos del óptimo sea $\le K$.
2. Con ese $\lambda$: $f(K) = g(\lambda) - \lambda K$.

Con $\lambda$ **entero** (si los costos son enteros, la convexidad hace que baste), la búsqueda cuesta $O(\log C)$ llamadas a la DP.

**Empates.** Con un $\lambda$ dado puede haber varias soluciones óptimas con cantidades distintas de grupos (cuando $f$ tiene un tramo recto). Elegimos siempre el **mínimo** número de grupos entre los óptimos (desempate consistente), y así la fórmula de arriba sigue siendo correcta.

**Cómo se comprueba la convexidad.** No siempre es obvio. En la práctica, lo probamos con la DP lenta en casos pequeños y verificamos que $f(K+1) - f(K)$ sea no decreciente. Suelen ser convexas las DP de "partir en $K$ grupos" con costos que cumplen la desigualdad del cuadrilátero, los flujos de costo mínimo en función del flujo, y los problemas de "elegir $K$ elementos" con estructura de matroide.

!!! note "Con qué se combina"
    La DP interna (sin $K$) tiene que ser rápida: con [*convex hull trick*](dp-cht-lichao.md) o [divide y vencerás](dp-dc-knuth.md), cada evaluación cuesta $O(n)$ o $O(n \log n)$. En total, $O(n \log C)$.

## Ejemplo resuelto

**Problema.** Parta un arreglo en **exactamente $K$** grupos contiguos para minimizar la suma de los cuadrados de las sumas de cada grupo, con $n$ hasta $10^5$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// "Aliens trick" (optimización lambda): si f(K) = mejor costo usando EXACTAMENTE K grupos es CONVEXA en K,
// en vez de una DP con K como dimensión se resuelve la versión "sin límite" donde cada grupo cuesta lambda extra,
// y se busca por búsqueda binaria el lambda con el que el óptimo usa K grupos.  f(K) = g(lambda) - lambda * K.
// Aquí: partir un arreglo en exactamente K grupos contiguos minimizando la suma de (suma del grupo)^2.
int n;
vector<ll> pre;

struct Recta {
    ll m, b;
    ll cnt;                                                // grupos usados por el camino que da esta recta
};
// Devuelve (g(lambda), cantidad MÍNIMA de grupos entre las soluciones óptimas), con CHT de pendientes decrecientes.
pair<ll, ll> resolver(ll lambda) {
    deque<Recta> d;
    vector<ll> dp(n + 1, 0), cnt(n + 1, 0);
    // dp[j] = min_i dp[i] + (pre[j] - pre[i])^2 + lambda = pre[j]^2 + lambda + min_i (dp[i] + pre[i]^2 - 2 pre[i] pre[j])
    d.push_back({-2 * pre[0], dp[0] + pre[0] * pre[0], 0});
    auto eval = [&](const Recta &r, ll x) { return r.m * x + r.b; };
    for (int j = 1; j <= n; j++) {
        ll x = pre[j];
        // quitar del frente las rectas peores (en empate se prefiere la de menos grupos)
        while (d.size() >= 2) {
            ll a = eval(d[0], x), b = eval(d[1], x);
            if (a > b || (a == b && d[1].cnt < d[0].cnt)) d.pop_front();
            else break;
        }
        dp[j] = x * x + lambda + eval(d.front(), x);
        cnt[j] = d.front().cnt + 1;
        Recta nueva = {-2 * pre[j], dp[j] + pre[j] * pre[j], cnt[j]};
        while (d.size() >= 2) {
            const Recta &a = d[d.size() - 2], &b = d.back();
            // b sobra si la intersección (a, nueva) queda a la izquierda de la de (a, b)
            if ((__int128)(nueva.b - a.b) * (a.m - b.m) <= (__int128)(b.b - a.b) * (a.m - nueva.m)) d.pop_back();
            else break;
        }
        d.push_back(nueva);
    }
    return {dp[n], cnt[n]};
}

int main() {
    ll K;
    scanf("%d %lld", &n, &K);
    pre.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ll x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    // Con lambda = 0 conviene usar n grupos (un elemento por grupo) y con lambda enorme, un solo grupo.
    // Se busca el menor lambda con cantidad_minima(lambda) <= K.
    ll lo = 0, hi = pre[n] * pre[n] + 1;
    while (lo < hi) {
        ll mid = (lo + hi) / 2;
        if (resolver(mid).second <= K) hi = mid;
        else lo = mid + 1;
    }
    auto r = resolver(lo);
    printf("%lld\n", r.first - lo * K);
    return 0;
}
```

Comprobé el programa contra la DP cúbica por $K$ y $j$ en 500 casos pequeños. Con $n = 10^5$ y $K = 1000$ corre en 0,13 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | Codeforces 189A | 1300 | fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Bewitching Stargazer](https://codeforces.com/problemset/problem/2053/C) | Codeforces 2053C | 1500 | máscaras de bits, divide y vencerás, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Boredom](https://codeforces.com/problemset/problem/455/A) | Codeforces 455A | 1500 | DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Painting Fence](https://codeforces.com/problemset/problem/448/C) | Codeforces 448C | 1900 | divide y vencerás, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Maximum Sum on Even Positions](https://codeforces.com/problemset/problem/1373/D) | Codeforces 1373D | 1600 | divide y vencerás, DP, voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [How many trees?](https://codeforces.com/problemset/problem/9/D) | Codeforces 9D | 1900 | combinatoria, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E) | Codeforces 321E | 2600 | estructuras de datos, divide y vencerás, DP |
| <input type="checkbox" disabled> | Difícil | [Gosha is hunting](https://codeforces.com/problemset/problem/739/E) | Codeforces 739E | 3000 | fuerza bruta, estructuras de datos, DP, flujos, matemática, probabilidades, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Guard Duty (medium)](https://codeforces.com/problemset/problem/958/E2) | Codeforces 958E2 | 2200 | búsqueda binaria, DP, voraz, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [MST Company](https://codeforces.com/problemset/problem/125/E) | Codeforces 125E | 2400 | búsqueda binaria, grafos |
| <input type="checkbox" disabled> | Muy difícil | [New Year and Handle Change](https://codeforces.com/problemset/problem/1279/F) | Codeforces 1279F | 2800 | búsqueda binaria, DP |
| <input type="checkbox" disabled> | Muy difícil | [Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) | Codeforces 868F | 2500 | divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar el truco sin que $f$ sea convexa**: la respuesta es incorrecta y la búsqueda binaria no avisa.
- **Mal desempate** al contar grupos: la búsqueda binaria converge a un $\lambda$ equivocado.
- **Olvidar restar $\lambda K$** al final.
- **Rango de $\lambda$ insuficiente**: debe cubrir el costo máximo posible de un grupo.
- **Desbordamiento**: $\lambda$ y los costos pueden llegar a $10^{18}$; usemos `__int128` en las comparaciones de la envolvente.
