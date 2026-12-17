---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "PF3, AL3b"
---

# STL esencial: `sort`, `pair`, `set`, `map`

!!! abstract "En una frase"
    Con la biblioteca estándar de C++ usamos estructuras que ya están hechas, en lugar de escribirlas desde cero.

## Qué cubre

- `sort` y comparaciones.
- `pair` y `tuple`.
- `set`, `multiset` y `map`.
- Costos de cada operación.

## Concepto

Veamos qué nos ofrece la biblioteca y cuánto cuesta cada cosa:

| Estructura | Para qué | Costo por operación |
|---|---|---|
| `sort(a.begin(), a.end())` | Ordenar | $O(n \log n)$ en total |
| `set<T>` | Conjunto ordenado, sin repetidos | $O(\log n)$ |
| `multiset<T>` | Igual, con repetidos | $O(\log n)$ |
| `map<K, V>` | Asociar clave con valor, ordenado por clave | $O(\log n)$ |
| `pair<A, B>` | Dos valores juntos; se compara primero `first` y luego `second` | $O(1)$ |

!!! note "Sobre `unordered_map`"
    Es más rápido en promedio ($O(1)$), pero un juez con casos adversarios puede degradarlo. Lo mejor es empezar con `map` y `set`, y cambiarlos solo si hace falta. Además, las tablas hash están **excluidas del sílabo de la IOI**, por lo que nunca serán necesarias.

## Ejemplo resuelto

**Problema.** Dados $n$ textos, imprima cada texto distinto con la cantidad de veces que aparece, en orden alfabético.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    map<string, int> veces;
    for (int i = 0; i < n; i++) {
        string s;
        cin >> s;
        veces[s]++;
    }
    for (auto &[texto, c] : veces) cout << texto << " " << c << "\n";
    return 0;
}
```

Notemos que el `map` ya está ordenado por clave, así que el recorrido sale en orden alfabético. Con $n = 2 \times 10^5$ son unos $4 \times 10^6$ pasos.

## Código plantilla

```cpp
set<int> s;
s.insert(5);
s.erase(5);
bool esta = s.count(5) > 0;
auto it = s.lower_bound(3);        // primer elemento >= 3
if (it != s.end()) cout << *it;

multiset<int> ms;
ms.insert(4);
ms.erase(ms.find(4));              // borra UNA copia (ms.erase(4) borra todas)

vector<pair<int,int>> v = {{2, 1}, {1, 5}, {1, 2}};
sort(v.begin(), v.end());          // (1,2) (1,5) (2,1)
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Distinct Numbers](https://cses.fi/problemset/task/1621) | CSES | n/d | contar valores distintos con un `set`. |
| <input type="checkbox" disabled> | Fácil | [Medium Number](https://codeforces.com/problemset/problem/1760/A) | Codeforces 1760A | 800 | implementación, ordenamiento |
| <input type="checkbox" disabled> | Fácil | [Twins](https://codeforces.com/problemset/problem/160/A) | Codeforces 160A | 900 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Restaurant Customers](https://cses.fi/problemset/task/1619) | CSES | n/d | ordenar eventos de entrada y salida. |
| <input type="checkbox" disabled> | Medio | [Concert Tickets](https://cses.fi/problemset/task/1091) | CSES | n/d | `multiset` con `upper_bound`. |
| <input type="checkbox" disabled> | Medio | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación |
| <input type="checkbox" disabled> | Difícil | [Distinct Characters Queries](https://codeforces.com/problemset/problem/1234/D) | Codeforces 1234D | 1600 | estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [Boxers](https://codeforces.com/problemset/problem/1203/E) | Codeforces 1203E | 1500 | voraz, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Decrease the Sum of Digits](https://codeforces.com/problemset/problem/1409/D) | Codeforces 1409D | 1500 | voraz, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Multiset](https://codeforces.com/problemset/problem/1354/D) | Codeforces 1354D | 1900 | búsqueda binaria, estructuras de datos |
| <input type="checkbox" disabled> | Muy difícil | [OpenStreetMap](https://codeforces.com/problemset/problem/1195/E) | Codeforces 1195E | 2100 | estructuras de datos, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Sereja and Brackets](https://codeforces.com/problemset/problem/380/C) | Codeforces 380C | 2000 | estructuras de datos, planificación <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Usar `ms.erase(x)` en un `multiset` y borrar todas las copias en vez de una.
- Usar `v[x]` en un `map` solo para consultar: **crea** la clave con valor 0. Para consultar, usemos `count` o `find`.
- Modificar un contenedor mientras lo recorremos con un iterador.
- Usar `set` cuando necesitamos el índice (no existe `s[i]`).
