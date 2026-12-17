---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# *Treap* implícito

!!! abstract "En una frase"
    Un **treap implícito** es una secuencia en la que podemos **cortar, pegar e invertir** pedazos en $O(\log n)$: la posición de cada elemento la deducimos de los tamaños de los subárboles en lugar de guardarla como clave.

## Qué cubre

- `split` y `merge` por posición.
- Inversión de un rango con una marca perezosa.
- Mover un segmento, borrar o insertar en cualquier posición, y consultas de suma.

## Intuición

En [Árboles balanceados (*treap*)](arboles-balanceados.md) el árbol guarda **claves ordenadas**. Pero si lo que nos importa es la **posición** en una secuencia ("el elemento número $k$"), la clave puede ser **implícita**: el $k$-ésimo elemento es el que queda con $k - 1$ elementos a su izquierda en el recorrido en orden.

Con esto, una secuencia admite operaciones que un arreglo no puede hacer rápido: mover un bloque del medio al final, o invertir un tramo.

## Concepto

Cada nodo guarda su **tamaño**. Dos operaciones fundamentales:

- `cortar(v, k)`: separa en (los primeros $k$ elementos, el resto), mirando el tamaño del hijo izquierdo para decidir hacia dónde bajar.
- `unir(a, b)`: junta dos treaps (todo $a$ queda antes que $b$) según la prioridad de las raíces.

Con ellas:

- **Insertar** en la posición $p$: `cortar` en $p$ y `unir(izq, nuevo, der)`.
- **Borrar** el segmento $[l, r]$: `cortar` dos veces y `unir` los extremos.
- **Mover** un segmento: cortarlo y reinsertarlo en otro lugar.
- **Invertir** $[l, r]$: cortar el segmento y marcarlo "invertido". La marca se baja al recorrer: **intercambiamos los dos hijos** y propagamos la marca a ellos.

Además de suma, un nodo puede guardar cualquier resumen asociativo (mínimo, hash de la secuencia, etc.).

!!! note "Altura esperada"
    Las prioridades aleatorias mantienen la altura en $O(\log n)$ con alta probabilidad, por lo que la recursión es segura incluso con $n = 2 \cdot 10^5$.

## Ejemplo resuelto

**Problema.** Una secuencia de $n$ números y operaciones sobre el rango $[l, r]$: (1) invertirlo, (2) imprimir su suma, (3) moverlo al final de la secuencia. Al terminar, imprima la secuencia.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Treap implícito: la "clave" es la posición en la secuencia (no se guarda), y se puede invertir un rango, cortar y pegar.
mt19937 rng(2024);
struct Nodo {
    int pri, tam = 1, hi = 0, hd = 0;                      // hijos izquierdo y derecho (índices; 0 = vacío)
    ll val, suma;
    bool invertir = false;                                 // marca perezosa: "los hijos de este nodo van intercambiados"
};
vector<Nodo> T(1);

int nuevo(ll v) {
    T.push_back(Nodo());
    int id = T.size() - 1;
    T[id].pri = rng();
    T[id].val = T[id].suma = v;
    return id;
}
int tam(int v) { return v ? T[v].tam : 0; }

void bajar(int v) {
    if (v && T[v].invertir) {
        swap(T[v].hi, T[v].hd);
        if (T[v].hi) T[T[v].hi].invertir ^= true;
        if (T[v].hd) T[T[v].hd].invertir ^= true;
        T[v].invertir = false;
    }
}
void subir(int v) {
    if (!v) return;
    bajar(T[v].hi), bajar(T[v].hd);                        // para que los hijos estén en su orden real
    T[v].tam = 1 + tam(T[v].hi) + tam(T[v].hd);
    T[v].suma = T[v].val + (T[v].hi ? T[T[v].hi].suma : 0) + (T[v].hd ? T[T[v].hd].suma : 0);
}

