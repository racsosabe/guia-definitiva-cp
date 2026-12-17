---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "NG, AL10"
---

# Geometría computacional básica

!!! abstract "En una frase"
    Resolvemos problemas con puntos, vectores y polígonos usando **solo enteros**, con una herramienta central: el producto cruz.

## Qué cubre

- Puntos, vectores y el **producto cruz** (orientación).
- Área de un polígono con la fórmula del zapatero.
- Envolvente convexa en $O(n \log n)$.
- Compresión de coordenadas.

!!! info "Lo que dice el sílabo de la IOI"
    El sílabo incluye la geometría con puntos, vectores, rectas y polígonos, el producto escalar y el cruz, el área de un polígono, la envolvente convexa en $O(n \log n)$, el **barrido de línea** (*sweep line*) y la compresión de coordenadas. Pide **preferir enteros**: los flotantes se evitan porque acumulan errores. Excluye la geometría en 3 o más dimensiones y la trigonometría.

## Intuición

Para saber si al ir de $A$ a $B$ y luego a $C$ giramos a la **izquierda** o a la **derecha**, no hace falta ningún ángulo: nos basta un número, el producto cruz. Casi todo en geometría computacional se reduce a hacerse esa pregunta muchas veces.

## Concepto

**Producto cruz.** Para tres puntos $A$, $B$, $C$:

$$\text{cruz}(A, B, C) = (B_x - A_x)(C_y - A_y) - (B_y - A_y)(C_x - A_x)$$

- $> 0$: $C$ está a la **izquierda** de $A \to B$ (giro antihorario).
- $< 0$: $C$ está a la **derecha** (giro horario).
- $= 0$: los tres puntos están en la **misma recta**.

Con coordenadas enteras, el resultado es exacto. Su valor absoluto es el **doble del área** del triángulo $ABC$.

**Área de un polígono (fórmula del zapatero).** Para los vértices $P_0, \dots, P_{k-1}$ en orden:

$$2 \cdot \text{área} = \left| \sum_{i=0}^{k-1} (x_i \, y_{i+1} - x_{i+1} \, y_i) \right|, \qquad P_k = P_0$$

Calculamos el **doble** del área, que siempre es entero.

**Envolvente convexa (*convex hull*).** Es el polígono convexo más chico que contiene todos los puntos, como una liga estirada alrededor de clavos. El algoritmo de **Andrew** (cadena monótona):

1. Ordenamos los puntos por $x$ (y luego por $y$).
2. Recorremos de izquierda a derecha armando la cadena **inferior**: antes de agregar un punto, sacamos el último mientras el giro **no sea a la izquierda** (`cruz <= 0`).
3. Repetimos de derecha a izquierda para la cadena **superior**.

Cuesta $O(n \log n)$, dominado por el ordenamiento.

**Compresión de coordenadas.** Si los valores son enormes (hasta $10^9$) pero solo importa su **orden**, los cambiamos por su posición en la lista ordenada y sin repetidos: $100, 5, 100, 7, 5$ pasa a $3, 1, 3, 2, 1$. Nos sirve cuando queremos usar un arreglo, un [Fenwick](fenwick.md) o un barrido de línea sobre coordenadas grandes.

**Barrido de línea (*sweep line*).** Imaginemos una línea vertical que se mueve de izquierda a derecha, y procesemos los **eventos** (por ejemplo, "empieza un segmento" o "termina un segmento") en orden de $x$, manteniendo un conjunto con lo que la línea cruza en ese momento. Es una idea general más que un algoritmo.

## Ejemplo resuelto 1: envolvente convexa y área

**Problema.** Dados $n$ puntos con coordenadas enteras, imprima cuántos vértices tiene su envolvente convexa (sin contar puntos que quedan en medio de un lado) y su área.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using P = pair<ll, ll>;

ll cruz(P a, P b, P c) {
    return (b.first - a.first) * (c.second - a.second)
         - (b.second - a.second) * (c.first - a.first);
}

