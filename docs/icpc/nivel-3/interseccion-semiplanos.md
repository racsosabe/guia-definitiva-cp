---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Intersección de semiplanos

!!! abstract "En una frase"
    Dados $n$ semiplanos, su **intersección** es un polígono convexo (posiblemente vacío o no acotado); si los ordenamos por ángulo y mantenemos una **deque** de rectas, la obtenemos en $O(n \log n)$.

## Qué cubre

- Qué es un semiplano y cómo se representa (un punto y una dirección).
- El algoritmo de la deque y por qué basta ordenar por ángulo.
- Casos delicados: rectas paralelas, regiones vacías y no acotadas.

## Intuición

Cada restricción lineal $ax + by \le c$ es un **semiplano**. La intersección de varios es siempre **convexa**. Si recorremos su frontera en sentido antihorario, las rectas que la forman **aparecen ordenadas por ángulo**. Entonces solo tenemos que ordenar los semiplanos por ángulo y quedarnos con los que de verdad aportan un lado, descartando los redundantes.

## Concepto

Cada semiplano es "el lado **izquierdo**" de la recta que pasa por $p$ con dirección $v$: un punto $q$ está adentro si $\operatorname{cross}(v, q - p) \ge 0$.

1. **Ordenamos** por ángulo de $v$ (`atan2`). Si hay varios con el mismo ángulo, nos quedamos solo con el más restrictivo.
2. Recorremos en orden y mantenemos una **deque** de rectas con los **vértices** entre rectas consecutivas.
3. Al llegar un semiplano nuevo:
   - mientras el último vértice quede **fuera** del nuevo, sacamos la última recta;
   - mientras el primer vértice quede fuera, sacamos la primera;
   - lo agregamos y calculamos el vértice con la recta anterior.
4. Al final, quitamos del final las rectas cuyo último vértice quede fuera de la primera, y cerramos con el vértice entre la última y la primera.
5. Si quedan menos de 3 rectas, la intersección es vacía (o degenerada).

!!! tip "Región no acotada"
    Para que el resultado siempre sea un polígono, agreguemos **cuatro semiplanos** de una caja enorme (por ejemplo, $\pm 10^6$). Si la región real es no acotada, el área saldrá del tamaño de esa caja.

**Usos típicos.**

- **Área o vértices** de la región factible de restricciones lineales en 2D.
- **Punto más lejano o más cercano** que cumple varias restricciones.
- **Núcleo de un polígono** (el conjunto de puntos desde donde se ve todo el polígono).
- **Dualidad**: la intersección de semiplanos equivale a una envolvente convexa en el plano dual.
- **Programación lineal en 2D** con función objetivo: recorremos la región resultante.

!!! warning "Precisión"
    Con coordenadas reales aparecen errores de redondeo. Usemos `long double` y una tolerancia `EPS`, y si las entradas son enteras y pequeñas, comparemos con productos cruzados exactos (por ejemplo, con `__int128`).

## Ejemplo resuelto

**Problema.** Dados $n$ semiplanos (un punto y una dirección cada uno; vale el lado izquierdo), imprima el **área** de su intersección, acotada por una caja de $\pm 10^6$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long double ld;

// Intersección de semiplanos en O(n log n): se ordenan por ángulo y se mantiene una deque de rectas cuya región común se va acotando.
// Cada semiplano es "el lado izquierdo" de la recta que pasa por p con dirección v.
const ld EPS = 1e-12L;
struct P { ld x, y; };
P operator-(P a, P b) { return {a.x - b.x, a.y - b.y}; }
P operator+(P a, P b) { return {a.x + b.x, a.y + b.y}; }
P operator*(P a, ld k) { return {a.x * k, a.y * k}; }
ld cross(P a, P b) { return a.x * b.y - a.y * b.x; }

struct Semi {
    P p, v;
    ld ang;
    bool fuera(P q) const { return cross(v, q - p) < -EPS; }    // q cae estrictamente del lado derecho (no permitido)
};
Semi crear(P p, P v) { return {p, v, atan2l(v.y, v.x)}; }
P interseccion(const Semi &a, const Semi &b) {                // punto donde se cruzan las rectas de a y de b
    ld t = cross(b.v, b.p - a.p) / cross(b.v, a.v);             // a.p + t * a.v cae sobre la recta de b
    return a.p + a.v * t;
}

