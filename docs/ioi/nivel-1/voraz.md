---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL2"
---

# Voraz (*greedy*)

!!! abstract "En una frase"
    Resolvemos paso a paso eligiendo siempre la mejor opción local, cuando podemos demostrar que eso lleva a la mejor solución global.

## Qué cubre

- La idea de elegir "lo mejor ahora".
- Cómo justificar que un voraz es correcto (argumento de intercambio).
- Problemas clásicos de intervalos y de emparejamiento.

## Intuición

Para asistir a la mayor cantidad de funciones sin que se crucen, conviene elegir siempre la que **termina antes**, ya que nos deja más tiempo libre para el resto. Esa regla local lleva a la mejor respuesta global, y se puede demostrar.

## Concepto

Un voraz suele tener tres pasos:

1. **Ordenar** los elementos por un criterio (hora de fin, costo, plazo…).
2. **Recorrer** en ese orden, tomando cada elemento si es compatible con lo que ya elegimos.
3. **Justificar**: si una solución óptima eligiera otra cosa, podríamos **intercambiarla** por la elección voraz sin empeorar. Si no podemos argumentarlo, desconfiemos.

!!! warning "Un voraz no siempre funciona"
    Con monedas de 1, 3 y 4 y suma 6, elegir siempre la moneda más grande da 4+1+1 (3 monedas), pero la mejor es 3+3 (2 monedas). Ahí hace falta [programación dinámica](../nivel-2/dp-intro.md). Por eso, prueba tu idea con casos pequeños antes de confiar en ella.

## Ejemplo resuelto

**Problema.** Hay $n$ películas con hora de inicio y fin. Solo puedes ver una a la vez. ¿Cuál es el máximo de películas que puedes ver completas?

**Idea.** Ordenemos por hora de **fin** y tomemos una película si empieza al mismo tiempo o después de que terminó la última que tomamos.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<int, int>> p(n);   // (fin, inicio)
    for (auto &[fin, ini] : p) cin >> ini >> fin;

    sort(p.begin(), p.end());      // por fin ascendente
    int ultimo = 0, cuenta = 0;
    for (auto &[fin, ini] : p) {
        if (ini >= ultimo) {
            cuenta++;
            ultimo = fin;
        }
    }
    cout << cuenta << "\n";
    return 0;
}
```

Complejidad: $O(n \log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Movie Festival](https://cses.fi/problemset/task/1629) | CSES | n/d | el ejemplo de arriba. |
| <input type="checkbox" disabled> | Fácil | [Dragons](https://codeforces.com/problemset/problem/230/A) | Codeforces 230A | 1000 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Fácil | [Twins](https://codeforces.com/problemset/problem/160/A) | Codeforces 160A | 900 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Tasks and Deadlines](https://cses.fi/problemset/task/1630) | CSES | n/d | ordena por duración y suma los tiempos acumulados. |
| <input type="checkbox" disabled> | Medio | [Ferris Wheel](https://cses.fi/problemset/task/1090) | CSES | n/d | empareja el más pesado con el más ligero que quepa. |
| <input type="checkbox" disabled> | Medio | [Reading Books](https://cses.fi/problemset/task/1631) | CSES | n/d | razona con el mayor y la suma del resto. |
| <input type="checkbox" disabled> | Difícil | [Movie Festival II](https://cses.fi/problemset/task/1632) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Table Decorations](https://codeforces.com/problemset/problem/478/C) | Codeforces 478C | 1800 | voraz |
| <input type="checkbox" disabled> | Difícil | [Array Splitting](https://codeforces.com/problemset/problem/1175/D) | Codeforces 1175D | 1900 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [Array Shrinking](https://codeforces.com/problemset/problem/1312/E) | Codeforces 1312E | 2100 | DP, voraz |
| <input type="checkbox" disabled> | Muy difícil | [Buy Low Sell High](https://codeforces.com/problemset/problem/865/D) | Codeforces 865D | 2400 | constructivo, estructuras de datos, voraz |
| <input type="checkbox" disabled> | Muy difícil | [Great Vova Wall (Version 1)](https://codeforces.com/problemset/problem/1092/D1) | Codeforces 1092D1 | 2200 | voraz, implementación, matemática |

## Errores comunes

- Ordenar por el criterio equivocado (por inicio en lugar de por fin).
- Confiar en un voraz sin probarlo con contraejemplos pequeños: ten cuidado, que a veces parece funcionar.
- Usar `>` en lugar de `>=` y perder los eventos que empiezan justo cuando otro termina.
