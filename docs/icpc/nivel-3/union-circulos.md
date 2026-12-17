---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Unión de círculos y barrido circular

!!! abstract "En una frase"
    El área de la unión de $n$ círculos lo calculamos **exactamente** en $O(n^2 \log n)$ con el teorema de Green: integramos solo sobre los **arcos de frontera**, es decir, los arcos de cada círculo que no están cubiertos por ningún otro.

## Qué cubre

- Por qué basta la frontera de la unión.
- Arcos cubiertos con la ley de cosenos y unión de intervalos angulares.
- Casos especiales: círculos contenidos, idénticos o disjuntos.

## Intuición

Por el teorema de Green, el área de una región es una **integral de línea sobre su frontera**. La frontera de la unión de círculos está hecha de **arcos de círculos**: los pedazos de cada círculo que ningún otro cubre. Así, nos basta (1) encontrar los arcos libres de cada círculo y (2) sumar la integral de línea de cada arco.

## Concepto

Para cada círculo $i$:

1. Si está **contenido** en otro círculo, lo descartamos. Para círculos idénticos, solo sobrevive uno (por ejemplo, el de menor índice).
2. Para cada círculo $j$ que **corta** al círculo $i$, el arco de $i$ tapado por $j$ está centrado en el ángulo $\theta = \operatorname{atan2}(y_j - y_i, x_j - x_i)$ con semiancho
   $$w = \arccos\frac{r_i^2 + d^2 - r_j^2}{2\, r_i\, d}.$$
   El intervalo $[\theta - w, \theta + w]$ lo normalizamos a $[0, 2\pi)$ (partiéndolo en dos si cruza $2\pi$).
3. **Ordenamos** los intervalos y los unimos; los **huecos** entre ellos son los arcos libres.
4. Cada arco libre entre ángulos $t_1$ y $t_2$ aporta a la integral $\frac12 \oint (x\,dy - y\,dx)$:
   $$\tfrac12\Bigl(r^2 (t_2 - t_1) + x_c\, r\,(\sin t_2 - \sin t_1) - y_c\, r\,(\cos t_2 - \cos t_1)\Bigr).$$

El costo es $O(n)$ por círculo para los intervalos, más un ordenamiento: $O(n^2 \log n)$.

## Ejemplo resuelto

**Problema.** Dados $n$ círculos (centro y radio, reales), imprima el área de su unión.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Área de la unión de círculos en O(n^2 log n) con el teorema de Green: el área es la integral de línea sobre la frontera
// de la unión, y la frontera son los arcos de cada círculo que NO están cubiertos por otro círculo.
const double PI = acos(-1.0);
struct C { double x, y, r; };

int main() {
    int n;
    cin >> n;
    vector<C> c(n);
    for (auto &q : c) cin >> q.x >> q.y >> q.r;
    double area = 0;
    for (int i = 0; i < n; i++) {
        bool cubierto = false;
        vector<pair<double, double>> cubiertos;            // intervalos de ángulo [a, b] de c[i] tapados por otros círculos
        for (int j = 0; j < n && !cubierto; j++) {
            if (i == j) continue;
            double d = hypot(c[j].x - c[i].x, c[j].y - c[i].y);
            // c[i] completamente dentro de c[j] (los círculos idénticos: solo "cubre" el de menor índice)
            if (d + c[i].r <= c[j].r + 1e-12 && (c[i].r < c[j].r - 1e-12 || d > 1e-12 || j < i)) { cubierto = true; break; }
            if (d >= c[i].r + c[j].r - 1e-12 || d + c[j].r <= c[i].r + 1e-12) continue;   // disjuntos, o c[j] dentro de c[i]
            // el círculo j tapa un arco de c[i]: centrado en la dirección hacia j, con semiancho 'w' por la ley de cosenos
            double base = atan2(c[j].y - c[i].y, c[j].x - c[i].x);
            double w = acos(max(-1.0, min(1.0, (c[i].r * c[i].r + d * d - c[j].r * c[j].r) / (2 * c[i].r * d))));
            double a = base - w, b = base + w;
            while (a < 0) a += 2 * PI, b += 2 * PI;
            while (a >= 2 * PI) a -= 2 * PI, b -= 2 * PI;
            if (b > 2 * PI) { cubiertos.push_back({a, 2 * PI}); cubiertos.push_back({0, b - 2 * PI}); }
            else cubiertos.push_back({a, b});
        }
        if (cubierto) continue;
        sort(cubiertos.begin(), cubiertos.end());
        // arcos libres = complemento de la unión de los intervalos cubiertos
        double actual = 0;
        auto aporte = [&](double t1, double t2) {          // 1/2 de la integral de (x dy - y dx) sobre el arco t1..t2
            area += 0.5 * (c[i].r * c[i].r * (t2 - t1) + c[i].x * c[i].r * (sin(t2) - sin(t1)) - c[i].y * c[i].r * (cos(t2) - cos(t1)));
        };
        for (auto [a, b] : cubiertos) {
            if (a > actual) aporte(actual, a);
            actual = max(actual, b);
        }
        if (actual < 2 * PI) aporte(actual, 2 * PI);
    }
    printf("%.6f\n", area);
    return 0;
}
```

Comprobé el programa contra la integración numérica de la página anterior y, en parte de los casos, contra una estimación Monte Carlo; también contra casos conocidos (dos círculos idénticos, uno dentro de otro, dos disjuntos). Con 1500 círculos corre en una fracción de segundo cuando los solapamientos son pocos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Polygon Area](https://cses.fi/problemset/task/2191) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Point in Polygon](https://cses.fi/problemset/task/2192) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Amr and Pins](https://codeforces.com/problemset/problem/507/B) | Codeforces 507B | 1400 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Convex Hull](https://cses.fi/problemset/task/2195) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Intersection Points](https://cses.fi/problemset/task/1740) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Minimum Euclidean Distance](https://cses.fi/problemset/task/2194) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Nearest vectors](https://codeforces.com/problemset/problem/598/C) | Codeforces 598C | 2300 | geometría, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Pair Of Lines](https://codeforces.com/problemset/problem/961/D) | Codeforces 961D | 2000 | geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Water Balance](https://codeforces.com/problemset/problem/1299/C) | Codeforces 1299C | 2100 | estructuras de datos, geometría, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Boboniu and String](https://codeforces.com/problemset/problem/1394/C) | Codeforces 1394C | 2600 | búsqueda binaria, geometría, búsqueda ternaria <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [New Year and Castle Construction](https://codeforces.com/problemset/problem/1284/E) | Codeforces 1284E | 2500 | combinatoria, geometría, matemática, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Sum of Prefix Sums](https://codeforces.com/problemset/problem/1303/G) | Codeforces 1303G | 2700 | estructuras de datos, divide y vencerás, geometría, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

!!! note "Sobre estas filas"
    Los problemas de unión de áreas y barrido circular aparecen casi solo en finales y en el *gym*; en CSES y Codeforces hay pocos. Las filas son geometría computacional de dificultad creciente que sirve de base, no problemas de unión de círculos.

## Errores comunes

- **Círculos idénticos**: si ambos se descartan por "estar contenidos" en el otro, el área desaparece; dejemos solo uno.
- **Tangentes**: el arco tapado tiene ancho 0; usemos tolerancias y tratemos las tangencias como "no se cortan".
- **No normalizar los ángulos** al partir un intervalo que cruza $2\pi$.
- **Argumento del `acos` fuera de $[-1, 1]$** por errores de punto flotante: recortémoslo.
- **Mezclar orientaciones**: la integral de línea exige recorrer los arcos **antihorario**.
