---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# DP con *convex hull trick* y árbol de Li Chao

!!! abstract "En una frase"
    Si una DP se puede escribir como el mínimo de **rectas** evaluadas en un punto, el *convex hull trick* (CHT) la resuelve en $O(n)$ si las pendientes llegan ordenadas, y con el **árbol de Li Chao** lo hacemos en $O(n \log C)$ aunque lleguen en cualquier orden.

## Qué cubre

- Cómo transformar una transición cuadrática en un mínimo de rectas.
- CHT con una cola doble (pendientes y consultas monótonas).
- Árbol de Li Chao: rectas en cualquier orden.

## Intuición

Consideremos la DP

$$dp[i] = \min_{j<i}\,\bigl(dp[j] + (h_i - h_j)^2 + C\bigr)$$

Al expandir el cuadrado obtenemos $dp[j] + h_j^2 - 2 h_j\, h_i + h_i^2 + C$. Si separamos lo que depende de $i$ de lo que depende de $j$, vemos que cada $j$ aporta **una recta** $y = m_j x + b_j$ con $m_j = -2h_j$ y $b_j = dp[j] + h_j^2$, evaluada en $x = h_i$. La transición es "el mínimo de las rectas en $x = h_i$", y sobrevive solo la **envolvente inferior**.

## Concepto

### CHT con cola doble

Si las **pendientes** se agregan en orden monótono y las **consultas** $x$ también, mantenemos la envolvente en una cola doble:

- **Consultar**: mientras la segunda recta sea mejor en $x$ que la primera, descartamos la primera.
- **Agregar** la recta nueva: mientras la última recta quede **por debajo** de la intersección de la penúltima con la nueva (es innecesaria), la descartamos.

Cada recta entra y sale una vez: $O(n)$. La comprobación "sobra" la hacemos con productos cruzados (con `__int128` si los números son grandes), sin dividir.

### Árbol de Li Chao

Si las rectas llegan en **cualquier orden**, o los $x$ no son monótonos, usamos un árbol sobre el **dominio de $x$**. Cada nodo guarda **una** recta. Al insertar una nueva:

1. En el punto medio del nodo, se queda la mejor de las dos.
2. La perdedora puede ganar a lo sumo en **una** de las mitades (dos rectas se cruzan una sola vez): se baja allí.

Insertar y consultar cuestan $O(\log C)$, con $C$ el tamaño del dominio.

!!! note "Máximos y otras variantes"
    Para **máximos**, cambiamos el signo de las rectas. Para segmentos (rectas válidas solo en un intervalo), los insertamos en $O(\log^2 C)$. Si las restricciones del DP incluyen "$j \ge i - w$", lo combinamos con una ventana (por ejemplo, un árbol de Li Chao sobre un *segment tree* de tiempo).

## Ejemplo resuelto

### CHT monótono

**Problema.** $n$ posiciones $h$ crecientes. Saltando de $j$ a $i > j$ se paga $(h_i - h_j)^2 + C$. Minimice el costo de llegar de la primera a la última.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Convex Hull Trick: dp[i] = min_{j < i} (dp[j] + (h[i] - h[j])^2 + C) = h[i]^2 + C + min_j (dp[j] + h[j]^2 - 2 h[j] h[i]).
// Cada j es una recta  y = m x + b  con m = -2 h[j], b = dp[j] + h[j]^2, evaluada en x = h[i].
// Como h es creciente, las pendientes bajan y las consultas suben: basta una deque.
struct Recta {
    ll m, b;
    ll eval(ll x) const { return m * x + b; }
};

// ¿La recta del medio es innecesaria? (a, b, c con pendientes decrecientes)
bool sobra(const Recta &a, const Recta &b, const Recta &c) {
    return (__int128)(c.b - a.b) * (a.m - b.m) <= (__int128)(b.b - a.b) * (a.m - c.m);
}