vector<P> envolvente(vector<P> p) {
    sort(p.begin(), p.end());
    p.erase(unique(p.begin(), p.end()), p.end());
    int n = p.size();
    if (n <= 2) return p;

    vector<P> h(2 * n);
    int k = 0;
    for (int i = 0; i < n; i++) {                       // cadena inferior
        while (k >= 2 && cruz(h[k - 2], h[k - 1], p[i]) <= 0) k--;
        h[k++] = p[i];
    }
    for (int i = n - 2, t = k + 1; i >= 0; i--) {       // cadena superior
        while (k >= t && cruz(h[k - 2], h[k - 1], p[i]) <= 0) k--;
        h[k++] = p[i];
    }
    h.resize(k - 1);                                    // el último punto repite al primero
    return h;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<P> p(n);
    for (auto &[x, y] : p) cin >> x >> y;

    vector<P> h = envolvente(p);
    ll doble = 0;
    int k = h.size();
    for (int i = 0; i < k; i++) {
        P a = h[i], b = h[(i + 1) % k];
        doble += a.first * b.second - b.first * a.second;
    }
    doble = llabs(doble);

    cout << k << "\n";
    cout << doble / 2 << (doble % 2 ? ".5" : ".0") << "\n";
    return 0;
}
```

Con los puntos `(0,0)`, `(4,0)`, `(4,4)`, `(0,4)` y `(2,2)`, el programa imprime `4` y `16.0`. Con `(0,0)`, `(1,0)` y `(0,1)`, imprime `3` y `0.5`. Complejidad: $O(n \log n)$.

## Ejemplo resuelto 2: compresión de coordenadas

**Problema.** Dados $n$ valores, reemplace cada uno por su posición (empezando en 1) entre los valores distintos ordenados.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    vector<long long> v = a;
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());

    for (int i = 0; i < n; i++) {
        int pos = lower_bound(v.begin(), v.end(), a[i]) - v.begin() + 1;
        cout << pos << (i + 1 < n ? " " : "\n");
    }
    return 0;
}
```

Con `5` y `100 5 100 7 5`, el programa imprime `3 1 3 2 1`. Complejidad: $O(n \log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Point Location Test](https://cses.fi/problemset/task/2189) | CSES | n/d | usa solo el producto cruz. |
| <input type="checkbox" disabled> | Fácil | [New Year and North Pole](https://codeforces.com/problemset/problem/750/B) | Codeforces 750B | 1300 | geometría, implementación |
| <input type="checkbox" disabled> | Fácil | [Triangle](https://codeforces.com/problemset/problem/18/A) | Codeforces 18A | 1500 | fuerza bruta, geometría |
| <input type="checkbox" disabled> | Medio | [Polygon Area](https://cses.fi/problemset/task/2191) | CSES | n/d | la fórmula del zapatero. |
| <input type="checkbox" disabled> | Medio | [Line Segment Intersection](https://cses.fi/problemset/task/2190) | CSES | n/d | ¿se cruzan dos segmentos? (casos de puntos en una misma recta). |
| <input type="checkbox" disabled> | Medio | [Convex Hull](https://cses.fi/problemset/task/2195) | CSES | n/d | es el primer ejemplo. |
| <input type="checkbox" disabled> | Difícil | [Point in Polygon](https://cses.fi/problemset/task/2192) | CSES | n/d | ¿un punto está dentro, fuera o en el borde de un polígono? |
| <input type="checkbox" disabled> | Difícil | [Ancient Berland Circus](https://codeforces.com/problemset/problem/1/C) | Codeforces 1C | 2100 | geometría, matemática |
| <input type="checkbox" disabled> | Difícil | [Polygons](https://codeforces.com/problemset/problem/166/B) | Codeforces 166B | 2100 | geometría, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [Minimum Euclidean Distance](https://cses.fi/problemset/task/2194) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Commentator problem](https://codeforces.com/problemset/problem/2/C) | Codeforces 2C | 2600 | geometría |
| <input type="checkbox" disabled> | Muy difícil | [Tavas and Pashmaks](https://codeforces.com/problemset/problem/535/E) | Codeforces 535E | 2600 | geometría, matemática |

## Errores comunes

- Usar `double` y `atan2` para decidir giros: los errores de redondeo dan resultados incorrectos. Mejor usemos el producto cruz con enteros.
- Usar `int` en el producto cruz: con coordenadas de $10^9$ el resultado llega a $10^{18}$ y necesita `long long`; si hay coordenadas de hasta $2 \times 10^9$, ya no cabe.
- Olvidar los **puntos repetidos** o **todos los puntos en una misma recta**: la envolvente puede tener 1 o 2 puntos.
- Tratar `cruz == 0` como giro válido en la envolvente: deja puntos "en medio de un lado". Por eso usamos `<= 0` para quitarlos.
- Dividir el área entre 2 antes de tiempo y perder la mitad: guardemos el **doble del área**.
