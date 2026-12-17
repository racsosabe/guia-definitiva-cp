---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Teorema de Pick y área numérica

!!! abstract "En una frase"
    El **teorema de Pick** relaciona el área de un polígono de vértices enteros con sus puntos enteros interiores y de frontera; y cuando el área no tiene fórmula cerrada, la **integración numérica** (regla de Simpson adaptativa) la aproxima con la precisión que pidamos.

## Qué cubre

- Pick: $A = I + B/2 - 1$, y cómo contar $B$ con el MCD.
- Área con signo (fórmula del zapatero) y su relación con Pick.
- Simpson adaptativo y su uso con la "longitud cubierta" para uniones de figuras.

## Intuición

- **Pick**: contar puntos enteros dentro de un polígono parece requerir recorrer una grilla, pero Pick lo reduce a **dos números fáciles**: el área (producto cruzado) y los puntos de la frontera (MCD por arista).
- **Área numérica**: si el área es la integral de una función $f(x)$ ("cuánta longitud vertical ocupa la figura en $x$"), y $f$ se puede **evaluar** aunque no integrar, nos basta una regla numérica.

## Concepto

### Teorema de Pick

Para un polígono simple con vértices enteros:

$$A = I + \frac{B}{2} - 1 \quad\Longrightarrow\quad I = \frac{2A - B + 2}{2}$$

- $2A$ lo calculamos como la suma $\sum (x_i y_{i+1} - x_{i+1} y_i)$ en valor absoluto, entero.
- $B = \sum \gcd(|\Delta x|, |\Delta y|)$ sobre las aristas: una arista aporta tantos puntos enteros (sin contar el inicial) como ese MCD.

### Regla de Simpson

Sobre un intervalo $[a, b]$ con punto medio $m$:

$$\int_a^b f \approx \frac{b - a}{6}\,\bigl(f(a) + 4 f(m) + f(b)\bigr)$$

La versión **adaptativa** parte el intervalo en dos, compara la suma de las dos mitades con el cálculo del intervalo entero, y solo sigue dividiendo donde la diferencia es grande. Una extrapolación de Richardson mejora la precisión.

!!! warning "Funciones no suaves"
    Simpson supone una $f$ suave. Si hay esquinas (donde cambia qué figuras se solapan), partamos primero el rango en tramos, o agreguemos los puntos de quiebre como límites de integración.

### Unión de figuras

El área de la unión de círculos, elipses o polígonos se puede escribir como $\int L(x)\,dx$, donde $L(x)$ es la longitud **de la unión de los intervalos verticales** que las figuras ocupan en $x$. $L$ la evaluamos en $O(n \log n)$ ordenando los intervalos.

## Ejemplo resuelto

### Pick

