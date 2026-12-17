---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "AL1"
---

# Complejidad

!!! abstract "En una frase"
    Estimar cuántas operaciones hace nuestro programa para saber, **antes de escribirlo**, si va a pasar el límite de tiempo.

!!! tip "¿Quieres la teoría completa?"
    Esta página es la versión práctica. En [Análisis de complejidad](../../empezar/analisis-complejidad.md) (sección Empezar) están las definiciones formales de $O$, $\Omega$ y $\Theta$, las recurrencias con el teorema maestro y el análisis amortizado.

## Intuición

Un juez ejecuta unas **$10^8$ operaciones simples por segundo** (como orden de magnitud). Entonces, si nuestro algoritmo hace $10^{10}$, tardará cien veces más de lo permitido. No hace falta medir: nos basta contar.

## Concepto

La **notación O** describe cómo crece el número de operaciones cuando crece $n$. Veamos una tabla de referencia:

| Complejidad | Ejemplo | $n$ máximo aproximado (1 s) |
|---|---|---|
| $O(\log n)$ | búsqueda binaria | cualquiera razonable |
| $O(n)$ | recorrer un arreglo | $10^7$ |
| $O(n \log n)$ | ordenar | $10^5$ a $10^6$ |
| $O(n\sqrt{n})$ | técnicas de raíz | $10^5$ |
| $O(n^2)$ | dos bucles anidados | 5 000 |
| $O(n^3)$ | tres bucles anidados | 300 a 500 |
| $O(2^n)$ | probar todos los subconjuntos | 20 a 25 |
| $O(n!)$ | probar todas las permutaciones | 10 |

!!! tip "Leamos los límites como una pista"
    Si el enunciado dice $n \le 10^5$, el algoritmo esperado es $O(n \log n)$ o mejor. Si dice $n \le 20$, lo más probable es que se espere probar todos los subconjuntos.

## Ejemplo resuelto

**Problema.** Dado un arreglo $a$ de $n$ enteros y un número $x$, determine si hay dos posiciones distintas cuya suma sea $x$ ($n \le 2 \cdot 10^5$).

**Fuerza bruta, $O(n^2)$.** Si probamos todos los pares, son $4 \cdot 10^{10}$ operaciones, demasiado lento.

**Mejor, $O(n \log n)$.** Ordenamos y usamos dos punteros:

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    ll x;
    cin >> n >> x;
    vector<ll> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());

    int i = 0, j = n - 1;
    while (i < j) {
        ll s = a[i] + a[j];
        if (s == x) { cout << "SI\n"; return 0; }
        if (s < x) i++;
        else j--;
    }
    cout << "NO\n";
    return 0;
}
```

Ordenar cuesta $O(n \log n)$ y el recorrido de dos punteros $O(n)$. Con $n = 2 \cdot 10^5$, son unos $4 \cdot 10^6$ pasos, que es instantáneo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Distinct Numbers](https://cses.fi/problemset/task/1621) | CSES | n/d | contar valores distintos. Practica `sort` o `set`. |
| <input type="checkbox" disabled> | Fácil | [Theatre Square](https://codeforces.com/problemset/problem/1/A) | Codeforces 1A | 1000 | matemática |
| <input type="checkbox" disabled> | Fácil | [Domino piling](https://codeforces.com/problemset/problem/50/A) | Codeforces 50A | 800 | voraz, matemática |
| <input type="checkbox" disabled> | Medio | [Sum of Two Values](https://cses.fi/problemset/task/1640) | CSES | n/d | es la variante de este ejemplo, devolviendo las posiciones. |
| <input type="checkbox" disabled> | Medio | [Fence](https://codeforces.com/problemset/problem/363/B) | Codeforces 363B | 1100 | fuerza bruta, DP |
| <input type="checkbox" disabled> | Medio | [IQ test](https://codeforces.com/problemset/problem/25/A) | Codeforces 25A | 1300 | fuerza bruta |
| <input type="checkbox" disabled> | Difícil | [Maximum Subarray Sum](https://cses.fi/problemset/task/1643) | CSES | n/d | parece O(n²) y se resuelve en O(n). |
| <input type="checkbox" disabled> | Difícil | [Kefa and Company](https://codeforces.com/problemset/problem/580/B) | Codeforces 580B | 1500 | búsqueda binaria, ordenamiento, dos punteros |
| <input type="checkbox" disabled> | Difícil | [Decrease the Sum of Digits](https://codeforces.com/problemset/problem/1409/D) | Codeforces 1409D | 1500 | voraz, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Magic Ship](https://codeforces.com/problemset/problem/1117/C) | Codeforces 1117C | 1900 | búsqueda binaria |
| <input type="checkbox" disabled> | Muy difícil | [Pair of Numbers](https://codeforces.com/problemset/problem/359/D) | Codeforces 359D | 2000 | búsqueda binaria, fuerza bruta, estructuras de datos, matemática, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Non-Secret Cypher](https://codeforces.com/problemset/problem/190/D) | Codeforces 190D | 1900 | dos punteros |

## Errores comunes

- Contar solo el bucle externo e ignorar lo que hace dentro (por ejemplo, un `erase` en un `vector` es $O(n)$).
- Olvidar que `cin` sin `sync_with_stdio(false)` puede ser el cuello de botella.
- Usar `int` para sumas grandes: la complejidad es correcta, pero la respuesta no.
- Fiarnos solo de los ejemplos pequeños: un programa lento pasa los ejemplos y falla en los casos grandes.
