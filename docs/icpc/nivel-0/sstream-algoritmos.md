---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "Fuera del sílabo"
---

# Leer líneas con `stringstream` y la biblioteca `<algorithm>`

!!! abstract "En una frase"
    Con `getline` y `stringstream` podemos leer entradas cuyo formato depende de **líneas** (no de una cantidad conocida), y `<algorithm>` nos trae decenas de funciones que ahorran bucles y errores.

## Qué cubre

- Leer una línea completa y partirla en números o palabras.
- Las funciones de `<algorithm>` que más se usan en concursos: `next_permutation`, `lower_bound`, `unique`, `iota`, `accumulate`, `partial_sum`, `rotate`, `reverse` y las de máximo y mínimo.

## Intuición

Algunos problemas dicen "en cada línea hay una lista de enteros" sin dar su tamaño. Notemos que `cin >> x` no distingue los saltos de línea: lee hasta agotar la entrada. Entonces, lo que hacemos es **leer la línea completa** y luego procesarla por separado. Es un caso muy común, y con `stringstream` se resuelve en pocas líneas.

## Concepto

### `stringstream`

Con `stringstream ss(linea)` convertimos un `string` en una fuente de lectura: después, `ss >> x` se comporta como `cin >> x`, pero termina cuando se acaba **esa línea**.

!!! warning "Mezclar `cin >>` y `getline`"
    Ten cuidado: después de `cin >> n`, el salto de línea sigue pendiente, por lo que el siguiente `getline` lee una línea **vacía**. Lee `n` con `getline` y conviértelo con `stoi`, o descarta el resto con `cin.ignore()`.

### Funciones de `<algorithm>`

| Función | Qué hace | Costo |
|---|---|---|
| `next_permutation(b, e)` | pasa a la siguiente permutación; devuelve `false` si era la última | $O(n)$ |
| `lower_bound(b, e, x)` | primer elemento $\ge x$ (en un rango **ordenado**) | $O(\log n)$ |
| `upper_bound(b, e, x)` | primer elemento $> x$ | $O(\log n)$ |
| `unique(b, e)` | junta los duplicados **consecutivos**; devuelve el nuevo final | $O(n)$ |
| `iota(b, e, v)` | llena con $v, v+1, v+2, \dots$ | $O(n)$ |
| `accumulate(b, e, 0)` | suma (usa `0LL` para `long long`) | $O(n)$ |
| `partial_sum(b, e, d)` | sumas de prefijos | $O(n)$ |
| `rotate(b, m, e)` | `m` pasa a ser el primero | $O(n)$ |
| `reverse(b, e)` | invierte el rango | $O(n)$ |
| `min_element` / `max_element` | iterador al mínimo o máximo | $O(n)$ |
| `count(b, e, x)` | cuántos elementos valen $x$ | $O(n)$ |

## Ejemplo resuelto

### Líneas con cantidad desconocida

**Problema.** La primera línea trae $T$. Después hay $T$ líneas, cada una con una lista de enteros de largo desconocido. Para cada línea, imprima cuántos números tiene y cuánto suman.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int casos;
    string linea;
    getline(cin, linea);          // la primera línea trae la cantidad de casos
    casos = stoi(linea);
    while (casos--) {
        getline(cin, linea);      // cada línea trae una cantidad desconocida de enteros
        stringstream ss(linea);
        long long x, suma = 0;
        int cantidad = 0;
        while (ss >> x) {
            suma += x;
            cantidad++;
        }
        cout << cantidad << " " << suma << "\n";
    }
    return 0;
}
```

### Un recorrido por `<algorithm>`

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a = {5, 1, 4, 1, 3};

    // Todas las permutaciones de {1, 2, 3} en orden lexicográfico.
    vector<int> p = {1, 2, 3};
    do {
        for (int x : p) cout << x;
        cout << " ";
    } while (next_permutation(p.begin(), p.end()));
    cout << "\n";

    sort(a.begin(), a.end());                       // 1 1 3 4 5
    auto it = lower_bound(a.begin(), a.end(), 3);   // primer elemento >= 3
    cout << (it - a.begin()) << " ";                // posición 2
    cout << (upper_bound(a.begin(), a.end(), 1) - a.begin()) << "\n";  // primer elemento > 1: posición 2

    a.erase(unique(a.begin(), a.end()), a.end());   // quita duplicados consecutivos
    cout << a.size() << " ";
    cout << accumulate(a.begin(), a.end(), 0) << " ";        // suma 1+3+4+5
    cout << *max_element(a.begin(), a.end()) << " ";
    cout << (min_element(a.begin(), a.end()) - a.begin()) << "\n";

    vector<int> b(5);
    iota(b.begin(), b.end(), 10);                   // 10 11 12 13 14
    rotate(b.begin(), b.begin() + 2, b.end());      // 12 13 14 10 11
    reverse(b.begin(), b.begin() + 3);              // 14 13 12 10 11
    partial_sum(b.begin(), b.end(), b.begin());     // sumas de prefijos
    for (int x : b) cout << x << " ";
    cout << "\n";

    cout << count(a.begin(), a.end(), 3) << " " << binary_search(a.begin(), a.end(), 4) << "\n";
    return 0;
}
```

Notemos que `next_permutation` debe empezar desde el arreglo **ordenado** para generar todas las permutaciones sin repetir. Con elementos repetidos, tampoco repite permutaciones iguales. Por otro lado, `unique` solo quita duplicados consecutivos, por lo que debemos ordenar antes.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Palindrome Reorder](https://cses.fi/problemset/task/1755) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Petya and Strings](https://codeforces.com/problemset/problem/112/A) | Codeforces 112A | 800 | implementación, strings |
| <input type="checkbox" disabled> | Fácil | [Boy or Girl](https://codeforces.com/problemset/problem/236/A) | Codeforces 236A | 800 | fuerza bruta, implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación |
| <input type="checkbox" disabled> | Medio | [Email address](https://codeforces.com/problemset/problem/41/C) | Codeforces 41C | 1300 | análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Medio | [Text Document Analysis](https://codeforces.com/problemset/problem/723/B) | Codeforces 723B | 1100 | análisis de expresiones, implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Spreadsheet](https://codeforces.com/problemset/problem/1/B) | Codeforces 1B | 1600 | implementación, matemática |
| <input type="checkbox" disabled> | Difícil | [Balanced Bitstring](https://codeforces.com/problemset/problem/1404/A) | Codeforces 1404A | 1500 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Decreasing String](https://codeforces.com/problemset/problem/1886/C) | Codeforces 1886C | 1600 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Jabber ID](https://codeforces.com/problemset/problem/21/A) | Codeforces 21A | 1900 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Three Religions](https://codeforces.com/problemset/problem/1149/B) | Codeforces 1149B | 2200 | DP, implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Logging](https://codeforces.com/problemset/problem/16/D) | Codeforces 16D | 1900 | implementación, strings <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **`getline` justo después de `cin >> n`**: lee una línea vacía. Hay que consumir el salto de línea antes.
- **`accumulate(..., 0)` con `long long`**: la suma se calcula con `int` y tenemos overflow. Usa `0LL`.
- **`lower_bound` en un rango sin ordenar**: no falla, pero responde cualquier cosa.
- **`unique` sin ordenar antes**, o sin `erase`: `unique` no cambia el tamaño del `vector`, solo reubica los elementos.
- **Olvidar `\r` en Windows**: si la entrada trae `\r\n`, la última palabra de cada línea puede terminar con `\r`.