**Problema.** Dado un polígono simple de vértices enteros, imprima $2A$, los puntos de la frontera y los puntos enteros del interior.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Teorema de Pick: para un polígono simple con vértices enteros, A = I + B/2 - 1, donde I son los puntos
// enteros en el interior y B los de la frontera.  =>  I = (2A - B + 2) / 2.
int main() {
    int n;
    cin >> n;
    vector<ll> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    ll doble_area = 0, frontera = 0;
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        doble_area += x[i] * y[j] - x[j] * y[i];           // fórmula del área de Gauss (2A, con signo)
        frontera += __gcd(llabs(x[j] - x[i]), llabs(y[j] - y[i]));   // la arista pasa por gcd(|dx|, |dy|) puntos nuevos
    }
    doble_area = llabs(doble_area);
    ll interior = (doble_area - frontera + 2) / 2;
    cout << doble_area << " " << frontera << " " << interior << "\n";
    return 0;
}
```

Comprobé el programa contra un conteo directo en una grilla (con un criterio de ángulo total) en 300 polígonos aleatorios.

### Simpson

**Problema.** Imprima el área del semicírculo unitario (que debe dar $\pi/2$) y el área de la unión de $n$ círculos dados.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Integración numérica: regla de Simpson adaptativa. Sirve para áreas bajo curvas y, con una función que mide
// la longitud cubierta por figuras en cada x, para el área de uniones complicadas.
double simpson(double a, double b, double fa, double fm, double fb) {
    return (b - a) / 6 * (fa + 4 * fm + fb);
}

double adaptativo(const function<double(double)> &f, double a, double b, double fa, double fm, double fb, double todo, double eps, int prof) {
    double m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2;
    double flm = f(lm), frm = f(rm);
    double izq = simpson(a, m, fa, flm, fm), der = simpson(m, b, fm, frm, fb);
    if (prof <= 0 || fabs(izq + der - todo) <= 15 * eps) return izq + der + (izq + der - todo) / 15;   // extrapolación de Richardson
    return adaptativo(f, a, m, fa, flm, fm, izq, eps / 2, prof - 1) + adaptativo(f, m, b, fm, frm, fb, der, eps / 2, prof - 1);
}

double integrar(const function<double(double)> &f, double a, double b, double eps = 1e-9) {
    double fa = f(a), fb = f(b), fm = f((a + b) / 2);
    return adaptativo(f, a, b, fa, fm, fb, simpson(a, b, fa, fm, fb), eps, 40);
}

int main() {
    // 1) El área de un semicírculo unitario: pi / 2.
    printf("%.8f\n", integrar([](double x) { return sqrt(max(0.0, 1 - x * x)); }, -1, 1));

    // 2) Área de la unión de varios círculos: en cada x, la unión de los intervalos verticales [cy - h, cy + h].
    int n;
    cin >> n;
    vector<array<double, 3>> c(n);
    for (auto &q : c) cin >> q[0] >> q[1] >> q[2];
    double xmin = 1e18, xmax = -1e18;
    for (auto &q : c) xmin = min(xmin, q[0] - q[2]), xmax = max(xmax, q[0] + q[2]);
    auto longitud = [&](double x) {
        vector<pair<double, double>> iv;
        for (auto &q : c)
            if (fabs(x - q[0]) < q[2]) {
                double h = sqrt(q[2] * q[2] - (x - q[0]) * (x - q[0]));
                iv.push_back({q[1] - h, q[1] + h});
            }
        sort(iv.begin(), iv.end());
        double total = 0, fin = -1e18;
        for (auto [a, b] : iv) {
            if (b > fin) { total += b - max(a, fin); fin = b; }
        }
        return total;
    };
    // la función no es suave donde cambia el orden de los intervalos: se parte el rango en tramos antes de integrar
    double res = 0;
    int tramos = 200;
    for (int i = 0; i < tramos; i++) res += integrar(longitud, xmin + (xmax - xmin) * i / tramos, xmin + (xmax - xmin) * (i + 1) / tramos, 1e-10);
    printf("%.6f\n", res);
    return 0;
}
```

El área del semicírculo sale como $1{,}57079633$, y la unión de círculos coincide con el resultado de otro método exacto (ver la página de **unión de círculos**) y con una estimación Monte Carlo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Polygon Area](https://cses.fi/problemset/task/2191) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Rudolph and Christmas Tree](https://codeforces.com/problemset/problem/1846/D) | Codeforces 1846D | 1200 | constructivo, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Satyam and Counting](https://codeforces.com/problemset/problem/2009/D) | Codeforces 2009D | 1400 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Polygon Lattice Points](https://cses.fi/problemset/task/2193) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Circle Game](https://codeforces.com/problemset/problem/1451/D) | Codeforces 1451D | 1700 | juegos, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Bessie's Birthday Cake (Hard Version)](https://codeforces.com/problemset/problem/1942/C2) | Codeforces 1942C2 | 1700 | geometría, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Divide Points](https://codeforces.com/problemset/problem/1270/E) | Codeforces 1270E | 2300 | constructivo, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Not So Simple Polygon Embedding](https://codeforces.com/problemset/problem/1354/C2) | Codeforces 1354C2 | 2000 | búsqueda binaria, fuerza bruta, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Ghosts](https://codeforces.com/problemset/problem/975/D) | Codeforces 975D | 2000 | geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [New Year and Castle Construction](https://codeforces.com/problemset/problem/1284/E) | Codeforces 1284E | 2500 | combinatoria, geometría, matemática, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The Sum of the k-th Powers](https://codeforces.com/problemset/problem/622/F) | Codeforces 622F | 2600 | matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Kuroni and the Punishment](https://codeforces.com/problemset/problem/1305/F) | Codeforces 1305F | 2500 | matemática, teoría de números, probabilidades <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Pick con polígonos no simples o con huecos**: la fórmula solo vale para polígonos simples sin huecos.
- **Olvidar el valor absoluto del área con signo**.
- **Usar `abs` sobre `long long` con la versión de enteros**: usemos `llabs`.
- **Simpson con una tolerancia demasiado pequeña** o profundidad ilimitada: el tiempo explota; fijemos un máximo de profundidad.
- **Integrar sobre un rango con puntos de quiebre sin partirlo**: el error no converge.
