---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "PF3"
---

# Listas enlazadas

!!! abstract "En una frase"
    Una lista enlazada guarda, para cada elemento, quién viene antes y quién viene después, y así podemos quitar o insertar un elemento en $O(1)$ sin mover a los demás.

## Qué cubre

- Qué es una estructura enlazada y cuándo gana a un `vector`.
- Una lista enlazada con arreglos (`sig` y `ant`).
- `std::list`, sus iteradores y `splice`.
- Cómo elegir la estructura de datos adecuada.

## Intuición

Pensemos en una fila de personas tomadas de la mano. Si una se va, solo hace falta que sus dos vecinos se tomen de la mano: nadie más se mueve. En un `vector`, en cambio, quitar un elemento del medio nos obliga a correr todos los que están después ($O(n)$).

Eso sí, perdemos el acceso directo: para llegar al elemento número 1000 de una lista tenemos que **recorrer** 1000 enlaces, mientras que `v[1000]` es inmediato.

## Concepto

Cada elemento guarda dos enlaces: su **siguiente** y su **anterior**. Si los elementos son los números $1, \dots, n$, nos bastan dos arreglos `sig[i]` y `ant[i]`.

- **Quitar `x`:** `sig[ant[x]] = sig[x]; ant[sig[x]] = ant[x];`, en $O(1)$.
- **Insertar `y` después de `x`:** reconectamos los cuatro enlaces involucrados, en $O(1)$.
- **Recorrer:** seguimos `sig` desde el primer elemento.
- **Buscar por posición:** no hay atajo, es $O(n)$.

!!! note "Listas enlazadas contra `vector`"
    En un computador real, un `vector` suele ser **más rápido de lo que su complejidad sugiere**, porque sus elementos están juntos en memoria. Por eso `vector` es la opción por defecto, y la lista enlazada la usamos cuando necesitamos **muchas eliminaciones o inserciones en posiciones que ya conocemos**.

## Ejemplo resuelto

**Problema (Josephus).** $n$ personas están en un círculo, numeradas de $1$ a $n$. Empezando por la persona 1, se elimina a **una de cada dos**: se salta a la 1, se elimina a la 2, se salta a la 3, se elimina a la 4, y así hasta que todas queden eliminadas. Imprima el orden en que se eliminan.

Con un `vector` y `erase`, cada eliminación cuesta $O(n)$ y el total es $O(n^2)$. Con una lista circular, cada eliminación es $O(1)$ y el total es $O(n)$:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);

    // Lista circular con arreglos: sig[i] y ant[i] son los vecinos de i
    vector<int> sig(n + 1), ant(n + 1);
    for (int i = 1; i <= n; i++) {
        sig[i] = i % n + 1;                 // el siguiente de n es 1
        ant[i] = (i + n - 2) % n + 1;       // el anterior de 1 es n
    }

    auto quitar = [&](int x) {              // O(1): se "salta" a x
        sig[ant[x]] = sig[x];
        ant[sig[x]] = ant[x];
    };

    // Problema del Josephus: de n personas en círculo se elimina a una de cada dos
    int actual = 1;
    for (int k = 0; k < n; k++) {
        int victima = sig[actual];          // se elimina al siguiente de `actual`
        printf("%d ", victima);
        if (victima == actual) break;       // quedaba uno solo
        quitar(victima);
        actual = sig[actual];
    }
    printf("\n");
    return 0;
}
```

Para `n = 7` imprime `2 4 6 1 5 3 7`.

### Con la STL: `std::list`

La biblioteca estándar trae una lista doblemente enlazada. Trabajamos con **iteradores**, que apuntan a un elemento y siguen siendo válidos aunque se inserten o borren otros:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    list<int> l = {1, 2, 3, 4, 5};
    auto it = next(l.begin(), 2);          // apunta al 3
    l.insert(it, 99);                      // inserta ANTES de it: 1 2 99 3 4 5
    it = l.erase(it);                      // borra el 3 y devuelve el siguiente (el 4)
    l.splice(l.begin(), l, it);            // mueve el 4 al inicio, sin copiar: 4 1 2 99 5
    for (int x : l) printf("%d ", x);
    printf("\n");
    return 0;
}
```

Imprime `4 1 2 99 5`. `insert` pone el nuevo valor **antes** del iterador, `erase` devuelve el iterador al siguiente y `splice` **mueve** un elemento sin copiarlo.

## Elegir la estructura adecuada

| Necesito... | Estructura |
|---|---|
| Acceso por posición, recorrer en orden | `vector` |
| Agregar y sacar por un extremo | `stack`, `queue`, `deque` |
| Siempre el mínimo o el máximo | `priority_queue` |
| Buscar, insertar y borrar valores ordenados | `set`, `map` |
| Saber a qué conjunto pertenece un elemento y unir conjuntos | [DSU](../nivel-2/dsu.md) |
| Quitar o insertar muchas veces en posiciones ya conocidas | lista enlazada |
| Sumas de rangos con cambios | [Fenwick](../nivel-3/fenwick.md) o [*segment tree*](../nivel-3/segment-tree.md) |

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Josephus Problem I](https://cses.fi/problemset/task/2162) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Queue at the School](https://codeforces.com/problemset/problem/266/B) | Codeforces 266B | 800 | constructivo, emparejamientos, implementación, caminos mínimos |
| <input type="checkbox" disabled> | Fácil | [Collecting Numbers](https://cses.fi/problemset/task/2216) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Queue](https://codeforces.com/problemset/problem/545/D) | Codeforces 545D | 1300 | voraz, implementación, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Playlist](https://cses.fi/problemset/task/1141) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Collecting Numbers II](https://cses.fi/problemset/task/2217) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [List Removals](https://cses.fi/problemset/task/1749) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Josephus Problem II](https://cses.fi/problemset/task/2163) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Balanced Playlist](https://codeforces.com/problemset/problem/1237/D) | Codeforces 1237D | 2000 | búsqueda binaria, estructuras de datos, implementación |
| <input type="checkbox" disabled> | Muy difícil | [Trash Problem](https://codeforces.com/problemset/problem/1418/D) | Codeforces 1418D | 2100 | estructuras de datos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The Human Equation](https://codeforces.com/problemset/problem/1775/E) | Codeforces 1775E | 2100 | voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Great Vova Wall (Version 2)](https://codeforces.com/problemset/problem/1092/D2) | Codeforces 1092D2 | 2200 | estructuras de datos, implementación <!-- sugerido por etiquetas: revisar --> |


## Errores comunes

- Quitar un elemento y después seguir usando su `sig`: guardemos el siguiente **antes** de quitarlo.
- Olvidar la lista de un solo elemento: el elemento es su propio siguiente y su propio anterior.
- Intentar `l[i]` en un `std::list`: no existe el acceso por posición. Recorrámosla con un iterador o con `for (int x : l)`.
- Invalidar un iterador: tras `erase(it)`, el iterador `it` ya no sirve; usemos el que devuelve `erase`.
