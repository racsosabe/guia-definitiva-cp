---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Rotating calipers

!!! abstract "En una frase"
    Sobre una envolvente convexa, **dos "calibradores" paralelos** que giran alrededor del polígono recorren todos los pares de puntos antípodas en $O(n)$, y con eso calculamos el **diámetro**, el **ancho** y rectángulos mínimos.

## Qué cubre

- Envolvente convexa (cadena monótona de Andrew) como paso previo.
- Diámetro del conjunto de puntos con dos punteros.
- Otras aplicaciones: ancho mínimo, rectángulo envolvente de área mínima, distancia entre polígonos convexos.

## Intuición

El par de puntos más lejano de un conjunto está siempre en su **envolvente convexa**. Para cada arista de la envolvente, el vértice más lejano de esa arista (su "antípoda") **avanza** en un solo sentido cuando pasamos a la siguiente arista. Es el mismo argumento de dos punteros que en una ventana deslizante, pero en un polígono.

## Concepto

1. Calculamos la envolvente en orden **antihorario** y sin puntos colineales: $O(n \log n)$.
2. Mantenemos un puntero $j$ al vértice más lejano de la arista $(i, i+1)$. Al avanzar $i$, movemos $j$ mientras el **área del triángulo** $(h_i, h_{i+1}, h_{j+1})$ sea mayor que la de $(h_i, h_{i+1}, h_j)$ (mayor área = más lejos de la arista).
3. En cada paso, el candidato a diámetro es la mayor distancia entre $h_j$ y los extremos de la arista.

El total de movimientos de $j$ es $O(n)$, porque da como mucho dos vueltas.

**Casos pequeños.** Con 1 punto el diámetro es 0; con 2, la distancia entre ambos; con puntos todos colineales la envolvente queda con 2 puntos.

!!! tip "Usemos el cuadrado de la distancia"
    Para coordenadas enteras comparemos siempre $d^2$ (en `long long`) y saquemos la raíz solo al imprimir, si hace falta.

## Ejemplo resuelto

**Problema.** Dados $n$ puntos con coordenadas enteras, imprima el **cuadrado** de su diámetro (la mayor distancia entre dos puntos).

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

struct P {
    ll x, y;
    bool operator<(const P &o) const { return x < o.x || (x == o.x && y < o.y); }
    bool operator==(const P &o) const { return x == o.x && y == o.y; }
};
ll cross(P o, P a, P b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
ll d2(P a, P b) { return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y); }

vector<P> envolvente(vector<P> p) {                        // cadena monótona de Andrew: contra el reloj, sin puntos colineales
    sort(p.begin(), p.end());
    p.erase(unique(p.begin(), p.end()), p.end());
    int n = p.size();
    if (n < 3) return p;
    vector<P> h(2 * n);
    int k = 0;
    for (int i = 0; i < n; i++) {
        while (k >= 2 && cross(h[k - 2], h[k - 1], p[i]) <= 0) k--;
        h[k++] = p[i];
    }
    for (int i = n - 2, t = k + 1; i >= 0; i--) {
        while (k >= t && cross(h[k - 2], h[k - 1], p[i]) <= 0) k--;
        h[k++] = p[i];
    }
    h.resize(k - 1);
    return h;
}

int main() {
    int n;
    cin >> n;
    vector<P> p(n);
    for (auto &q : p) cin >> q.x >> q.y;
    vector<P> h = envolvente(p);
    int m = h.size();
    ll mejor = 0;
    if (m == 1) mejor = 0;
    else if (m == 2) mejor = d2(h[0], h[1]);
    else {
        // Rotating calipers: para cada arista i -> i+1, el punto más lejano de esa arista (j) solo avanza en un sentido.
        int j = 1;
        for (int i = 0; i < m; i++) {
            int i2 = (i + 1) % m;
            while (cross(h[i], h[i2], h[(j + 1) % m]) > cross(h[i], h[i2], h[j])) j = (j + 1) % m;   // el área crece: seguir girando
            mejor = max(mejor, max(d2(h[i], h[j]), d2(h[i2], h[j])));
        }
    }
    cout << mejor << "\n";                                 // el cuadrado del diámetro
    return 0;
}
```

Comprobé el programa contra la fuerza bruta en 500 casos con puntos repetidos y colineales.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Convex Hull](https://cses.fi/problemset/task/2195) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Polygon Area](https://cses.fi/problemset/task/2191) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Point in Polygon](https://cses.fi/problemset/task/2192) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Minimum Euclidean Distance](https://cses.fi/problemset/task/2194) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Maximum Manhattan Distances](https://cses.fi/problemset/task/3410) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Line Segment Intersection](https://cses.fi/problemset/task/2190) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Kalila and Dimna in the Logging Industry](https://codeforces.com/problemset/problem/319/C) | Codeforces 319C | 2100 | DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Ancient Berland Circus](https://codeforces.com/problemset/problem/1/C) | Codeforces 1C | 2100 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [The Fair Nut and Rectangles](https://codeforces.com/problemset/problem/1083/E) | Codeforces 1083E | 2400 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Escape Through Leaf](https://codeforces.com/problemset/problem/932/F) | Codeforces 932F | 2700 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Product Sum](https://codeforces.com/problemset/problem/631/E) | Codeforces 631E | 2600 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Commentator problem](https://codeforces.com/problemset/problem/2/C) | Codeforces 2C | 2600 | geometría <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

!!! note "Sobre estas filas"
    Pocos problemas de CSES y Codeforces piden *rotating calipers* de forma explícita (aparecen sobre todo en regionales y en el *gym*). Las filas de CSES son la base de geometría que necesitas antes (envolvente convexa, área, punto en polígono); las de Codeforces se eligieron por etiqueta y no todas usan el diámetro de un polígono.

## Errores comunes

- **Dejar puntos colineales en la envolvente** (usemos `<= 0` al construirla): el puntero puede quedarse atascado.
- **Puntos repetidos**: eliminémoslos antes de construir.
- **No tratar los casos de 1 y 2 vértices**.
- **Recorrer en sentido horario** con el producto cruzado pensado para antihorario: el criterio de área invierte el signo.
- **Usar `double` donde bastan enteros**: perdemos exactitud en los empates.
