---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "Fuera del sílabo"
---

# Búsqueda ternaria

!!! abstract "En una frase"
    Para encontrar el máximo (o mínimo) de una función que **sube y luego baja** (unimodal), se comparan dos puntos del intervalo y se descarta un tercio que no puede contener el óptimo.

## Qué cubre

- Búsqueda ternaria sobre enteros (arreglos que suben y bajan).
- Búsqueda ternaria sobre números reales (funciones convexas).
- Cuándo **no** funciona (mesetas) y la alternativa con búsqueda binaria sobre la diferencia.

## Intuición

La búsqueda binaria necesita una condición monótona: "falso, falso, ..., verdadero". Pero hay problemas donde la función **sube y luego baja**, como la altura de una pelota lanzada. Ahí el óptimo está en la cima.

Si tomas dos puntos $m_1 < m_2$ y comparas $f(m_1)$ con $f(m_2)$, descubres de qué lado **no puede estar** la cima:

- Si $f(m_1) < f(m_2)$, la cima **no** está a la izquierda de $m_1$ (todavía se estaba subiendo).
- Si $f(m_1) > f(m_2)$, la cima **no** está a la derecha de $m_2$.

Cada paso descarta un tercio del intervalo, así que bastan $O(\log n)$ pasos, con base $3/2$.

## Concepto

Condición: $f$ debe ser **estrictamente** creciente hasta el óptimo y estrictamente decreciente después (o convexa, para mínimos). Si hay **mesetas** (valores iguales) antes del óptimo, comparar $f(m_1)$ con $f(m_2)$ puede dar empate sin dar información, y el método falla. En ese caso hace falta otra idea; por ejemplo, la búsqueda binaria sobre la **diferencia** $f(i+1) - f(i)$ si esa diferencia sí es monótona.

Para números reales no hay un final natural: se repite un número fijo de veces (100 iteraciones bastan casi siempre) en lugar de comparar con una tolerancia.

## Ejemplo resuelto

### Cima de un arreglo y punto óptimo en el eje

```cpp
#include <bits/stdc++.h>
using namespace std;

// Dado un arreglo que sube estrictamente hasta un máximo y luego baja
// estrictamente, devuelve la posición del máximo en O(log n).
int cima(const vector<int> &a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (hi - lo > 2) {
        int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
        if (a[m1] < a[m2]) lo = m1;      // el máximo no está a la izquierda de m1
        else hi = m2;                    // el máximo no está a la derecha de m2
    }
    int mejor = lo;
    for (int i = lo; i <= hi; i++) if (a[i] > a[mejor]) mejor = i;
    return mejor;
}

// Punto x del eje que minimiza la mayor distancia a un conjunto de puntos.
// f(x) = max |x - p_i| es convexa, así que sirve la búsqueda ternaria real.
double mejor_x(const vector<double> &p) {
    double lo = *min_element(p.begin(), p.end()), hi = *max_element(p.begin(), p.end());
    auto f = [&](double x) {
        double m = 0;
        for (double q : p) m = max(m, fabs(x - q));
        return m;
    };
    for (int it = 0; it < 100; it++) {
        double m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
        if (f(m1) < f(m2)) hi = m2;
        else lo = m1;
    }
    return (lo + hi) / 2;
}

int main() {
    vector<int> a = {1, 4, 9, 12, 10, 7, 2};
    cout << cima(a) << "\n";                 // 3

    vector<double> p = {1, 5, 2, 10, 7};
    printf("%.6f\n", mejor_x(p));            // 5.500000 (punto medio de 1 y 10)
    return 0;
}
```

La función `mejor_x` busca el punto que minimiza la **mayor** distancia a un conjunto de puntos. $\max_i |x - p_i|$ es convexa (el máximo de funciones convexas es convexa), así que sirve la búsqueda ternaria. Si el resultado final es el punto medio entre el menor y el mayor, la búsqueda ternaria lo confirma.

## Problemas

Tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo: sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Legs](https://codeforces.com/problemset/problem/1996/A) | Codeforces 1996A | 800 | búsqueda binaria, matemática, búsqueda ternaria <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [New Bakery](https://codeforces.com/problemset/problem/1978/B) | Codeforces 1978B | 800 | búsqueda binaria, voraz, matemática, búsqueda ternaria <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Walking Master](https://codeforces.com/problemset/problem/1806/A) | Codeforces 1806A | 800 | geometría, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Simple Polygon Embedding](https://codeforces.com/problemset/problem/1354/C1) | Codeforces 1354C1 | 1400 | búsqueda binaria, geometría, matemática, búsqueda ternaria <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Klee's SUPER DUPER LARGE Array!!!](https://codeforces.com/problemset/problem/2009/E) | Codeforces 2009E | 1400 | búsqueda binaria, matemática, búsqueda ternaria <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Fear of the Dark](https://codeforces.com/problemset/problem/1886/B) | Codeforces 1886B | 1200 | búsqueda binaria, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Maximize!](https://codeforces.com/problemset/problem/939/E) | Codeforces 939E | 1800 | búsqueda binaria, voraz, búsqueda ternaria, dos punteros |
| <input type="checkbox" disabled> | Difícil | [Motarack's Birthday](https://codeforces.com/problemset/problem/1301/B) | Codeforces 1301B | 1500 | búsqueda binaria, voraz, búsqueda ternaria |
| <input type="checkbox" disabled> | Difícil | [Garage](https://codeforces.com/problemset/problem/1725/G) | Codeforces 1725G | 1500 | búsqueda binaria, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Weakness and Poorness](https://codeforces.com/problemset/problem/578/C) | Codeforces 578C | 2000 | búsqueda ternaria |
| <input type="checkbox" disabled> | Muy difícil | [Restorer Distance](https://codeforces.com/problemset/problem/1355/E) | Codeforces 1355E | 2100 | búsqueda binaria, voraz, matemática, ordenamiento, búsqueda ternaria |
| <input type="checkbox" disabled> | Muy difícil | [Nezuko in the Clearing](https://codeforces.com/problemset/problem/2149/F) | Codeforces 2149F | 1900 | búsqueda binaria, matemática, búsqueda ternaria <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Algunas pueden encajar poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Mesetas.** Un arreglo como `1 3 3 3 2` rompe la comparación `a[m1] < a[m2]`. Si hay empates en el óptimo, está bien; si hay en las laderas, no.
- **Parar con `hi - lo > 2` en enteros y no revisar el resto.** Con tres posiciones o menos, revísalas todas a mano.
- **Iterar con una tolerancia en reales (`while (hi - lo > 1e-9)`)** y quedarse en un bucle infinito por errores de redondeo con valores grandes. Usa un número fijo de iteraciones.
- **Pensar que sirve para cualquier función.** Si la función tiene varios máximos locales, el método converge a uno de ellos, no necesariamente al mejor.
