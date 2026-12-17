---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Geometría: producto escalar, rectas y polígonos

!!! abstract "En una frase"
    El **producto escalar** mide el ángulo y las proyecciones, el **producto cruz** la orientación; con ellos resolvemos rectas, intersecciones, reflejos y la pertenencia de un punto a un polígono, con enteros siempre que se pueda.

## Qué cubre

- Producto escalar: ángulos, proyección y reflexión.
- Intersección de rectas.
- Punto dentro de un polígono (rayo), con la frontera incluida.

## Intuición

En [Geometría computacional básica](geometria.md) vimos el **producto cruz** $a \times b = a_x b_y - a_y b_x$, que dice si $b$ gira a la izquierda o a la derecha de $a$. Ahora nos falta su compañero:

$$a \cdot b = a_x b_x + a_y b_y = |a|\,|b| \cos\theta$$

- $a \cdot b > 0$: ángulo agudo; $= 0$: perpendiculares; $< 0$: obtuso.
- $a \cdot a = |a|^2$ evita calcular raíces.

!!! tip "Regla de oro"
    Mientras podamos, trabajemos con **enteros** y comparemos cuadrados. Los `double` los dejamos para el final, para imprimir.

## Concepto

**Proyección.** La proyección de $p$ sobre la recta por $a$ y $b$ es $a + t\,(b - a)$ con

$$t = \frac{(p - a)\cdot(b - a)}{(b - a)\cdot(b - a)}$$

**Reflexión.** Si $q$ es la proyección de $p$, el reflejo es $p' = 2q - p$.

**Distancia de $p$ a la recta $ab$:** $\dfrac{|(b - a) \times (p - a)|}{|b - a|}$. A un **segmento**: si $t \in [0, 1]$, es la anterior; si no, la menor distancia a los extremos.

**Intersección de rectas.** Con $p_1 + t\,d_1$ y $p_2 + s\,d_2$: si $d_1 \times d_2 = 0$ son paralelas; si no,

$$t = \frac{(p_2 - p_1) \times d_2}{d_1 \times d_2}$$

**Punto en polígono.** Trazamos un rayo horizontal desde $p$ y contamos cuántos lados cruza: **impar** significa dentro. Hay dos detalles que arruinan casi todas las implementaciones:

- Un rayo que pasa por un **vértice** puede contarse dos veces. Lo evitamos con la convención "un lado cruza la altura de $p$ si un extremo está **estrictamente arriba** y el otro no": `(a.y > p.y) != (b.y > p.y)`.
- La **frontera** se detecta aparte: $p$ está en el segmento $ab$ si $(b - a) \times (p - a) = 0$ y $(p - a) \cdot (p - b) \le 0$.

El cruce lo decidimos **sin dividir**, mirando el signo del producto cruz.

## Ejemplo resuelto

**Problema.** Dado un polígono simple y varios puntos, diga si cada punto está `DENTRO`, `FUERA` o en la `FRONTERA`. Además, proyecte y refleje un punto sobre una recta, y corte dos rectas.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

struct P {
    ll x, y;
    P operator-(P o) const { return {x - o.x, y - o.y}; }
};
ll cross(P a, P b) { return a.x * b.y - a.y * b.x; }   // > 0 si b está a la izquierda de a
ll dot(P a, P b) { return a.x * b.x + a.y * b.y; }      // > 0 si el ángulo es agudo, 0 si recto, < 0 si obtuso

// ¿p está sobre el segmento ab? (colineal y dentro de la caja)
bool en_segmento(P a, P b, P p) {
    return cross(b - a, p - a) == 0 && dot(p - a, p - b) <= 0;
}

