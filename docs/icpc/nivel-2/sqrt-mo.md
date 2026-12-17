---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Descomposición en raíz, algoritmo de Mo y mínimo deslizante

!!! abstract "En una frase"
    Si partimos el arreglo en bloques de tamaño $\sqrt{n}$, obtenemos operaciones de $O(\sqrt{n})$ para problemas donde no hay estructura "bonita"; con el algoritmo de **Mo** respondemos consultas de rango *offline* reordenándolas, y con la **cola monótona** obtenemos el mínimo de cada ventana en $O(n)$.

## Qué cubre

- Descomposición en raíz con actualización de rango perezosa por bloque.
- Algoritmo de Mo: consultas de rango sin actualizaciones, en $O((n + q)\sqrt{n})$.
- Mínimo (o máximo) de cada ventana deslizante con una cola doble.

## Intuición

Hay consultas de rango que no encajan en un Fenwick ni en un *segment tree*: "¿cuántos valores **distintos** hay en $[l, r]$?" no se combina bien a partir de dos mitades. Pero si ya conocemos la respuesta de $[l, r]$, pasar a $[l, r+1]$ o $[l+1, r]$ es **barato**. Entonces, Mo ordena las consultas para que el puntero se mueva poco.

## Concepto

### Descomposición en raíz

Dividimos el arreglo en bloques de tamaño $B \approx \sqrt{n}$ y guardamos un resumen por bloque (suma, mínimo, etc.). Una operación de rango toca:

- como mucho dos bloques **parciales**, elemento por elemento: $O(B)$;
- los bloques **completos** de en medio, en $O(1)$ cada uno (usando un valor perezoso por bloque): $O(n / B)$.

Con $B = \sqrt{n}$, cada operación cuesta $O(\sqrt{n})$. Es más lenta que un *segment tree*, pero **más flexible**: el resumen del bloque puede ser casi cualquier cosa (moda, orden, un `bitset`).

### Algoritmo de Mo

1. Leemos todas las consultas $(l, r)$ (modo *offline*).
2. Las ordenamos por el **bloque** de $l$ (tamaño $B$) y, dentro del bloque, por $r$ (en zigzag).
3. Movemos dos punteros $L, R$ de una consulta a la siguiente, agregando y quitando elementos y manteniendo la respuesta actual.

El puntero $R$ se mueve $O(n)$ por bloque, así que $O(n \cdot n/B)$ en total; $L$ se mueve $O(B)$ por consulta: $O(qB)$. Con $B = n / \sqrt{q}$, el total es $O(n\sqrt{q})$.

!!! warning "El orden de movimiento importa"
    Primero **expandimos** ($L$ hacia la izquierda y $R$ hacia la derecha) y después **contraemos**. Si contraemos primero, el rango actual puede quedar con $L > R$ y el contador pasa por valores negativos.

Funciona cuando se puede **agregar y quitar** un elemento en $O(1)$: contar distintos, sumar con repeticiones, etc.

### Mínimo deslizante (cola monótona)

Para el mínimo de cada ventana de largo $k$ mantenemos una cola doble de **índices** con los valores **crecientes**. Cuando llega un nuevo elemento, sacamos del final los que son $\ge$ que él (nunca serán el mínimo, porque él es menor y sale después); el frente es el mínimo, y lo sacamos cuando sale de la ventana. Cada índice entra y sale una vez: $O(n)$.

## Ejemplo resuelto

### Suma de rango con actualización de rango, por bloques

**Problema.** Dado un arreglo y operaciones: sumar $v$ a todos los elementos de $[l, r]$, o consultar la suma de $[l, r]$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Descomposición en raíz: el arreglo se parte en bloques de tamaño B ~ sqrt(n).
// Suma de rango y suma sobre un rango: cada operación toca O(sqrt n) elementos y bloques.
int n, B;
vector<ll> a, suma_bloque, lazy;                           // lazy[b] se suma a TODO el bloque b

void sumar(int l, int r, ll v) {                           // a[i] += v para l <= i <= r
    int bl = l / B, br = r / B;
    if (bl == br) {
        for (int i = l; i <= r; i++) a[i] += v, suma_bloque[bl] += v;
        return;
    }
    for (int i = l; i < (bl + 1) * B; i++) a[i] += v, suma_bloque[bl] += v;      // pedazo parcial izquierdo
    for (int b = bl + 1; b < br; b++) lazy[b] += v, suma_bloque[b] += v * B;     // bloques completos: O(1) cada uno
    for (int i = br * B; i <= r; i++) a[i] += v, suma_bloque[br] += v;           // pedazo parcial derecho
}

ll consulta(int l, int r) {                                // suma de a[l..r]
    int bl = l / B, br = r / B;
    ll s = 0;
    if (bl == br) {
        for (int i = l; i <= r; i++) s += a[i] + lazy[bl];
        return s;
    }
    for (int i = l; i < (bl + 1) * B; i++) s += a[i] + lazy[bl];
    for (int b = bl + 1; b < br; b++) s += suma_bloque[b];
    for (int i = br * B; i <= r; i++) s += a[i] + lazy[br];
    return s;
}

