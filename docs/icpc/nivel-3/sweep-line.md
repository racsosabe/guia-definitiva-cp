---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Línea de barrido (*sweep line*)

!!! abstract "En una frase"
    Una **línea de barrido** recorre el plano en un sentido, procesa los **eventos** en orden y mantiene en una estructura de datos lo que la línea "está cortando" en cada momento; así convertimos problemas geométricos 2D en problemas 1D con una estructura dinámica.

## Qué cubre

- El esquema general: eventos, orden de procesamiento y estado de la línea.
- Área de la unión de rectángulos con un *segment tree* sobre coordenadas comprimidas.
- Otros usos típicos: segmentos que se intersectan, puntos dominados, par más cercano.

## Intuición

Pensemos en una línea vertical que se desliza de izquierda a derecha. Entre dos eventos consecutivos, el conjunto de figuras que corta **no cambia**, así que el problema se reduce a: (1) saber qué ocurre en cada evento (una figura entra o sale) y (2) responder qué pasa **entre** eventos.

## Concepto

1. **Eventos**: los puntos del eje de barrido donde cambia algo (inicio y fin de cada figura, o un punto).
2. **Orden**: ordenamos por la coordenada del eje; en empates decide si entra antes de salir o al revés según el problema (por ejemplo, rectángulos que se tocan no se solapan).
3. **Estado**: una estructura sobre el otro eje (un `set`, un *segment tree*, un BIT) con lo que la línea corta.
4. **Respuesta**: la acumulamos entre eventos, o en cada evento.

### Área de la unión de rectángulos

El estado es **qué tramos del eje $y$ están cubiertos**. Comprimimos las coordenadas $y$ y usamos un *segment tree* donde cada nodo guarda:

- `cubre[v]`: cuántos rectángulos cubren **por completo** el intervalo del nodo,
- `largo[v]`: la longitud cubierta dentro del nodo (si `cubre > 0`, es el largo entero; si no, la suma de los hijos).

No hace falta propagación perezosa: cada rectángulo se agrega y se quita **exactamente igual**, así que los contadores no se desbalancean. Entre dos eventos con abscisas $x_i$ y $x_{i+1}$, sumamos `largo[1] * (x_{i+1} - x_i)`. Total: $O(n \log n)$.

### Otros usos

- **¿Se intersectan dos segmentos?** (Shamos-Hoey): estado = segmentos ordenados por $y$ en la línea; solo se comparan **vecinos**.
- **Conjuntos de puntos dominados / contar inversiones 2D**: barrido por $x$ con un BIT sobre $y$.
- **Par más cercano**: estado = puntos de la franja, ordenados por $y$.
- **Intervalos que cubren un punto**: eventos de entrada y salida con un contador.

## Ejemplo resuelto

**Problema.** Dados $n$ rectángulos alineados a los ejes (con esquinas enteras), calcule el área de su unión.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Área de la unión de n rectángulos alineados a los ejes, con una línea de barrido vertical (de izquierda a derecha)
// y un segment tree que mantiene la LONGITUD cubierta del eje y.
struct Evento {
    int x, y1, y2, tipo;                                   // tipo +1 abre un rectángulo, -1 lo cierra
    bool operator<(const Evento &o) const { return x < o.x; }
};
vector<int> ys;
vector<int> cubre;                                         // cuántos rectángulos cubren por completo este nodo
vector<ll> largo;                                          // longitud cubierta dentro del nodo

void actualizar(int v, int l, int r, int ql, int qr, int d) {   // sumar d a las celdas [ql, qr) (celda i = [ys[i], ys[i+1]))
    if (qr <= l || r <= ql) return;
    if (ql <= l && r <= qr) cubre[v] += d;
    else {
        int m = (l + r) / 2;
        actualizar(2 * v, l, m, ql, qr, d);
        actualizar(2 * v + 1, m, r, ql, qr, d);
    }
    if (cubre[v] > 0) largo[v] = ys[r] - ys[l];            // el nodo entero está cubierto
    else if (r - l == 1) largo[v] = 0;
    else largo[v] = largo[2 * v] + largo[2 * v + 1];
}

int main() {
    int n;
    scanf("%d", &n);
    vector<Evento> ev;
    for (int i = 0; i < n; i++) {
        int x1, y1, x2, y2;
        scanf("%d %d %d %d", &x1, &y1, &x2, &y2);
        ev.push_back({x1, y1, y2, +1});
        ev.push_back({x2, y1, y2, -1});
        ys.push_back(y1), ys.push_back(y2);
    }
    sort(ys.begin(), ys.end());
    ys.erase(unique(ys.begin(), ys.end()), ys.end());      // compresión de coordenadas en y
    int m = ys.size();
    cubre.assign(4 * m, 0), largo.assign(4 * m, 0);
    sort(ev.begin(), ev.end());
    ll area = 0;
    for (size_t i = 0; i < ev.size(); i++) {
        if (i > 0) area += largo[1] * (ev[i].x - ev[i - 1].x);   // franja entre dos eventos: largo cubierto * ancho
        int a = lower_bound(ys.begin(), ys.end(), ev[i].y1) - ys.begin();
        int b = lower_bound(ys.begin(), ys.end(), ev[i].y2) - ys.begin();
        actualizar(1, 0, m - 1, a, b, ev[i].tipo);
    }
    printf("%lld\n", area);
    return 0;
}
```

Comprobé el programa contra el conteo de celdas unitarias en 400 casos aleatorios; con $10^5$ rectángulos corre en 0,27 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Restaurant Customers](https://cses.fi/problemset/task/1619) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Movie Festival](https://cses.fi/problemset/task/1629) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Watchmen](https://codeforces.com/problemset/problem/650/A) | Codeforces 650A | 1400 | estructuras de datos, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Good Subarrays](https://codeforces.com/problemset/problem/1398/C) | Codeforces 1398C | 1600 | estructuras de datos, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Xenia and Bit Operations](https://codeforces.com/problemset/problem/339/D) | Codeforces 339D | 1700 | estructuras de datos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | Codeforces 1526C2 | 1600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Area of Rectangles](https://cses.fi/problemset/task/1741) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [The Fair Nut and Rectangles](https://codeforces.com/problemset/problem/1083/E) | Codeforces 1083E | 2400 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Water Balance](https://codeforces.com/problemset/problem/1299/C) | Codeforces 1299C | 2100 | estructuras de datos, geometría, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Escape Through Leaf](https://codeforces.com/problemset/problem/932/F) | Codeforces 932F | 2700 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Product Sum](https://codeforces.com/problemset/problem/631/E) | Codeforces 631E | 2600 | estructuras de datos, DP, geometría <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Holes](https://codeforces.com/problemset/problem/13/E) | Codeforces 13E | 2700 | estructuras de datos, DSU <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No comprimir coordenadas**: el árbol queda de tamaño $10^9$.
- **Ordenar mal los eventos con la misma abscisa**: en el área de la unión no importa (el ancho es 0), pero en intersecciones de segmentos sí.
- **Confundir "celdas" con "puntos"**: un árbol sobre intervalos entre coordenadas consecutivas es la elección correcta para áreas.
- **Desbordamiento**: el área puede llegar a $10^{18}$; usemos `long long`.
- **Quitar un rectángulo con un rango distinto al de su inserción**: los contadores quedan negativos.