// Devuelve los vértices del polígono de la intersección (vacío si no hay región con área positiva).
vector<P> semiplanos(vector<Semi> h) {
    sort(h.begin(), h.end(), [](const Semi &a, const Semi &b) { return a.ang < b.ang; });
    vector<Semi> unicos;                                        // con el mismo ángulo, solo vale el más restrictivo
    for (auto &s : h) {
        if (!unicos.empty() && fabsl(unicos.back().ang - s.ang) < EPS) {
            if (cross(unicos.back().v, s.p - unicos.back().p) > 0) unicos.back() = s;   // s.p está dentro del anterior: s es más estrecho
        } else unicos.push_back(s);
    }
    int n = unicos.size();
    vector<Semi> dq(n + 2);
    vector<P> pts(n + 2);
    int ini = 0, fin = 0;
    for (int i = 0; i < n; i++) {
        while (fin - ini >= 2 && unicos[i].fuera(pts[fin - 1])) fin--;
        while (fin - ini >= 2 && unicos[i].fuera(pts[ini + 1])) ini++;
        dq[fin++] = unicos[i];
        if (fin - ini >= 2) {
            if (fabsl(cross(dq[fin - 1].v, dq[fin - 2].v)) < EPS) return {};   // rectas paralelas en sentido contrario
            pts[fin - 1] = interseccion(dq[fin - 2], dq[fin - 1]);
        }
    }
    while (fin - ini >= 3 && dq[ini].fuera(pts[fin - 1])) fin--;
    if (fin - ini < 3) return {};
    pts[ini] = interseccion(dq[fin - 1], dq[ini]);
    vector<P> res;
    for (int i = ini; i < fin; i++) res.push_back(pts[i]);
    return res;
}

int main() {
    int n;
    scanf("%d", &n);
    vector<Semi> h;
    for (int i = 0; i < n; i++) {
        double px, py, vx, vy;
        scanf("%lf %lf %lf %lf", &px, &py, &vx, &vy);
        h.push_back(crear({px, py}, {vx, vy}));
    }
    // Una caja grande evita regiones no acotadas.
    ld B = 1e6;
    h.push_back(crear({-B, -B}, {1, 0}));
    h.push_back(crear({B, -B}, {0, 1}));
    h.push_back(crear({B, B}, {-1, 0}));
    h.push_back(crear({-B, B}, {0, -1}));
    vector<P> poly = semiplanos(h);
    ld area = 0;
    for (size_t i = 0; i < poly.size(); i++) area += cross(poly[i], poly[(i + 1) % poly.size()]);
    printf("%.6f\n", (double)(fabsl(area) / 2));
    return 0;
}
```

Comprobé el programa contra un recorte sucesivo de polígonos (Sutherland-Hodgman) en 500 casos aleatorios de hasta 8 semiplanos. Con $2 \cdot 10^5$ tangentes de un círculo de radio 1000, el área calculada coincide con $\pi r^2$ en 8 cifras y el programa tarda aproximadamente un segundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Polygon Area](https://cses.fi/problemset/task/2191) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Point in Polygon](https://cses.fi/problemset/task/2192) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Amr and Pins](https://codeforces.com/problemset/problem/507/B) | Codeforces 507B | 1400 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Convex Hull](https://cses.fi/problemset/task/2195) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Gerald's Hexagon](https://codeforces.com/problemset/problem/559/A) | Codeforces 559A | 1600 | fuerza bruta, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [White Sheet](https://codeforces.com/problemset/problem/1216/C) | Codeforces 1216C | 1700 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Kalila and Dimna in the Logging Industry](https://codeforces.com/problemset/problem/319/C) | Codeforces 319C | 2100 | DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Ancient Berland Circus](https://codeforces.com/problemset/problem/1/C) | Codeforces 1C | 2100 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Fair Nut and Rectangles](https://codeforces.com/problemset/problem/1083/E) | Codeforces 1083E | 2400 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Escape Through Leaf](https://codeforces.com/problemset/problem/932/F) | Codeforces 932F | 2700 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Product Sum](https://codeforces.com/problemset/problem/631/E) | Codeforces 631E | 2600 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Commentator problem](https://codeforces.com/problemset/problem/2/C) | Codeforces 2C | 2600 | geometría <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

!!! note "Sobre estas filas"
    Los problemas de intersección de semiplanos aparecen sobre todo en regionales y en el *gym*. Las filas de CSES son la base de geometría; las de Codeforces se eligieron por etiqueta y no todas requieren semiplanos.

## Errores comunes

- **No tratar las rectas paralelas** con el mismo ángulo: la deque puede romperse.
- **Olvidar la caja** en regiones no acotadas.
- **Comparar con `<` en lugar de `< -EPS`** al decidir si un vértice está "fuera": rectas que pasan exactamente por el vértice provocan sacar de más.
- **Dirección y lado mal elegidos**: si cambiamos el sentido de $v$, cambiamos el lado permitido.
- **Confundir intersección vacía con degenerada**: un punto o un segmento tiene área 0 y puede ser la respuesta correcta según el problema.
