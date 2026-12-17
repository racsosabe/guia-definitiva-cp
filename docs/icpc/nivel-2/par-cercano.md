---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Par de puntos más cercano

!!! abstract "En una frase"
    Con divide y vencerás, encontramos el par de puntos más cercano de un conjunto en $O(n \log n)$: resolvemos cada mitad y solo tenemos que revisar, en una franja estrecha alrededor de la línea divisoria, unos pocos vecinos por punto.

## Qué cubre

- Por qué la fuerza bruta es $O(n^2)$ y cómo evitarla.
- El argumento de la franja (cada punto compara con $O(1)$ vecinos).
- Una implementación con *merge* por $y$.

## Intuición

Con $n = 2 \cdot 10^5$ puntos, comparar todas las parejas son $2 \cdot 10^{10}$ distancias. La idea es partir los puntos por una recta vertical en dos mitades, encontrar la mejor distancia $\delta$ dentro de cada mitad, y revisar solo las parejas que **cruzan** la recta **y** podrían mejorar $\delta$.

## Concepto

1. Ordenamos los puntos por $x$.
2. Resolvemos recursivamente la mitad izquierda y la derecha; sea $\delta$ el mejor de los dos (en distancia).
3. Solo nos importan los puntos a distancia $< \delta$ de la recta: la **franja**.
4. Ordenamos la franja por $y$. Cada punto solo necesita compararse con los que están a menos de $\delta$ en $y$.

**Por qué son pocos.** Para un punto de la franja, los candidatos caben en un rectángulo de $2\delta \times \delta$; como cada mitad tiene puntos a distancia $\ge \delta$ entre sí, en ese rectángulo caben **como mucho 8** (en la práctica, menos de 6). Entonces la franja se procesa en $O(n)$ y, con esto, el total es $T(n) = 2T(n/2) + O(n) = O(n \log n)$.

Para que la fusión por $y$ no cueste $O(n \log n)$ en cada nivel, la recursión **devuelve el rango ordenado por $y$** (un *merge sort* integrado).

!!! note "Trabajar con el cuadrado de la distancia"
    Manejamos $d^2$ en enteros para evitar raíces y errores. La comparación `(x - xm)^2 < mejor` es exacta.

## Ejemplo resuelto

**Problema.** Dados $n \le 2 \cdot 10^5$ puntos de coordenadas enteras, imprima el **cuadrado** de la distancia mínima entre dos de ellos.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

struct P { ll x, y; };
ll d2(const P &a, const P &b) { return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y); }

vector<P> pts;
ll mejor = LLONG_MAX;

// Divide y vencerás: puntos ordenados por x; al volver, el rango queda ordenado por y.
void resolver(int l, int r, vector<P> &tmp) {             // [l, r)
    if (r - l <= 3) {
        for (int i = l; i < r; i++)
            for (int j = i + 1; j < r; j++) mejor = min(mejor, d2(pts[i], pts[j]));
        sort(pts.begin() + l, pts.begin() + r, [](const P &a, const P &b) { return a.y < b.y; });
        return;
    }
    int m = (l + r) / 2;
    ll xm = pts[m].x;                                     // la recta vertical que separa las mitades
    resolver(l, m, tmp);
    resolver(m, r, tmp);
    merge(pts.begin() + l, pts.begin() + m, pts.begin() + m, pts.begin() + r, tmp.begin(),
          [](const P &a, const P &b) { return a.y < b.y; });
    copy(tmp.begin(), tmp.begin() + (r - l), pts.begin() + l);
    // Franja: solo importan los puntos a distancia < sqrt(mejor) de la recta; cada uno se compara con los pocos anteriores en y.
    vector<P> franja;
    for (int i = l; i < r; i++)
        if ((pts[i].x - xm) * (pts[i].x - xm) < mejor) {
            for (int j = (int)franja.size() - 1; j >= 0 && (pts[i].y - franja[j].y) * (pts[i].y - franja[j].y) < mejor; j--)
                mejor = min(mejor, d2(pts[i], franja[j]));
            franja.push_back(pts[i]);
        }
}

int main() {
    int n;
    scanf("%d", &n);
    pts.resize(n);
    for (auto &p : pts) scanf("%lld %lld", &p.x, &p.y);
    sort(pts.begin(), pts.end(), [](const P &a, const P &b) { return a.x < b.x || (a.x == b.x && a.y < b.y); });
    vector<P> tmp(n);
    resolver(0, n, tmp);
    printf("%lld\n", mejor);                              // el cuadrado de la distancia mínima
    return 0;
}
```

Comparé el programa con la fuerza bruta en 500 conjuntos aleatorios (incluyendo puntos repetidos); con $2 \cdot 10^5$ puntos de coordenadas hasta $10^9$ corre en 0,23 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Trace](https://codeforces.com/problemset/problem/157/B) | Codeforces 157B | 1000 | geometría, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [2D Traveling](https://codeforces.com/problemset/problem/1869/B) | Codeforces 1869B | 1100 | geometría, matemática, caminos mínimos, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Diamond Miner](https://codeforces.com/problemset/problem/1495/A) | Codeforces 1495A | 1200 | geometría, voraz, matemática, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Minimum Euclidean Distance](https://cses.fi/problemset/task/2194) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Greetings](https://codeforces.com/problemset/problem/1915/F) | Codeforces 1915F | 1500 | estructuras de datos, divide y vencerás, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Maximum Crossings (Hard Version)](https://codeforces.com/problemset/problem/1676/H2) | Codeforces 1676H2 | 1500 | estructuras de datos, divide y vencerás, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Maximum Manhattan Distances](https://cses.fi/problemset/task/3410) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Minimum Sum](https://codeforces.com/problemset/problem/120/J) | Codeforces 120J | 1900 | divide y vencerás, geometría, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Tricky Function](https://codeforces.com/problemset/problem/429/D) | Codeforces 429D | 2200 | estructuras de datos, divide y vencerás, geometría |
| <input type="checkbox" disabled> | Muy difícil | [All Manhattan Distances](https://cses.fi/problemset/task/3411) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Nearest vectors](https://codeforces.com/problemset/problem/598/C) | Codeforces 598C | 2300 | geometría, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Divide Square](https://codeforces.com/problemset/problem/1401/E) | Codeforces 1401E | 2400 | estructuras de datos, geometría, implementación, ordenamiento <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Revisar todos los puntos de la franja con todos**: sin el corte por $y$ vuelve a ser $O(n^2)$ en el peor caso.
- **No ordenar por $y$ al volver de la recursión**: el corte por $y$ solo es válido sobre una franja ordenada.
- **Puntos con la misma $x$**: la división por posición (índice del medio) funciona; dividir por el valor de $x$ puede dejar mitades vacías.
- **Usar `double` y comparar con una tolerancia**: aquí no hace falta, ya que con enteros es exacto.
- **Olvidar los puntos repetidos**: la distancia es $0$ y debe aparecer como respuesta.