// Punto en polígono (cualquier polígono simple), con enteros exactos: 0 fuera, 1 dentro, 2 en la frontera.
// Se cuenta cuántas veces un rayo horizontal hacia la derecha cruza el borde.
int en_poligono(const vector<P> &poly, P p) {
    int n = poly.size(), cruces = 0;
    for (int i = 0; i < n; i++) {
        P a = poly[i], b = poly[(i + 1) % n];
        if (en_segmento(a, b, p)) return 2;
        // la arista cruza la altura de p si sus extremos están a lados distintos (con la convención "arriba incluye, abajo no")
        if ((a.y > p.y) != (b.y > p.y)) {
            // ¿el cruce está a la derecha de p?  Se evita dividir comparando signos con cross.
            ll c = cross(b - a, p - a);
            if ((c > 0) == (b.y > a.y)) cruces++;
        }
    }
    return cruces % 2;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<P> poly(n);
    for (auto &p : poly) cin >> p.x >> p.y;
    while (q--) {
        P p;
        cin >> p.x >> p.y;
        int r = en_poligono(poly, p);
        cout << (r == 2 ? "FRONTERA" : r ? "DENTRO" : "FUERA") << "\n";
    }

    // Recta por a y b, y proyección / reflexión de un punto (reales).
    // Parametrizar: a + t (b - a); la proyección de p tiene t = dot(p - a, b - a) / |b - a|^2.
    P a = {0, 0}, b = {4, 0}, p = {1, 3};
    double t = (double)dot(p - a, b - a) / dot(b - a, b - a);
    double px = a.x + t * (b.x - a.x), py = a.y + t * (b.y - a.y);
    printf("proyeccion %.2f %.2f\n", px, py);                       // (1, 0)
    printf("reflexion %.2f %.2f\n", 2 * px - p.x, 2 * py - p.y);    // (1, -3)

    // Intersección de dos rectas p1 + t d1 y p2 + s d2: t = cross(p2 - p1, d2) / cross(d1, d2)
    P p1 = {0, 0}, d1 = {2, 2}, p2 = {0, 4}, d2 = {2, -2};
    ll den = cross(d1, d2);
    if (den == 0) puts("paralelas");
    else {
        double tt = (double)cross(p2 - p1, d2) / den;
        printf("interseccion %.2f %.2f\n", p1.x + tt * d1.x, p1.y + tt * d1.y);   // (2, 2)
    }
    return 0;
}
```

Probé la pertenencia contra una versión independiente (suma de ángulos) en cientos de polígonos aleatorios y puntos, frontera incluida.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Point Location Test](https://cses.fi/problemset/task/2189) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Polygon Area](https://cses.fi/problemset/task/2191) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Fancy Fence](https://codeforces.com/problemset/problem/270/A) | Codeforces 270A | 1100 | geometría, implementación, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Line Segment Intersection](https://cses.fi/problemset/task/2190) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Point in Polygon](https://cses.fi/problemset/task/2192) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Amr and Pins](https://codeforces.com/problemset/problem/507/B) | Codeforces 507B | 1400 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Ancient Berland Circus](https://codeforces.com/problemset/problem/1/C) | Codeforces 1C | 2100 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Blackslex and Girls](https://codeforces.com/problemset/problem/2179/E) | Codeforces 2179E | 1800 | constructivo, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [View Angle](https://codeforces.com/problemset/problem/257/C) | Codeforces 257C | 1800 | fuerza bruta, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Divide Points](https://codeforces.com/problemset/problem/1270/E) | Codeforces 1270E | 2300 | constructivo, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Fractal Origami](https://codeforces.com/problemset/problem/1924/C) | Codeforces 1924C | 2400 | geometría, matemática, matrices <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The Child and Sequence](https://codeforces.com/problemset/problem/438/D) | Codeforces 438D | 2300 | estructuras de datos, matemática <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Contar dos veces un vértice** o saltarse un lado horizontal: usemos la regla de la altura estricta.
- **Olvidar la frontera**: depende del enunciado, pero tenemos que decidirlo explícitamente.
- **Comparar `double` con `==`**: usemos una tolerancia (`1e-9`) o, mejor, enteros.
- **Dividir antes de comparar** en la intersección: se pierde exactitud, así que comparemos productos cruzados.
- **Confundir producto escalar y cruz**: el escalar mide "cuánto apuntan en la misma dirección"; el cruz, "cuánto giran".
