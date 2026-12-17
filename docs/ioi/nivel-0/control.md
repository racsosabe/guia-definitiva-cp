---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "PF1"
---

# Condicionales y bucles

!!! abstract "En una frase"
    Con `if` tomamos decisiones y con `for` y `while` repetimos trabajo: son la base de todo programa.

## Qué cubre

- `if`, `else`, `switch`.
- `for`, `while`, `break`, `continue`.
- Bucles anidados y su costo.
- Recorrer hasta la raíz cuadrada.

## Intuición

Un bucle simple de $n$ pasos cuesta $O(n)$, y dos bucles anidados de $n$ pasos cada uno cuestan $O(n^2)$. Notemos que casi toda mejora de un algoritmo consiste en **evitar un bucle** o **acortarlo**, y un ejemplo clásico es recorrer solo hasta $\sqrt{n}$.

## Ejemplo resuelto

**Problema.** Cuente los divisores de $n$ (hasta $10^{12}$).

**Idea.** Si $d$ divide a $n$, también lo divide $n / d$. Entonces nos basta probar $d$ hasta $\sqrt{n}$ y contar los dos divisores juntos.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long cuenta = 0;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d == 0) {
            cuenta++;                // el divisor d
            if (d != n / d) cuenta++; // su pareja n / d, si es distinta
        }
    }
    cout << cuenta << "\n";
    return 0;
}
```

Probar todos los $d$ de 1 a $n$ serían $10^{12}$ pasos (imposible), mientras que hasta $\sqrt{n}$ son $10^6$ (instantáneo).

## Código plantilla

```cpp
for (int i = 0; i < n; i++) { /* ... */ }      // de 0 a n-1
for (int x : a) { /* ... */ }                    // recorrer un vector
while (cond) { /* ... */ }                       // repetir mientras cond
if (a > b) { /* ... */ } else if (a == b) { /* ... */ } else { /* ... */ }
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Repetitions](https://cses.fi/problemset/task/1069) | CSES | n/d | un recorrido con un contador. |
| <input type="checkbox" disabled> | Fácil | [Increasing Array](https://cses.fi/problemset/task/1094) | CSES | n/d | un recorrido que va corrigiendo. |
| <input type="checkbox" disabled> | Fácil | [Yet Another Two Integers Problem](https://codeforces.com/problemset/problem/1409/A) | Codeforces 1409A | 800 | voraz, matemática |
| <input type="checkbox" disabled> | Medio | [Coin Piles](https://cses.fi/problemset/task/1754) | CSES | n/d | encontrar la condición matemática. |
| <input type="checkbox" disabled> | Medio | [Two Knights](https://cses.fi/problemset/task/1072) | CSES | n/d | contar con fórmulas, comprobando con un programa lento. |
| <input type="checkbox" disabled> | Medio | [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | Codeforces 189A | 1300 | fuerza bruta, DP |
| <input type="checkbox" disabled> | Difícil | [Mex Grid Construction](https://cses.fi/problemset/task/3419) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Divisibility by Eight](https://codeforces.com/problemset/problem/550/C) | Codeforces 550C | 1500 | fuerza bruta, DP, matemática |
| <input type="checkbox" disabled> | Difícil | [24 Game](https://codeforces.com/problemset/problem/468/A) | Codeforces 468A | 1500 | constructivo, voraz, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Grid Coloring I](https://cses.fi/problemset/task/3311) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Three Integers](https://codeforces.com/problemset/problem/1311/D) | Codeforces 1311D | 2000 | fuerza bruta, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Psychos in a Line](https://codeforces.com/problemset/problem/319/B) | Codeforces 319B | 1900 | estructuras de datos, implementación <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- **Bucle infinito** por olvidar actualizar la variable.
- **Error de uno** (*off by one*): $i < n$ frente a `i <= n`.
- Usar `int` en `d * d <= n` cuando $n$ es grande: `d * d` hace overflow. Declaremos $d$ como `long long`.
- Poner `;` justo después del `for` o del `if`.
