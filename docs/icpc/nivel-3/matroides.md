---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Matroides y el algoritmo voraz

!!! abstract "En una frase"
    Un **matroide** es una familia de subconjuntos "independientes" con tres propiedades sencillas; cuando un problema tiene esa estructura, el voraz "ordenar por peso y quedarnos con lo que no rompa la independencia" es **siempre** óptimo.

## Qué cubre

- Los axiomas del matroide y ejemplos habituales.
- Por qué el voraz funciona.
- Matroide de la base XOR (independencia lineal sobre $\mathbb{F}_2$) y una mención de la intersección de matroides.

## Intuición

Kruskal es un voraz que funciona. También lo es "elegir la mejor entrega de cada fecha" en cierta planificación. ¿Qué tienen en común? Todos trabajan con conjuntos que podemos **extender uno a uno** sin trampas. Los matroides son esa estructura abstracta.

## Concepto

Un **matroide** es un par $(E, \mathcal{I})$ donde $\mathcal{I}$ (los conjuntos **independientes**) cumple:

1. $\emptyset \in \mathcal{I}$.
2. **Hereditaria**: si $A \in \mathcal{I}$ y $B \subseteq A$, entonces $B \in \mathcal{I}$.
3. **Intercambio**: si $A, B \in \mathcal{I}$ con $|A| < |B|$, existe $x \in B \setminus A$ tal que $A \cup \{x\} \in \mathcal{I}$.

Ejemplos:

| Matroide | Independientes |
|---|---|
| **Gráfico** | conjuntos de aristas sin ciclos (bosques); Kruskal es su voraz |
| **Lineal** | vectores linealmente independientes (sobre reales, módulo $p$ o $\mathbb{F}_2$) |
| **Uniforme** | conjuntos de a lo sumo $k$ elementos |
| **De partición** | a lo sumo $c_i$ elementos de cada grupo $i$ |

**Teorema del voraz.** Para pesos cualesquiera, el algoritmo "ordenar por peso decreciente y agregar cada elemento si el conjunto sigue siendo independiente" devuelve un independiente de **peso máximo**. Además todos los independientes maximales tienen el mismo tamaño (el **rango**).

### Base XOR

Los enteros como vectores de bits son un matroide lineal sobre $\mathbb{F}_2$: un conjunto es independiente si ningún subconjunto no vacío tiene XOR $0$. Mantenemos una **base** con un vector por cada bit más alto; para insertar $x$, lo reducimos con la base (`x ^= base[b]`) y, si no se anula, lo agregamos. Con ella resolvemos:

- el mayor XOR de un subconjunto,
- el subconjunto independiente de **peso máximo** (voraz),
- cuántos valores distintos se pueden obtener ($2^{\text{rango}}$).

### Intersección de matroides

Si cada elemento debe respetar **dos** restricciones de matroide a la vez (por ejemplo, "un bosque" y "a lo sumo $c_i$ de cada color"), el voraz ya no sirve, pero hay un algoritmo de **caminos de aumento** polinomial. Se usa muy poco en competencias, pero conviene reconocerlo cuando el voraz falla.

## Ejemplo resuelto

**Problema.** $n$ objetos, cada uno con un peso y un vector de hasta 60 bits. Elija un conjunto de objetos cuyos vectores sean linealmente independientes (sobre XOR) de modo que la suma de pesos sea máxima.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// El conjunto de vectores linealmente independientes sobre GF(2) (XOR) es un matroide.
// Por eso el greedy "ordenar por peso decreciente y quedarse con el que sea independiente" es óptimo.
int main() {
    int n;
    cin >> n;
    vector<pair<ll, ll>> v(n);                             // (peso, vector de hasta 60 bits)
    for (auto &[peso, vec] : v) cin >> peso >> vec;
    sort(v.rbegin(), v.rend());                            // mayor peso primero

    ll base[61] = {};                                      // base[b]: vector de la base con bit más alto = b
    ll total = 0;
    int tomados = 0;
    for (auto [peso, x] : v) {
        for (int b = 60; b >= 0 && x; b--) {
            if (!(x >> b & 1)) continue;
            if (!base[b]) {                                // x es independiente de los anteriores: se toma
                base[b] = x;
                total += peso;
                tomados++;
                x = 0;
                break;
            }
            x ^= base[b];                                  // reducir x con la base
        }
    }
    cout << tomados << " " << total << "\n";
    return 0;
}
```

Comprobé el programa contra una búsqueda exhaustiva de subconjuntos (300 casos pequeños).

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Maximum Xor Subset](https://cses.fi/problemset/task/3191) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Number of Subset Xors](https://cses.fi/problemset/task/3211) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Maximal AND](https://codeforces.com/problemset/problem/1669/H) | Codeforces 1669H | 1300 | máscaras de bits, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [K Subset Xors](https://cses.fi/problemset/task/3192) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Maximum Xor Subarray](https://cses.fi/problemset/task/1655) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [AND, OR and square sum](https://codeforces.com/problemset/problem/1368/D) | Codeforces 1368D | 1700 | máscaras de bits, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Mahmoud and Ehab and yet another xor task](https://codeforces.com/problemset/problem/959/F) | Codeforces 959F | 2400 | máscaras de bits, DP, matemática, matrices |
| <input type="checkbox" disabled> | Difícil | [Square Subsets](https://codeforces.com/problemset/problem/895/C) | Codeforces 895C | 2000 | máscaras de bits, combinatoria, DP, matemática |
| <input type="checkbox" disabled> | Difícil | [Binary Wine](https://codeforces.com/problemset/problem/2165/C) | Codeforces 2165C | 2000 | máscaras de bits, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Ivan and Burgers](https://codeforces.com/problemset/problem/1100/F) | Codeforces 1100F | 2500 | estructuras de datos, divide y vencerás, voraz, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Gellyfish and Forget-Me-Not](https://codeforces.com/problemset/problem/2115/D) | Codeforces 2115D | 2900 | máscaras de bits, DP, juegos, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [PolandBall and Gifts](https://codeforces.com/problemset/problem/755/F) | Codeforces 755F | 2600 | máscaras de bits, DP, voraz <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar el voraz sin verificar los axiomas**: la propiedad de intercambio es lo que lo justifica; el problema de la mochila, por ejemplo, **no** es un matroide.
- **No ordenar por peso decreciente**: para el máximo ordenamos de mayor a menor.
- **Olvidar que los pesos negativos** simplemente no se agregan (si el rango no es obligatorio).
- **Reducir con la base en el orden equivocado**: reducimos por el bit más alto primero.
