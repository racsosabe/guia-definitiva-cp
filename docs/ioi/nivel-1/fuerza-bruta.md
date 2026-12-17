---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL2, PF4"
---

# Fuerza bruta y backtracking

!!! abstract "En una frase"
    Probamos todas las posibilidades cuando $n$ es pequeño, y descartamos pronto las ramas que ya no pueden llevar a una solución.

## Qué cubre

- Recorrer todos los subconjuntos con máscaras de bits.
- Generar permutaciones con `next_permutation`.
- Backtracking (retroceso) con poda.

## Intuición

Si el enunciado dice $n \le 20$, probablemente podemos revisar los $2^n$ subconjuntos (unos $10^6$). Si dice $n \le 10$, las $n!$ permutaciones (unos $3.6 \times 10^6$). Notemos que los límites chicos son la pista de que la fuerza bruta es el camino.

!!! tip "En la OPI"
    La fuerza bruta es la primera subtarea de casi todos los problemas. Dominarla nos da puntos aunque no veamos la solución completa.

## Concepto

Veamos las tres herramientas que más vamos a usar.

**Subconjuntos con máscara.** Cada número de `0` a $2^n - 1$ representa un subconjunto: el bit $i$ encendido significa "tomo el elemento $i$".

```cpp
for (int mask = 0; mask < (1 << n); mask++) {
    for (int i = 0; i < n; i++) {
        if (mask & (1 << i)) { /* el elemento i está en el subconjunto */ }
    }
}
```

**Permutaciones.** Con el arreglo ordenado, `next_permutation` las recorre todas en orden:

```cpp
sort(a.begin(), a.end());
do {
    /* procesar a */
} while (next_permutation(a.begin(), a.end()));
```

**Backtracking.** Construimos la solución elemento a elemento y **abandonamos** una rama apenas se rompe una condición. Por ejemplo, al colocar reinas en un tablero, no seguimos si dos ya se atacan.

## Ejemplo resuelto

**Problema.** Hay $n \le 20$ manzanas con pesos dados. Repártalas en dos grupos para que la diferencia de pesos sea la mínima posible.

**Idea.** Probemos los $2^n$ subconjuntos. Si el grupo A pesa $s$ y el total es $T$, el grupo B pesa $T - s$ y la diferencia es $\lvert T - 2s \rvert$.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> p(n);
    long long total = 0;
    for (auto &x : p) {
        cin >> x;
        total += x;
    }

    long long mejor = LLONG_MAX;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long s = 0;
        for (int i = 0; i < n; i++)
            if (mask & (1 << i)) s += p[i];
        mejor = min(mejor, llabs(total - 2 * s));
    }
    cout << mejor << "\n";
    return 0;
}
```

Complejidad: $O(2^n \cdot n)$, unos $2 \times 10^7$ pasos con $n = 20$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Two Sets](https://cses.fi/problemset/task/1092) | CSES | n/d | razonamiento constructivo (también sirve probar a mano con casos chicos). |
| <input type="checkbox" disabled> | Fácil | [Beautiful Year](https://codeforces.com/problemset/problem/271/A) | Codeforces 271A | 800 | fuerza bruta |
| <input type="checkbox" disabled> | Fácil | [Spy Detected!](https://codeforces.com/problemset/problem/1512/A) | Codeforces 1512A | 800 | fuerza bruta, implementación |
| <input type="checkbox" disabled> | Medio | [Apple Division](https://cses.fi/problemset/task/1623) | CSES | n/d | el ejemplo de arriba. |
| <input type="checkbox" disabled> | Medio | [Creating Strings](https://cses.fi/problemset/task/1622) | CSES | n/d | permutaciones de un texto sin repetir resultados. |
| <input type="checkbox" disabled> | Medio | [Make It Round](https://codeforces.com/problemset/problem/1759/D) | Codeforces 1759D | 1400 | fuerza bruta, teoría de números |
| <input type="checkbox" disabled> | Difícil | [Chessboard and Queens](https://cses.fi/problemset/task/1624) | CSES | n/d | backtracking con poda. |
| <input type="checkbox" disabled> | Difícil | [Beautiful Numbers](https://codeforces.com/problemset/problem/300/C) | Codeforces 300C | 1800 | fuerza bruta, combinatoria |
| <input type="checkbox" disabled> | Difícil | [Maximum Subsequence](https://codeforces.com/problemset/problem/888/E) | Codeforces 888E | 1800 | máscaras de bits, divide y vencerás, meet in the middle |
| <input type="checkbox" disabled> | Muy difícil | [Compatible Numbers](https://codeforces.com/problemset/problem/165/E) | Codeforces 165E | 2200 | máscaras de bits, fuerza bruta, DFS, DP |
| <input type="checkbox" disabled> | Muy difícil | [Divisibility by 25](https://codeforces.com/problemset/problem/988/E) | Codeforces 988E | 2100 | fuerza bruta, voraz |
| <input type="checkbox" disabled> | Muy difícil | [Two Pizzas](https://codeforces.com/problemset/problem/1185/F) | Codeforces 1185F | 2100 | máscaras de bits, fuerza bruta |

## Errores comunes

- No calcular el costo de antemano: $2^n$ con $n = 30$ ya son mil millones.
- Olvidar ordenar antes de usar `next_permutation`, con lo que perdemos permutaciones.
- Usar `1 << n` con $n \ge 31$: hay overflow. Usa `1LL << n`.
- Backtracking sin poda: es equivalente a la fuerza bruta completa.
