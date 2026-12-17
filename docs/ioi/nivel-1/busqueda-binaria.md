---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL3a"
---

# Búsqueda binaria

!!! abstract "En una frase"
    Si una condición pasa de "falso" a "verdadero" una sola vez, podemos encontrar el punto de cambio en $O(\log n)$ en vez de revisar todo.

## Intuición

Pensemos en adivinar un número del 1 al 1 000 con respuestas "más alto / más bajo". ¿Cuál es la mejor pregunta? La del medio: así descartamos la otra mitad. Con 10 preguntas basta, porque $2^{10} = 1\,024$. Esa misma idea es la que vamos a programar.

## Concepto

Usamos la búsqueda binaria en dos situaciones:

1. **Buscar en un arreglo ordenado.** En C++: `lower_bound` y `upper_bound`.
2. **Buscar la mejor respuesta.** Si podemos escribir una función `ok(x)` que sea monótona (falso, falso, …, verdadero, verdadero), buscamos el primer $x$ con `ok(x) = verdadero`. Es la **búsqueda binaria sobre la respuesta**.

## Código plantilla

**En un arreglo ordenado**

```cpp
vector<int> a = {1, 3, 3, 7, 9};   // ordenado
auto it = lower_bound(a.begin(), a.end(), 3);   // primer elemento >= 3
int pos = it - a.begin();                       // posición 1
bool existe = (it != a.end() && *it == 3);
```

**Sobre la respuesta**

```cpp
// Primer x en [lo, hi] con ok(x) == true. Se supone ok(hi) == true.
ll lo = 0, hi = 1'000'000'000'000LL;
while (lo < hi) {
    ll mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
}
// aquí lo == hi es la respuesta
```

## Ejemplo resuelto

**Problema.** Hay $n$ máquinas; la máquina $i$ fabrica un producto cada $k_i$ segundos. ¿Cuál es el tiempo mínimo para fabricar $t$ productos?

**Idea.** Dado un tiempo $x$, la máquina $i$ fabrica $x / k_i$ productos. Notemos que la función `ok(x) = suma de (x / k_i) >= t` es monótona: si funciona con $x$, funciona con más tiempo. Por lo que buscamos el primer $x$ que cumple.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    ll t;
    cin >> n >> t;
    vector<ll> k(n);
    for (auto &v : k) cin >> v;

    auto ok = [&](ll x) {
        ll total = 0;
        for (ll v : k) {
            total += x / v;
            if (total >= t) return true;   // corta para evitar desbordar
        }
        return total >= t;
    };

    ll lo = 0, hi = 1'000'000'000'000'000'000LL;
    while (lo < hi) {
        ll mid = lo + (hi - lo) / 2;
        if (ok(mid)) hi = mid;
        else lo = mid + 1;
    }
    cout << lo << "\n";
    return 0;
}
```

Complejidad: $O(n \log(hi))$, unos 60 pasos de búsqueda por n evaluaciones.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Worms](https://codeforces.com/problemset/problem/474/B) | Codeforces 474B | 1200 | búsqueda binaria, implementación |
| <input type="checkbox" disabled> | Fácil | [Interesting drink](https://codeforces.com/problemset/problem/706/B) | Codeforces 706B | 1100 | búsqueda binaria, DP, implementación |
| <input type="checkbox" disabled> | Fácil | [Vanya and Lanterns](https://codeforces.com/problemset/problem/492/B) | Codeforces 492B | 1200 | búsqueda binaria, implementación, matemática, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Factory Machines](https://cses.fi/problemset/task/1620) | CSES | n/d | es exactamente el ejemplo de arriba. |
| <input type="checkbox" disabled> | Medio | [Books](https://codeforces.com/problemset/problem/279/B) | Codeforces 279B | 1400 | búsqueda binaria, fuerza bruta, implementación, dos punteros |
| <input type="checkbox" disabled> | Medio | [Magic Powder - 2](https://codeforces.com/problemset/problem/670/D2) | Codeforces 670D2 | 1500 | búsqueda binaria, implementación |
| <input type="checkbox" disabled> | Difícil | [Array Division](https://cses.fi/problemset/task/1085) | CSES | n/d | partir un arreglo en `k` bloques minimizando la suma máxima; la respuesta se busca binariamente. |
| <input type="checkbox" disabled> | Difícil | [Multiplication Table](https://codeforces.com/problemset/problem/448/D) | Codeforces 448D | 1800 | búsqueda binaria, fuerza bruta |
| <input type="checkbox" disabled> | Difícil | [Magic Ship](https://codeforces.com/problemset/problem/1117/C) | Codeforces 1117C | 1900 | búsqueda binaria |
| <input type="checkbox" disabled> | Muy difícil | [Max Median](https://codeforces.com/problemset/problem/1486/D) | Codeforces 1486D | 2100 | búsqueda binaria, estructuras de datos, DP |
| <input type="checkbox" disabled> | Muy difícil | [GukiZ hates Boxes](https://codeforces.com/problemset/problem/551/C) | Codeforces 551C | 2200 | búsqueda binaria, voraz |
| <input type="checkbox" disabled> | Muy difícil | [Rock Is Push](https://codeforces.com/problemset/problem/1225/E) | Codeforces 1225E | 2200 | búsqueda binaria, DP |

**Para pensar**

- [ ] buscar si un número está en un arreglo ordenado (práctica con `lower_bound`).

## Errores comunes

- **Bucle infinito** por mal manejo de `mid`: si usamos `hi = mid` y `lo = mid + 1`, tomamos `mid = lo + (hi - lo) / 2`. Si usamos `lo = mid`, necesitamos `mid` redondeado hacia arriba.
- **Overflow** al hacer `(lo + hi) / 2` con valores muy grandes; usemos `lo + (hi - lo) / 2`.
- **Función no monótona:** si `ok(x)` no cambia una sola vez, la búsqueda binaria no funciona, y no nos avisa que falló.
- Poner un `hi` demasiado pequeño y que la respuesta quede fuera del rango.