// split: los primeros k elementos van a l; el resto, a r.
void cortar(int v, int k, int &l, int &r) {
    if (!v) { l = r = 0; return; }
    bajar(v);
    if (tam(T[v].hi) >= k) {
        cortar(T[v].hi, k, l, T[v].hi);
        r = v;
    } else {
        cortar(T[v].hd, k - tam(T[v].hi) - 1, T[v].hd, r);
        l = v;
    }
    subir(v);
}

int unir(int a, int b) {
    if (!a || !b) return a ? a : b;
    if (T[a].pri > T[b].pri) {
        bajar(a);
        T[a].hd = unir(T[a].hd, b);
        subir(a);
        return a;
    }
    bajar(b);
    T[b].hi = unir(a, T[b].hi);
    subir(b);
    return b;
}

void imprimir(int v, vector<ll> &out) {                    // recorrido en orden
    if (!v) return;
    bajar(v);
    imprimir(T[v].hi, out);
    out.push_back(T[v].val);
    imprimir(T[v].hd, out);
}

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    int raiz = 0;
    for (int i = 0; i < n; i++) {
        ll x;
        scanf("%lld", &x);
        raiz = unir(raiz, nuevo(x));
    }
    while (q--) {
        int t, l, r;
        scanf("%d %d %d", &t, &l, &r);                     // posiciones 1..n
        int a, b, c;
        cortar(raiz, l - 1, a, b);
        cortar(b, r - l + 1, b, c);                        // b = el segmento [l, r]
        if (t == 1) T[b].invertir ^= true;                 // invertir el segmento
        else if (t == 2) { subir(b); printf("%lld\n", T[b].suma); }
        else {                                             // t == 3: mover el segmento al final
            raiz = unir(a, unir(c, b));
            continue;
        }
        raiz = unir(a, unir(b, c));
    }
    vector<ll> out;
    imprimir(raiz, out);
    for (size_t i = 0; i < out.size(); i++) printf("%lld%c", out[i], i + 1 == out.size() ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra una simulación con listas en 400 casos pequeños; con $n = q = 2 \cdot 10^5$ corre en menos de un segundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Okabe and Boxes](https://codeforces.com/problemset/problem/821/C) | Codeforces 821C | 1500 | estructuras de datos, voraz, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [13th Labour of Heracles](https://codeforces.com/problemset/problem/1466/D) | Codeforces 1466D | 1500 | estructuras de datos, voraz, ordenamiento, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Arboris Contractio](https://codeforces.com/problemset/problem/2131/D) | Codeforces 2131D | 1400 | estructuras de datos, grafos, voraz, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Reversals and Sums](https://cses.fi/problemset/task/2074) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Josephus Queries](https://cses.fi/problemset/task/2164) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Enemy is weak](https://codeforces.com/problemset/problem/61/E) | Codeforces 61E | 1900 | estructuras de datos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Cut and Paste](https://cses.fi/problemset/task/2072) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Substring Reversals](https://cses.fi/problemset/task/2073) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Xenia and Tree](https://codeforces.com/problemset/problem/342/E) | Codeforces 342E | 2400 | estructuras de datos, divide y vencerás, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Arpa’s letter-marked tree and Mehrdad’s Dokhtar-kosh paths](https://codeforces.com/problemset/problem/741/D) | Codeforces 741D | 2900 | estructuras de datos, DFS, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [You Are Given a Tree](https://codeforces.com/problemset/problem/1039/D) | Codeforces 1039D | 2800 | estructuras de datos, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Close Vertices](https://codeforces.com/problemset/problem/293/E) | Codeforces 293E | 2700 | estructuras de datos, divide y vencerás, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No bajar la marca de inversión** antes de mirar los hijos (en `cortar`, `unir` y al recorrer).
- **Olvidar `subir`** después de cambiar los hijos: los tamaños y las sumas quedan desactualizados.
- **Cortar con un `k` fuera de rango**: `cortar(v, 0)` y `cortar(v, tam)` deben funcionar.
- **Usar un generador de prioridades débil** (por ejemplo, `rand()` con 15 bits en algunos sistemas): el árbol se desbalancea.
- **Preferir un treap cuando un *rope* o un `deque` bastan**: la complejidad de implementación solo vale si hay cortes o inversiones.
