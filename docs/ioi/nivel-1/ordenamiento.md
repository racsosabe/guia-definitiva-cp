---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL3a"
---

# Ordenamiento y comparadores

!!! abstract "En una frase"
    Muchos problemas se vuelven fáciles cuando los datos están ordenados: lo cercano queda junto, y el mínimo y el máximo quedan en los extremos.

## Qué cubre

- `sort` y `stable_sort`.
- Ordenar con un comparador propio.
- Ordenar índices o pares sin perder la posición original.
- La idea "ordena y luego recorre".
- Otros ordenamientos que conviene conocer: *heap sort* y el ordenamiento por conteo.

## Intuición

Preguntémonos: *¿qué hace difícil este problema cuando los datos están desordenados?* Si la respuesta es "tengo que comparar todos con todos", ordenar casi siempre ayuda, ya que en un arreglo ordenado los candidatos a ser parejas quedan **adyacentes**.

## Concepto

`sort` cuesta $O(n \log n)$. Un comparador es una función que dice si $a$ va antes que $b$. Notemos que debe ser un orden estricto: `comp(a, a)` es falso, y si `comp(a, b)` es verdadero, `comp(b, a)` debe ser falso.

```cpp
// Ordenar de mayor a menor
sort(a.begin(), a.end(), greater<int>());

// Ordenar pares por first ascendente y, si empatan, por second descendente
sort(p.begin(), p.end(), [](const pair<int,int> &a, const pair<int,int> &b) {
    if (a.first != b.first) return a.first < b.first;
    return a.second > b.second;
});

// Ordenar índices según el valor, sin tocar el arreglo original
vector<int> idx(n);
iota(idx.begin(), idx.end(), 0);
sort(idx.begin(), idx.end(), [&](int i, int j) { return a[i] < a[j]; });
```

## Ejemplo resuelto

**Problema.** Dados $n \ge 2$ números, halle la menor diferencia entre dos de ellos. ($n \le 2 \times 10^5$)

**Fuerza bruta.** Si probamos todos los pares, es $O(n^2)$: demasiado lento.

**Idea.** Si ordenamos, la menor diferencia siempre está entre dos elementos **vecinos**, por lo que nos basta mirar `a[i] - a[i-1]`.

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

    sort(a.begin(), a.end());
    long long mejor = LLONG_MAX;
    for (int i = 1; i < n; i++) mejor = min(mejor, a[i] - a[i - 1]);
    cout << mejor << "\n";
    return 0;
}
```

Complejidad: $O(n \log n)$ por el `sort`.

## Otros ordenamientos: *heap sort* y conteo

`sort` nos basta casi siempre, pero el sílabo de la IOI menciona dos ideas más.

### *Heap sort*

Usamos un **montículo máximo** (ver [pilas, colas y *heaps*](pilas-colas-heaps.md)) guardado en el propio arreglo: el hijo izquierdo de la posición $i$ está en $2i + 1$ y el derecho en $2i + 2$. Tiene dos fases:

1. **Construir** el montículo en $O(n)$: "bajamos" cada nodo interno hasta su lugar, de abajo hacia arriba.
2. **Sacar el mayor** $n$ veces: intercambiamos la raíz con el último elemento del montículo (que así queda en su posición final) y reparamos el montículo restante, en $O(\log n)$ cada vez.

El total es $O(n \log n)$ **en el peor caso**, y usa $O(1)$ de memoria extra. En la práctica es más lento que `sort`, así que lo estudiamos por su garantía y por cómo funciona el montículo:

```cpp
#include <bits/stdc++.h>
using namespace std;

// Baja a[i] hasta su lugar dentro del montículo a[0..n-1] (el mayor en la raíz)
void bajar(vector<int> &a, int n, int i) {
    while (true) {
        int mayor = i, izq = 2 * i + 1, der = 2 * i + 2;
        if (izq < n && a[izq] > a[mayor]) mayor = izq;
        if (der < n && a[der] > a[mayor]) mayor = der;
        if (mayor == i) return;
        swap(a[i], a[mayor]);
        i = mayor;
    }
}

