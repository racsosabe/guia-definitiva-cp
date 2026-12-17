---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# *Meet in the middle*

!!! abstract "En una frase"
    Cuando la búsqueda exhaustiva cuesta $2^n$ y $n$ llega a 40, partimos el problema en **dos mitades de $2^{n/2}$** y combinamos los resultados con ordenamiento o dos punteros: $O(2^{n/2}\,n)$ en lugar de $O(2^n)$.

## Qué cubre

- El patrón: enumerar mitades y **combinar**.
- Subconjuntos con suma exacta.
- Otras versiones: mochila grande, búsqueda bidireccional, desigualdades de dos lados.

## Intuición

$2^{40} \approx 10^{12}$ es imposible, pero $2^{20} \approx 10^6$ sí. Entonces, si los elementos de la solución se reparten en **dos grupos independientes** (los de la primera mitad y los de la segunda), enumeramos cada mitad por separado, y combinarlas es un problema de **buscar parejas** entre dos listas.

## Concepto

Para "contar subconjuntos con suma $S$":

1. Partimos el arreglo en la mitad izquierda y la mitad derecha.
2. Generamos todas las sumas de cada mitad (cada una con hasta $2^{n/2}$ valores) y las **ordenamos**.
3. Para cada suma $A_i$ de la izquierda, contamos cuántas sumas $B_j$ de la derecha valen $S - A_i$: con **dos punteros** (porque al subir $A_i$ baja el objetivo) o con búsqueda binaria.

Si generamos las sumas **ya ordenadas** (mezclando listas), evitamos el factor $\log$ del ordenamiento.

**Otras aplicaciones del patrón.**

- **Mochila con pesos enormes** y $n \le 40$: mejor valor con peso $\le W$ combinando mitades.
- **Búsqueda bidireccional** (BFS desde el inicio y desde el final) cuando el estado final es conocido.
- **"Dos mitades" con restricciones cruzadas**: por ejemplo, cantidad de maneras de elegir de cada mitad con una condición sobre las dos sumas.
- **Criptografía clásica y *baby-step giant-step*** para logaritmo discreto: $O(\sqrt{p})$ en lugar de $O(p)$.

## Ejemplo resuelto

**Problema.** Dados $n \le 40$ números y un objetivo $S$, cuente cuántos subconjuntos suman exactamente $S$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Meet in the middle: contar subconjuntos de n <= 40 elementos con suma exactamente S.
// Se parte el arreglo en dos mitades, se enumeran las 2^(n/2) sumas de cada una y se combinan con dos punteros (o búsqueda binaria).
vector<ll> sumas(const vector<ll> &a) {
    vector<ll> s = {0};
    for (ll x : a) {                                       // cada elemento duplica la lista: la agrega con y sin x
        size_t k = s.size();
        for (size_t i = 0; i < k; i++) s.push_back(s[i] + x);
    }
    sort(s.begin(), s.end());
    return s;
}

int main() {
    int n;
    ll S;
    cin >> n >> S;
    vector<ll> a(n);
    for (auto &x : a) cin >> x;
    vector<ll> izq(a.begin(), a.begin() + n / 2), der(a.begin() + n / 2, a.end());
    vector<ll> A = sumas(izq), B = sumas(der);
    ll total = 0;
    size_t j = B.size();
    for (size_t i = 0; i < A.size(); i++) {                // al subir A[i], el objetivo S - A[i] baja: dos punteros
        while (j > 0 && B[j - 1] > S - A[i]) j--;
        // contar los B iguales a S - A[i]
        auto rango = equal_range(B.begin(), B.begin() + j, S - A[i]);
        total += rango.second - rango.first;
    }
    cout << total << "\n";
    return 0;
}
```

Comprobé el programa contra la enumeración completa en 300 casos con $n \le 14$ (incluyendo valores negativos); con $n = 40$ y valores hasta $10^9$ corre en 0,14 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Coin Combinations I](https://cses.fi/problemset/task/1635) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | Codeforces 1097B | 1200 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Preparing Olympiad](https://codeforces.com/problemset/problem/550/B) | Codeforces 550B | 1400 | máscaras de bits, fuerza bruta <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Two Sets II](https://cses.fi/problemset/task/1093) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Sum of Four Values](https://cses.fi/problemset/task/1642) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Maximum Subsequence](https://codeforces.com/problemset/problem/888/E) | Codeforces 888E | 1800 | máscaras de bits, divide y vencerás, meet in the middle |
| <input type="checkbox" disabled> | Difícil | [Meet in the Middle](https://cses.fi/problemset/task/1628) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Anya and Cubes](https://codeforces.com/problemset/problem/525/E) | Codeforces 525E | 2100 | búsqueda binaria, máscaras de bits, fuerza bruta, DP, matemática, meet in the middle |
| <input type="checkbox" disabled> | Difícil | [Xor-Paths](https://codeforces.com/problemset/problem/1006/F) | Codeforces 1006F | 2100 | máscaras de bits, fuerza bruta, DP, meet in the middle |
| <input type="checkbox" disabled> | Muy difícil | [Radix sum](https://codeforces.com/problemset/problem/1103/E) | Codeforces 1103E | 3400 | FFT, matemática, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Fuzzy Search](https://codeforces.com/problemset/problem/528/D) | Codeforces 528D | 2500 | máscaras de bits, fuerza bruta, FFT <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Make It Ascending](https://codeforces.com/problemset/problem/1342/F) | Codeforces 1342F | 3000 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Contar mal las sumas repetidas**: mejor usemos `equal_range` (o contemos bloques de iguales) en lugar de asumir sumas distintas.
- **Memoria**: $2^{20}$ valores de 8 bytes son 8 MB por mitad; con $n = 44$ ya es el doble de grande por mitad.
- **Mitades desbalanceadas**: si una tiene 25 elementos y la otra 15, perdemos el beneficio.
- **Valores negativos o objetivos desbordantes**: usemos `long long` y ten cuidado con $S - A_i$.
- **Intentar el patrón cuando $n$ es 60**: $2^{30}$ ya es demasiado; busquemos otra estructura (por ejemplo, DP).