int main() {
    int n;
    ll C;
    cin >> n >> C;
    vector<ll> h(n);
    for (auto &x : h) cin >> x;
    vector<ll> dp(n, 0);
    deque<Recta> d;
    d.push_back({-2 * h[0], dp[0] + h[0] * h[0]});
    for (int i = 1; i < n; i++) {
        while (d.size() >= 2 && d[0].eval(h[i]) >= d[1].eval(h[i])) d.pop_front();   // la primera ya no es la mejor
        dp[i] = h[i] * h[i] + C + d.front().eval(h[i]);
        Recta nueva = {-2 * h[i], dp[i] + h[i] * h[i]};
        while (d.size() >= 2 && sobra(d[d.size() - 2], d.back(), nueva)) d.pop_back();
        d.push_back(nueva);
    }
    cout << dp[n - 1] << "\n";
    return 0;
}
```

Comprobé el programa contra la DP cuadrática en 400 casos pequeños; con $n = 2 \cdot 10^5$ corre en 0,15 s.

### Li Chao

**Problema.** Dos operaciones: insertar la recta $y = m x + b$, o preguntar el mínimo en un $x \in [0, 10^6]$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Li Chao tree: insertar rectas en cualquier orden y consultar el mínimo en un x, ambos en O(log C).
// Cada nodo (un intervalo de x) guarda UNA recta; la que pierde en el centro baja al lado donde aún puede ganar.
struct Recta {
    ll m, b;
    ll eval(ll x) const { return m * x + b; }
};
const int XMAX = 1000000;                                  // x en [0, XMAX]
vector<Recta> arbol;
const Recta NINGUNA = {0, (ll)4e18};

void insertar(int v, int l, int r, Recta nueva) {
    int m = (l + r) / 2;
    bool mejor_en_medio = nueva.eval(m) < arbol[v].eval(m);
    if (mejor_en_medio) swap(arbol[v], nueva);             // la que gana en el centro se queda; "nueva" es ahora la perdedora
    if (l == r) return;
    if (nueva.eval(l) < arbol[v].eval(l)) insertar(2 * v, l, m, nueva);          // aún puede ganar a la izquierda
    else if (nueva.eval(r) < arbol[v].eval(r)) insertar(2 * v + 1, m + 1, r, nueva);   // o a la derecha
}

ll consulta(int v, int l, int r, ll x) {
    ll res = arbol[v].eval(x);
    if (l == r) return res;
    int m = (l + r) / 2;
    return min(res, x <= m ? consulta(2 * v, l, m, x) : consulta(2 * v + 1, m + 1, r, x));
}

int main() {
    arbol.assign(4 * (XMAX + 1), NINGUNA);
    int q;
    scanf("%d", &q);
    while (q--) {
        int t;
        scanf("%d", &t);
        if (t == 1) {
            ll m, b;
            scanf("%lld %lld", &m, &b);
            insertar(1, 0, XMAX, {m, b});
        } else {
            ll x;
            scanf("%lld", &x);
            printf("%lld\n", consulta(1, 0, XMAX, x));
        }
    }
    return 0;
}
```

Comprobé el programa contra una evaluación directa de todas las rectas en 100 casos aleatorios.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Grouping Increases](https://codeforces.com/problemset/problem/1919/C) | Codeforces 1919C | 1400 | estructuras de datos, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Against the Difference](https://codeforces.com/problemset/problem/2135/A) | Codeforces 2135A | 1200 | estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Watchmen](https://codeforces.com/problemset/problem/650/A) | Codeforces 650A | 1400 | estructuras de datos, geometría, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Monster Game I](https://cses.fi/problemset/task/2084) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Lena and Matrix](https://codeforces.com/problemset/problem/1689/D) | Codeforces 1689D | 1900 | estructuras de datos, DP, geometría, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Planar Reflections](https://codeforces.com/problemset/problem/1498/C) | Codeforces 1498C | 1600 | fuerza bruta, estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Monster Game II](https://cses.fi/problemset/task/2085) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Lines and Queries I](https://cses.fi/problemset/task/3429) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Kalila and Dimna in the Logging Industry](https://codeforces.com/problemset/problem/319/C) | Codeforces 319C | 2100 | DP, geometría |
| <input type="checkbox" disabled> | Muy difícil | [Lines and Queries II](https://cses.fi/problemset/task/3430) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Bear and Bowling 4](https://codeforces.com/problemset/problem/660/F) | Codeforces 660F | 2500 | búsqueda binaria, estructuras de datos, divide y vencerás, geometría, búsqueda ternaria |
| <input type="checkbox" disabled> | Muy difícil | [Escape Through Leaf](https://codeforces.com/problemset/problem/932/F) | Codeforces 932F | 2700 | estructuras de datos, DP, geometría |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Pendientes iguales**: el chequeo de "sobra" debe manejarlas (se queda la de menor $b$).
- **Divisiones en la intersección**: evitémoslas con productos cruzados; con `double` se pierde exactitud.
- **Usar la cola doble cuando las consultas no son monótonas**: hace falta búsqueda binaria sobre la envolvente o un Li Chao.
- **Desbordamiento al evaluar $m x + b$**: con valores grandes usemos `__int128` o `long double` con cuidado.
- **No inicializar el Li Chao** con una recta "infinita": las consultas devuelven basura.
