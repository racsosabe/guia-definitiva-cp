---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL2, AL3a, PF4"
---

# Divide y vencerás

!!! abstract "En una frase"
    Partimos el problema en dos mitades, resolvemos cada mitad con la misma idea, y combinamos las respuestas.

## Qué cubre

- El esquema: dividir, resolver, combinar.
- *Merge sort* y contar inversiones.
- Cuándo el costo es $O(n \log n)$.
- *Quicksort* y *quickselect* (el $k$-ésimo menor).

## Intuición

Ordenar un arreglo de $n$ números es difícil; pero ordenar dos de $n/2$ y mezclarlos es fácil, ya que mezclar dos listas ya ordenadas toma una sola pasada. ¿Y cómo ordenamos cada mitad? Igual: partiéndola otra vez, hasta que quede un solo elemento (el **caso base**).

## Concepto

La idea siempre sigue tres pasos:

1. **Dividir:** partimos el problema en subproblemas más chicos del mismo tipo.
2. **Vencer:** los resolvemos (con recursión).
3. **Combinar:** unimos las respuestas.

Si dividir en dos mitades y combinar cuesta $O(n)$, tenemos $\log_2 n$ niveles de recursión y cada nivel cuesta $O(n)$ en total. Con esto concluimos que el resultado es $O(n \log n)$.

- ***Merge sort:*** dividimos a la mitad, ordenamos cada mitad y las mezclamos. Siempre $O(n \log n)$.
- ***Quicksort:*** elegimos un **pivote**, dejamos a la izquierda lo menor y a la derecha lo mayor, y ordenamos cada lado. En promedio $O(n \log n)$; en el peor caso $O(n^2)$ si el pivote es siempre malo.
- ***Quickselect:*** como *quicksort*, pero solo seguimos por el lado donde está el $k$-ésimo menor. En promedio $O(n)$. En C++ es `nth_element(a.begin(), a.begin() + k, a.end())`, que deja en la posición `k` el elemento que quedaría ahí si el arreglo estuviera ordenado.

## Ejemplo resuelto: contar inversiones

**Problema.** Una **inversión** es un par de posiciones $i < j$ con $a_i > a_j$. Cuente cuántas inversiones tiene un arreglo. ($n \le 2 \times 10^5$)

**Fuerza bruta.** Si revisamos todos los pares, es $O(n^2)$: demasiado lento.

**Idea.** Mientras hacemos *merge sort*, al mezclar dos mitades ya ordenadas, notemos que si el elemento de la derecha `a[j]` es menor que el actual `a[i]` de la izquierda, entonces `a[j]` forma una inversión con **todos** los elementos que quedan en la izquierda: `mid - i` de ellos.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll contar(vector<int> &a, vector<int> &tmp, int lo, int hi) {   // trabaja en [lo, hi)
    if (hi - lo <= 1) return 0;
    int mid = (lo + hi) / 2;
    ll inv = contar(a, tmp, lo, mid) + contar(a, tmp, mid, hi);

    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            tmp[k++] = a[j++];
            inv += mid - i;              // a[j] es menor que todo lo que queda a la izquierda
        }
    }
    while (i < mid) tmp[k++] = a[i++];
    while (j < hi) tmp[k++] = a[j++];
    for (int t = lo; t < hi; t++) a[t] = tmp[t];
    return inv;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> a(n), tmp(n);
    for (int &x : a) cin >> x;
    cout << contar(a, tmp, 0, n) << "\n";
    return 0;
}
```

Para `5` y `2 4 1 3 5`, el programa imprime `3` (los pares `(2,1)`, `(4,1)` y `(4,3)`). Para `5 4 3 2 1`, imprime `10`. Complejidad: $O(n \log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Tower of Hanoi](https://cses.fi/problemset/task/2165) | CSES | n/d | dividir en "mover $n-1$ discos", "mover el mayor" y "mover $n-1$ otra vez". |
| <input type="checkbox" disabled> | Fácil | [Permutation Transformation](https://codeforces.com/problemset/problem/1490/D) | Codeforces 1490D | 1200 | DFS, divide y vencerás, implementación |
| <input type="checkbox" disabled> | Fácil | [Maximum Crossings (Hard Version)](https://codeforces.com/problemset/problem/1676/H2) | Codeforces 1676H2 | 1500 | estructuras de datos, divide y vencerás, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Maximum Subarray Sum](https://cses.fi/problemset/task/1643) | CSES | n/d | resuélvelo por divide y vencerás (la mejor suma está a la izquierda, a la derecha o cruza el centro) y compáralo con la solución lineal. |
| <input type="checkbox" disabled> | Medio | [Masha and a Beautiful Tree](https://codeforces.com/problemset/problem/1741/D) | Codeforces 1741D | 1300 | DFS, divide y vencerás, grafos, ordenamiento, árboles |
| <input type="checkbox" disabled> | Medio | [a-Good String](https://codeforces.com/problemset/problem/1385/D) | Codeforces 1385D | 1500 | máscaras de bits, fuerza bruta, divide y vencerás, DP, implementación |
| <input type="checkbox" disabled> | Difícil | [Equivalent Strings](https://codeforces.com/problemset/problem/559/B) | Codeforces 559B | 1700 | divide y vencerás, hashing, ordenamiento, strings |
| <input type="checkbox" disabled> | Difícil | [Pashmak and Parmida's problem](https://codeforces.com/problemset/problem/459/D) | Codeforces 459D | 1800 | estructuras de datos, divide y vencerás, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Maximum Subsequence](https://codeforces.com/problemset/problem/888/E) | Codeforces 888E | 1800 | máscaras de bits, divide y vencerás, meet in the middle |
| <input type="checkbox" disabled> | Muy difícil | [Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) | Codeforces 868F | 2500 | divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [One Occurrence](https://codeforces.com/problemset/problem/1000/F) | Codeforces 1000F | 2400 | estructuras de datos, divide y vencerás |
| <input type="checkbox" disabled> | Muy difícil | [Xenia and Tree](https://codeforces.com/problemset/problem/342/E) | Codeforces 342E | 2400 | estructuras de datos, divide y vencerás, árboles |

**Para pensar**

- [ ] el ejemplo de arriba (contar inversiones).
- [ ] hallar el $k$-ésimo menor de un arreglo con *quickselect* sin usar `sort`.

## Errores comunes

- Olvidar el caso base (`hi - lo <= 1`) y caer en recursión infinita.
- Crear un arreglo nuevo en cada llamada recursiva: mejor usemos un arreglo auxiliar compartido, como `tmp`.
- Contar mal las inversiones con valores repetidos: por eso usamos `a[i] <= a[j]`, para no contar pares iguales.
- Usar `int` para el contador de inversiones: puede llegar a unos $2 \times 10^{10}$, así que ten cuidado con el overflow.
