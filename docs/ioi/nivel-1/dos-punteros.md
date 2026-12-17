---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL2, AL3a"
---

# Dos punteros

!!! abstract "En una frase"
    Recorremos un arreglo con dos índices que avanzan en un solo sentido, para evitar un bucle doble y bajar de $O(n^2)$ a $O(n)$.

## Qué cubre

- Dos punteros en los extremos de un arreglo ordenado.
- Ventana deslizante (*sliding window*).
- Cuándo funciona y cuándo no.

## Intuición

Con un arreglo ordenado y un objetivo, si la suma de los extremos es demasiado grande, el extremo derecho nunca podrá ser parte de una solución con ese izquierdo ni con ninguno mayor: lo descartamos y avanzamos. Como cada puntero se mueve a lo sumo $n$ veces, el total es $O(n)$.

## Concepto

Hay dos formas habituales:

1. **Extremos que se acercan:** $i = 0$, $j = n - 1$, y según una comparación movemos uno de los dos. Requiere el arreglo ordenado.
2. **Ventana `[l, r]` que se desliza:** $r$ avanza siempre; $l$ avanza cuando la ventana deja de cumplir la condición. Funciona cuando agregar elementos "empeora" la condición de forma monótona (por ejemplo, con números **positivos**, la suma solo crece).

## Ejemplo resuelto

**Problema.** Dado un arreglo de enteros **positivos** y un número $x$, cuente los subarreglos (tramos consecutivos) cuya suma es exactamente $x$. ($n \le 2 \times 10^5$)

**Idea.** Mantengamos una ventana `[l, r]` con suma $s$. Al sumar `a[r]`, si $s > x$ movemos $l$ hacia la derecha restando. Como todos son positivos, la suma de la ventana solo baja al quitar elementos, y cada elemento entra y sale una vez.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;

    long long suma = 0, cuenta = 0;
    int l = 0;
    for (int r = 0; r < n; r++) {
        suma += a[r];
        while (suma > x && l <= r) suma -= a[l++];
        if (suma == x) cuenta++;
    }
    cout << cuenta << "\n";
    return 0;
}
```

Complejidad: $O(n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Apartments](https://cses.fi/problemset/task/1084) | CSES | n/d | ordena ambos arreglos y empareja con dos punteros. |
| <input type="checkbox" disabled> | Fácil | [Ferris Wheel](https://cses.fi/problemset/task/1090) | CSES | n/d | extremos que se acercan. |
| <input type="checkbox" disabled> | Fácil | [Sereja and Dima](https://codeforces.com/problemset/problem/381/A) | Codeforces 381A | 800 | voraz, implementación, dos punteros |
| <input type="checkbox" disabled> | Medio | [Subarray Sums I](https://cses.fi/problemset/task/1660) | CSES | n/d | es el ejemplo de arriba. |
| <input type="checkbox" disabled> | Medio | [Playlist](https://cses.fi/problemset/task/1141) | CSES | n/d | ventana con elementos sin repetir (apóyate en un `set`). |
| <input type="checkbox" disabled> | Medio | [Cellular Network](https://codeforces.com/problemset/problem/702/C) | Codeforces 702C | 1500 | búsqueda binaria, implementación, dos punteros |
| <input type="checkbox" disabled> | Difícil | [Sum of Three Values](https://cses.fi/problemset/task/1641) | CSES | n/d | fija un elemento y usa dos punteros con los otros dos. |
| <input type="checkbox" disabled> | Difícil | [Sum of Four Values](https://cses.fi/problemset/task/1642) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Checkposts](https://codeforces.com/problemset/problem/427/C) | Codeforces 427C | 1700 | DFS, grafos, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Professor GukiZ and Two Arrays](https://codeforces.com/problemset/problem/620/D) | Codeforces 620D | 2200 | búsqueda binaria, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Bombs](https://codeforces.com/problemset/problem/1326/E) | Codeforces 1326E | 2400 | estructuras de datos, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Flying Sort (Easy Version)](https://codeforces.com/problemset/problem/1367/F1) | Codeforces 1367F1 | 2100 | DP, voraz, dos punteros |

## Errores comunes

- Aplicar la ventana con números negativos: la suma ya no es monótona y el método falla (para eso usamos [sumas de prefijos](prefijos.md)).
- Olvidar la condición `l <= r` y dejar que $l$ se pase de $r$.
- Usar `int` para sumas que pasan de $2 \times 10^9$: ten cuidado con el overflow.
