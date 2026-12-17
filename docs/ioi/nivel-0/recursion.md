---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "PF1, PF4"
---

# Funciones y recursión

!!! abstract "En una frase"
    Dividir un problema en problemas más pequeños del mismo tipo, y resolverlos con una función que se llama a sí misma.

## Qué cubre

- Definir funciones y pasar parámetros (por valor y por referencia).
- Recursión: caso base y caso recursivo.
- Profundidad de la recursión y costo.

## Intuición

Para mover una torre de $n$ discos, movemos primero una torre de $n - 1$ discos, luego el disco más grande y luego la torre de $n - 1$ otra vez. Fijémonos en que el problema se reduce a uno más pequeño igual, hasta llegar a un solo disco (el **caso base**).

## Concepto

Toda recursión necesita tres cosas:

1. **Caso base:** cuándo parar.
2. **Paso recursivo:** cómo reducir el problema.
3. **Garantía de avance:** cada llamada se acerca al caso base.

El costo depende de cuántas llamadas se hacen. Por ejemplo, Fibonacci calculado de forma ingenua repite trabajo y crece como $2^n$, y eso lo arreglamos con DP (ver [Introducción a DP](../nivel-2/dp-intro.md)).

## Ejemplo resuelto

**Problema.** Torres de Hanói: mueva $n$ discos de la varilla 1 a la 3, usando la 2 como ayuda. Imprima la cantidad de movimientos y cada movimiento ($n \le 16$).

```cpp
#include <bits/stdc++.h>
using namespace std;

void hanoi(int n, int origen, int ayuda, int destino) {
    if (n == 0) return;                          // caso base
    hanoi(n - 1, origen, destino, ayuda);        // mover n-1 a la varilla de ayuda
    cout << origen << " " << destino << "\n";    // mover el disco más grande
    hanoi(n - 1, ayuda, origen, destino);        // mover n-1 sobre el disco grande
}

int main() {
    int n;
    cin >> n;
    cout << (1 << n) - 1 << "\n";   // 2^n - 1 movimientos
    hanoi(n, 1, 2, 3);
    return 0;
}
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Weird Algorithm](https://cses.fi/problemset/task/1068) | CSES | n/d | puedes resolverlo con recursión o con un bucle. |
| <input type="checkbox" disabled> | Fácil | [Permutation Transformation](https://codeforces.com/problemset/problem/1490/D) | Codeforces 1490D | 1200 | DFS, divide y vencerás, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Greetings](https://codeforces.com/problemset/problem/1915/F) | Codeforces 1915F | 1500 | estructuras de datos, divide y vencerás, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Tower of Hanoi](https://cses.fi/problemset/task/2165) | CSES | n/d | el ejemplo de arriba. |
| <input type="checkbox" disabled> | Medio | [Gray Code](https://cses.fi/problemset/task/2205) | CSES | n/d | se construye de forma recursiva. |
| <input type="checkbox" disabled> | Medio | [Masha and a Beautiful Tree](https://codeforces.com/problemset/problem/1741/D) | Codeforces 1741D | 1300 | DFS, divide y vencerás, grafos, ordenamiento, árboles |
| <input type="checkbox" disabled> | Difícil | [a-Good String](https://codeforces.com/problemset/problem/1385/D) | Codeforces 1385D | 1500 | máscaras de bits, fuerza bruta, divide y vencerás, DP, implementación |
| <input type="checkbox" disabled> | Difícil | [Code For 1](https://codeforces.com/problemset/problem/768/B) | Codeforces 768B | 1600 | constructivo, DFS, divide y vencerás |
| <input type="checkbox" disabled> | Difícil | [Equivalent Strings](https://codeforces.com/problemset/problem/559/B) | Codeforces 559B | 1700 | divide y vencerás, hashing, ordenamiento, strings |
| <input type="checkbox" disabled> | Muy difícil | [One Occurrence](https://codeforces.com/problemset/problem/1000/F) | Codeforces 1000F | 2400 | estructuras de datos, divide y vencerás |
| <input type="checkbox" disabled> | Muy difícil | [Xenia and Tree](https://codeforces.com/problemset/problem/342/E) | Codeforces 342E | 2400 | estructuras de datos, divide y vencerás, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) | Codeforces 868F | 2500 | divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Olvidar el caso base: la recursión no termina y el programa se cae (desbordamiento de pila).
- Recursión demasiado profunda (por ejemplo, $10^6$ niveles): puede fallar. Mejor reescribamos con un bucle.
- Pasar estructuras grandes por valor en cada llamada: usemos referencias.