void heap_sort(vector<int> &a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--) bajar(a, n, i);   // 1) construir el montículo en O(n)
    for (int fin = n - 1; fin > 0; fin--) {                // 2) sacar el mayor n veces
        swap(a[0], a[fin]);                                // el mayor queda en su posición final
        bajar(a, fin, 0);                                  // se repara el montículo restante
    }
}

int main() {
    int n;
    scanf("%d", &n);
    vector<int> a(n);
    for (int &x : a) scanf("%d", &x);
    heap_sort(a);
    for (int x : a) printf("%d ", x);
    printf("\n");
    return 0;
}
```

### Ordenar por conteo

Si los valores son enteros **pequeños** (de $0$ a $K - 1$), no hace falta comparar: contamos cuántas veces aparece cada valor (un **histograma**) y escribimos cada valor tantas veces como apareció. Cuesta $O(n + K)$, que es mejor que $O(n \log n)$ cuando $K$ es del orden de $n$ o menor.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, K;                                // los valores están en [0, K)
    scanf("%d %d", &n, &K);
    vector<int> cuenta(K, 0);                // histograma: cuántas veces aparece cada valor
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        cuenta[x]++;
    }
    for (int v = 0; v < K; v++)              // se escribe cada valor tantas veces como apareció
        for (int c = 0; c < cuenta[v]; c++) printf("%d ", v);
    printf("\n");
    return 0;
}
```

Con `K` muy grande (por ejemplo $10^9$), la tabla no cabe en memoria y tenemos que volver a `sort`. El mismo histograma sirve también para responder "¿cuántas veces aparece $v$?" en $O(1)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Distinct Numbers](https://cses.fi/problemset/task/1621) | CSES | n/d | tras ordenar, los repetidos quedan juntos. |
| <input type="checkbox" disabled> | Fácil | [Helpful Maths](https://codeforces.com/problemset/problem/339/A) | Codeforces 339A | 800 | voraz, implementación, ordenamiento, strings |
| <input type="checkbox" disabled> | Fácil | [Twins](https://codeforces.com/problemset/problem/160/A) | Codeforces 160A | 900 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Stick Lengths](https://cses.fi/problemset/task/1074) | CSES | n/d | la mejor longitud objetivo es la mediana del arreglo ordenado. |
| <input type="checkbox" disabled> | Medio | [Ferris Wheel](https://cses.fi/problemset/task/1090) | CSES | n/d | ordena y empareja los extremos (se combina con [dos punteros](dos-punteros.md)). |
| <input type="checkbox" disabled> | Medio | [Sort the Array](https://codeforces.com/problemset/problem/451/B) | Codeforces 451B | 1300 | implementación, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Missing Coin Sum](https://cses.fi/problemset/task/2183) | CSES | n/d | ordena y mantén hasta dónde puedes formar todas las sumas. |
| <input type="checkbox" disabled> | Difícil | [Arithmetic Progression](https://codeforces.com/problemset/problem/382/C) | Codeforces 382C | 1700 | implementación, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Array Splitting](https://codeforces.com/problemset/problem/1175/D) | Codeforces 1175D | 1900 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [Sonya and Problem Wihtout a Legend](https://codeforces.com/problemset/problem/713/C) | Codeforces 713C | 2300 | DP, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [Nearest vectors](https://codeforces.com/problemset/problem/598/C) | Codeforces 598C | 2300 | geometría, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [A Simple Task](https://codeforces.com/problemset/problem/558/E) | Codeforces 558E | 2300 | estructuras de datos, ordenamiento, strings |

## Errores comunes

- Un comparador con `<=`: puede dar error de ejecución o resultados raros. Usemos siempre `<` o `>`.
- Ordenar y luego necesitar la posición original: tenemos que guardar los índices antes (ver arriba).
- Olvidar que `sort` modifica el arreglo; ten cuidado si todavía necesitas el orden original.
