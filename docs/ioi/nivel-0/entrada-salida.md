---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "PF1"
---

# Entrada y salida en C++

!!! abstract "En una frase"
    Leer los datos tal como los pide el enunciado y escribir la respuesta exactamente en el formato esperado, sin perder tiempo.

## Qué cubre

- `cin` y `cout` con la configuración rápida.
- Varios casos de prueba en una misma entrada.
- Leer hasta el final de la entrada y leer líneas completas.
- Imprimir decimales con precisión.

## Intuición

El juez compara nuestra salida con la esperada, carácter por carácter (con algo de tolerancia a espacios y saltos de línea al final). Por eso, un espacio de más en medio o un texto distinto a "YES" hace que la respuesta sea incorrecta aunque nuestro algoritmo esté bien.

## Código plantilla

**Varios casos de prueba** (la primera línea es $t$, luego vienen $t$ casos):

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        long long mx = LLONG_MIN;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            mx = max(mx, x);
        }
        cout << mx << "\n";
    }
    return 0;
}
```

Entrada de ejemplo:

```text
2
3
5 -1 7
2
-4 -9
```

Salida esperada: `7` y luego `-4`.

**Otros casos que aparecen**

```cpp
// Leer hasta el final de la entrada
long long x;
while (cin >> x) { /* procesar x */ }

// Leer una línea completa (con espacios). Si antes leíste un número, descarta el salto de línea:
string linea;
cin >> ws;
getline(cin, linea);

// Imprimir un decimal con 6 cifras
double r = 2.0 / 3;
cout << fixed << setprecision(6) << r << "\n";
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Weird Algorithm](https://cses.fi/problemset/task/1068) | CSES | n/d | leer un número e imprimir una secuencia en una línea. |
| <input type="checkbox" disabled> | Fácil | [Missing Number](https://cses.fi/problemset/task/1083) | CSES | n/d | leer `n - 1` números y calcular el que falta. |
| <input type="checkbox" disabled> | Fácil | [Repetitions](https://cses.fi/problemset/task/1069) | CSES | n/d | leer un texto largo. |
| <input type="checkbox" disabled> | Medio | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación |
| <input type="checkbox" disabled> | Medio | [Email address](https://codeforces.com/problemset/problem/41/C) | Codeforces 41C | 1300 | análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Medio | [Train and Peter](https://codeforces.com/problemset/problem/8/A) | Codeforces 8A | 1200 | strings |
| <input type="checkbox" disabled> | Difícil | [BerOS file system](https://codeforces.com/problemset/problem/20/A) | Codeforces 20A | 1700 | implementación |
| <input type="checkbox" disabled> | Difícil | [Spreadsheet](https://codeforces.com/problemset/problem/1/B) | Codeforces 1B | 1600 | implementación, matemática |
| <input type="checkbox" disabled> | Difícil | [Newspaper Headline](https://codeforces.com/problemset/problem/91/A) | Codeforces 91A | 1500 | voraz, strings |
| <input type="checkbox" disabled> | Muy difícil | [Jabber ID](https://codeforces.com/problemset/problem/21/A) | Codeforces 21A | 1900 | implementación, strings |
| <input type="checkbox" disabled> | Muy difícil | [Palindrome Degree](https://codeforces.com/problemset/problem/7/D) | Codeforces 7D | 2200 | hashing, strings |
| <input type="checkbox" disabled> | Muy difícil | [Palindromes](https://codeforces.com/problemset/problem/137/D) | Codeforces 137D | 1900 | DP, strings |

## Errores comunes

- Mezclar `cin` con `scanf` después de `sync_with_stdio(false)`.
- Usar `endl` en bucles largos: es lento, así que usemos `"\n"`.
- Imprimir texto extra ("La respuesta es: ...") cuando el juez espera solo el valor.
- Olvidar `cin >> ws` antes de `getline` y terminar leyendo una línea vacía.
