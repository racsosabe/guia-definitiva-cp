---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL3b"
---

# Pilas, colas y *heaps*

!!! abstract "En una frase"
    Con estas tres estructuras procesamos datos en un orden especial: el último en entrar sale primero (pila), el primero en entrar sale primero (cola), o siempre sale el mayor (*heap*).

## Qué cubre

- Pila (*stack*) y cola (*queue*): qué son y cuándo usarlas.
- El truco de la **pila monótona**.
- *Heap* binario y cola de prioridad (`priority_queue`).

## Intuición

- **Pila:** pensemos en una pila de platos. Agregamos y quitamos por arriba.
- **Cola:** pensemos en la fila de un banco. Entramos por atrás y salimos por delante.
- ***Heap*:** pensemos en una sala de emergencias. No atienden por orden de llegada, sino al más grave primero.

Con estas tres imágenes en la cabeza, ya es más fácil decidir cuál usar en cada problema.

## Concepto

| Estructura | Operaciones | Costo | En C++ |
|---|---|---|---|
| Pila | `push`, `pop`, `top` | $O(1)$ | `stack<T>` |
| Cola | `push`, `pop`, `front` | $O(1)$ | `queue<T>` |
| *Heap* | `push`, `pop`, `top` (el mayor) | $O(\log n)$ | `priority_queue<T>` |

- Un *heap* binario guarda los datos en un arreglo con forma de árbol: el padre siempre es mayor que sus hijos, así que el mayor está arriba. `priority_queue` ya lo implementa; para que devuelva el **menor**, usamos `priority_queue<T, vector<T>, greater<T>>`.
- La **pila monótona** mantiene la pila siempre ordenada (por ejemplo, de menor a mayor) sacando los elementos que ya no sirven. Nos sirve para responder "¿cuál es el elemento anterior más cercano que sea menor?" en $O(n)$ en total, porque cada elemento entra y sale **una sola vez**.

## Ejemplo resuelto 1: pila monótona

**Problema.** Dado un arreglo $a$ de $n$ enteros, para cada posición $i$ imprima la posición $j < i$ más cercana tal que $a_j < a_i$, o `0` si no existe. ($n \le 2 \times 10^5$)

**Idea.** Recorremos de izquierda a derecha con una pila de posiciones. Antes de decidir la respuesta de $i$, sacamos de la pila todo lo que sea mayor o igual a $a_i$: notemos que esos valores nunca serán la respuesta de nadie posterior, porque $a_i$ es menor o igual y está más cerca. Lo que queda arriba es la respuesta.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];

    stack<int> st;
    for (int i = 1; i <= n; i++) {
        while (!st.empty() && a[st.top()] >= a[i]) st.pop();
        cout << (st.empty() ? 0 : st.top()) << (i < n ? " " : "\n");
        st.push(i);
    }
    return 0;
}
```

Para `8` y `2 5 1 4 8 3 2 5`, el programa imprime `0 1 0 3 4 3 3 7`. Complejidad: $O(n)$.

## Ejemplo resuelto 2: *heap*

**Problema.** Hay $n$ cuerdas con longitudes dadas. Unir dos cuerdas cuesta la suma de sus longitudes. ¿Cuál es el costo mínimo para unirlas todas en una?

**Idea.** Conviene unir siempre las **dos más cortas**, ya que su costo se vuelve a pagar cada vez que la cuerda resultante participe en otra unión. Un *heap* de mínimos nos da las dos más cortas en $O(\log n)$.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pq.push(x);
    }

    long long costo = 0;
    while (pq.size() > 1) {
        long long x = pq.top(); pq.pop();
        long long y = pq.top(); pq.pop();
        costo += x + y;
        pq.push(x + y);
    }
    cout << costo << "\n";
    return 0;
}
```

Con `4` cuerdas de `4 3 2 6`, imprime `29` (2+3=5, 4+5=9, 6+9=15; total 5+9+15). Complejidad: $O(n \log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Josephus Problem I](https://cses.fi/problemset/task/2162) | CSES | n/d | simular con una cola. |
| <input type="checkbox" disabled> | Fácil | [Bad Sequence](https://codeforces.com/problemset/problem/1214/C) | Codeforces 1214C | 1200 | estructuras de datos, voraz |
| <input type="checkbox" disabled> | Fácil | [Center Alignment](https://codeforces.com/problemset/problem/5/B) | Codeforces 5B | 1200 | implementación, strings |
| <input type="checkbox" disabled> | Medio | [Nearest Smaller Values](https://cses.fi/problemset/task/1645) | CSES | n/d | es el primer ejemplo. |
| <input type="checkbox" disabled> | Medio | [Room Allocation](https://cses.fi/problemset/task/1164) | CSES | n/d | ordenar y usar un *heap* con los cuartos ocupados. |
| <input type="checkbox" disabled> | Medio | [Queue](https://codeforces.com/problemset/problem/91/B) | Codeforces 91B | 1500 | búsqueda binaria, estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [Sliding Window Median](https://cses.fi/problemset/task/1076) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Longest Regular Bracket Sequence](https://codeforces.com/problemset/problem/5/C) | Codeforces 5C | 1900 | constructivo, estructuras de datos, DP, voraz, ordenamiento, strings |
| <input type="checkbox" disabled> | Difícil | [Sereja and Brackets](https://codeforces.com/problemset/problem/380/C) | Codeforces 380C | 2000 | estructuras de datos, planificación |
| <input type="checkbox" disabled> | Muy difícil | [Lipshitz Sequence](https://codeforces.com/problemset/problem/601/B) | Codeforces 601B | 2100 | estructuras de datos, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Bracket Walk](https://codeforces.com/problemset/problem/1838/D) | Codeforces 1838D | 2100 | estructuras de datos, voraz, strings |
| <input type="checkbox" disabled> | Muy difícil | [Nearest Leaf](https://codeforces.com/problemset/problem/1110/F) | Codeforces 1110F | 2600 | estructuras de datos, árboles |

**Para pensar**

- [ ] el segundo ejemplo (unir cuerdas): demuestra por qué unir siempre las dos más cortas es óptimo.

## Errores comunes

- Llamar a `top()` o `pop()` en una pila, cola o *heap* **vacíos**: comportamiento indefinido.
- Olvidar que `priority_queue` devuelve el **mayor** por defecto.
- En la pila monótona, usar `>` en vez de `>=` al sacar elementos (cambia qué pasa con los valores repetidos).
- Usar `int` para sumas que pasan de $2 \times 10^9$: ten cuidado con el overflow.