int main() {
    int q;
    scanf("%d %d", &n, &q);
    B = max(1, (int)sqrt((double)n));
    a.assign(n + B, 0);                                    // espacio extra para que el último bloque esté completo
    int nb = n / B + 2;
    suma_bloque.assign(nb, 0), lazy.assign(nb, 0);
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        suma_bloque[i / B] += a[i];
    }
    while (q--) {
        int t, l, r;
        scanf("%d %d %d", &t, &l, &r);
        l--, r--;
        if (t == 1) {
            ll v;
            scanf("%lld", &v);
            sumar(l, r, v);
        } else printf("%lld\n", consulta(l, r));
    }
    return 0;
}
```

### Valores distintos en rangos, con Mo

**Problema.** $n$ números y $q$ consultas $[l, r]$; para cada una, cuántos valores distintos hay.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<int> a(n);
    for (auto &x : a) scanf("%d", &x);
    vector<array<int, 3>> consultas(q);                    // l, r, índice original
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &consultas[i][0], &consultas[i][1]);
        consultas[i][0]--, consultas[i][1]--;
        consultas[i][2] = i;
    }
    int B = max(1, (int)(n / sqrt((double)max(q, 1))));   // tamaño de bloque ~ n / sqrt(q)
    sort(consultas.begin(), consultas.end(), [&](const auto &x, const auto &y) {
        int bx = x[0] / B, by = y[0] / B;
        if (bx != by) return bx < by;
        return (bx & 1) ? x[1] > y[1] : x[1] < y[1];       // orden en zigzag: menos movimiento de r
    });

    vector<int> cuenta(1000001, 0), respuesta(q);
    int distintos = 0, L = 0, R = -1;
    auto agregar = [&](int i) { if (cuenta[a[i]]++ == 0) distintos++; };
    auto quitar = [&](int i) { if (--cuenta[a[i]] == 0) distintos--; };
    for (auto [l, r, id] : consultas) {
        while (L > l) agregar(--L);                        // primero se EXPANDE, después se contrae
        while (R < r) agregar(++R);
        while (L < l) quitar(L++);
        while (R > r) quitar(R--);
        respuesta[id] = distintos;
    }
    for (int x : respuesta) printf("%d\n", x);
    return 0;
}
```

Con $n = q = 2 \cdot 10^5$ y valores hasta $10^6$ terminó en menos de un segundo.

### Mínimo de cada ventana

**Problema.** Imprima el mínimo de cada ventana de $k$ elementos consecutivos.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    scanf("%d %d", &n, &k);
    vector<int> a(n);
    for (auto &x : a) scanf("%d", &x);
    deque<int> d;                                          // índices; los valores de a[] van crecientes de frente a fondo
    for (int i = 0; i < n; i++) {
        while (!d.empty() && a[d.back()] >= a[i]) d.pop_back();   // un elemento mayor que a[i] y anterior nunca será el mínimo
        d.push_back(i);
        if (d.front() <= i - k) d.pop_front();             // el frente salió de la ventana
        if (i >= k - 1) printf("%d ", a[d.front()]);       // el mínimo de a[i-k+1..i]
    }
    printf("\n");
    return 0;
}
```

Probé los tres programas contra una versión ingenua en 200 a 300 casos aleatorios cada uno.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Sliding Window Minimum](https://cses.fi/problemset/task/3221) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Lecture Sleep](https://codeforces.com/problemset/problem/961/B) | Codeforces 961B | 1200 | estructuras de datos, DP, implementación, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [OutOfMemoryError](https://codeforces.com/problemset/problem/2185/D) | Codeforces 2185D | 1100 | estructuras de datos, implementación, matemática, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Distinct Values Queries](https://cses.fi/problemset/task/1734) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [k-Amazing Numbers](https://codeforces.com/problemset/problem/1416/A) | Codeforces 1416A | 1500 | búsqueda binaria, estructuras de datos, implementación, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Fighting Tournament](https://codeforces.com/problemset/problem/1719/C) | Codeforces 1719C | 1400 | búsqueda binaria, estructuras de datos, implementación, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Sliding Window Median](https://cses.fi/problemset/task/1076) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Powerful array](https://codeforces.com/problemset/problem/86/D) | Codeforces 86D | 2200 | estructuras de datos, implementación, matemática, dos punteros |
| <input type="checkbox" disabled> | Difícil | [Little Elephant and Array](https://codeforces.com/problemset/problem/220/B) | Codeforces 220B | 1800 | constructivo, estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [Tree and Queries](https://codeforces.com/problemset/problem/375/D) | Codeforces 375D | 2400 | estructuras de datos, DFS, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Mani and Segments](https://codeforces.com/problemset/problem/2101/D) | Codeforces 2101D | 2500 | estructuras de datos, implementación, ordenamiento, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Little Elephant and Strings](https://codeforces.com/problemset/problem/204/E) | Codeforces 204E | 2800 | estructuras de datos, implementación, estructuras de sufijos, dos punteros <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Elegir $B = \sqrt{n}$ en Mo con pocas consultas**: el tamaño óptimo es $n / \sqrt{q}$.
- **Contraer antes de expandir** en Mo (ver la advertencia).
- **Olvidar el orden en zigzag**: sin él, el puntero $R$ retrocede de golpe al inicio de cada bloque.
- **Bloques incompletos** en la descomposición: el último bloque puede quedar a medias y romper `suma_bloque[b] += v * B`; reservemos espacio hasta completarlo.
- **Usar $O(\sqrt{n})$ cuando basta $O(\log n)$**: si la operación se combina bien, un *segment tree* es mejor.
