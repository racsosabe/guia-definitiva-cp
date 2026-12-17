---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "PF3"
---

# Arreglos, `vector` y `string`

!!! abstract "En una frase"
    Con estas estructuras guardamos muchos datos juntos y accedemos a cada uno por su posición.

## Qué cubre

- Arreglos de C y `vector`.
- Matrices (`vector` de `vector`).
- `string`: longitud, acceso, subcadenas.
- Arreglos de conteo (frecuencias).

## Concepto

Veamos las operaciones que más vamos a usar:

| Operación | Código | Costo |
|---|---|---|
| Crear con $n$ ceros | `vector<int> a(n, 0);` | $O(n)$ |
| Acceder | `a[i]` | $O(1)$ |
| Agregar al final | `a.push_back(x);` | $O(1)$ amortizado |
| Tamaño | `int(a.size())` | $O(1)$ |
| Matriz $n \times m$ | `vector<vector<int>> g(n, vector<int>(m));` | $O(nm)$ |
| Subcadena | `s.substr(pos, len)` | $O(len)$ |

Notemos que los índices van de `0` a $n - 1$.

!!! tip "Arreglo de conteo"
    Si los valores son pocos (por ejemplo, letras), un arreglo de frecuencias es más rápido y simple que un `map`, así que podemos usar `int cnt[26]` con `cnt[c - 'a']++`.

## Ejemplo resuelto

**Problema.** Dado un texto en minúsculas, diga cuántas veces aparece cada letra que sí aparece.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<int> cnt(26, 0);
    for (char c : s) cnt[c - 'a']++;
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > 0) cout << char('a' + i) << " " << cnt[i] << "\n";
    }
    return 0;
}
```

Con la entrada `abracadabra`, el programa imprime `a 5`, `b 2`, `c 1`, `d 1`, `r 2`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Repetitions](https://cses.fi/problemset/task/1069) | CSES | n/d | recorrer un `string` contando rachas. |
| <input type="checkbox" disabled> | Fácil | [Permutations](https://cses.fi/problemset/task/1070) | CSES | n/d | construir un `vector` con una regla. |
| <input type="checkbox" disabled> | Fácil | [Way Too Long Words](https://codeforces.com/problemset/problem/71/A) | Codeforces 71A | 800 | strings |
| <input type="checkbox" disabled> | Medio | [Palindrome Reorder](https://cses.fi/problemset/task/1755) | CSES | n/d | conteo de letras con un arreglo de 26. |
| <input type="checkbox" disabled> | Medio | [Gray Code](https://cses.fi/problemset/task/2205) | CSES | n/d | construir cadenas de bits. |
| <input type="checkbox" disabled> | Medio | [Sort the Array](https://codeforces.com/problemset/problem/451/B) | Codeforces 451B | 1300 | implementación, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Two Substrings](https://codeforces.com/problemset/problem/550/A) | Codeforces 550A | 1500 | fuerza bruta, DP, voraz, implementación, strings |
| <input type="checkbox" disabled> | Difícil | [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | Codeforces 276C | 1500 | estructuras de datos, voraz, implementación, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Password](https://codeforces.com/problemset/problem/126/B) | Codeforces 126B | 1700 | búsqueda binaria, DP, hashing, estructuras de sufijos, strings |
| <input type="checkbox" disabled> | Muy difícil | [String Reorder](https://cses.fi/problemset/task/1743) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Prefixes and Suffixes](https://codeforces.com/problemset/problem/432/D) | Codeforces 432D | 2000 | DP, estructuras de sufijos, strings, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Tavas and Malekas](https://codeforces.com/problemset/problem/535/D) | Codeforces 535D | 1900 | voraz, hashing, estructuras de sufijos, strings |

## Errores comunes

- Acceder a `a[n]` (fuera de rango): da error de ejecución o basura, así que ten cuidado con los límites.
- Declarar un arreglo global demasiado pequeño para el máximo del enunciado.
- Comparar `i < a.size()` con un $i$ negativo: `size()` es sin signo, por lo que debemos convertir con `int(a.size())`.
- Copiar vectores grandes por valor al pasarlos a una función; mejor pasémoslos por referencia (`const vector<int> &a`).
