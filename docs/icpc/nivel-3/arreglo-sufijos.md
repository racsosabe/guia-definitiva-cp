---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Arreglo de sufijos y LCP

!!! abstract "En una frase"
    El **arreglo de sufijos** lista las posiciones de inicio de todos los sufijos de una cadena en orden lexicográfico; con el arreglo **LCP** (prefijo común entre sufijos vecinos) resolvemos subcadenas distintas, repeticiones y búsquedas de patrones.

## Qué cubre

- Construcción en $O(n \log n)$ por duplicación de prefijos.
- LCP en $O(n)$ con el algoritmo de Kasai.
- Subcadenas distintas, la repetición más larga y contar apariciones de un patrón.

## Intuición

Toda subcadena es un **prefijo de algún sufijo**. Si ordenamos los sufijos, los que empiezan igual quedan **juntos**: un patrón corresponde a un rango contiguo del arreglo. Con esto, convertimos problemas de subcadenas en problemas de **rangos** y **búsqueda binaria**.

## Concepto

### Construcción

Agregamos un símbolo `$` menor que todos para que los sufijos sean distintos. Luego ordenamos los sufijos por sus primeros $2^k$ caracteres para $k = 0, 1, 2, \dots$: cada orden lo obtenemos del anterior comparando el par (clase de la primera mitad, clase de la segunda mitad). Con ordenamiento por conteo cada ronda cuesta $O(n)$, y hay $\log n$ rondas.

### LCP (Kasai)

`lcp[i]` es el largo del prefijo común de `sa[i]` y `sa[i+1]`. Lo calculamos recorriendo los sufijos **en orden de posición** y reutilizando que, al pasar de $i$ a $i + 1$, el LCP baja **a lo sumo en 1**; por eso el total es $O(n)$.

### Qué se puede resolver

- **Subcadenas distintas**: $\binom{n+1}{2} - \sum \text{lcp}$ (las repetidas son exactamente lo que comparten sufijos vecinos).
- **Subcadena repetida más larga**: $\max(\text{lcp})$.
- **Apariciones de un patrón** $P$: los sufijos que empiezan con $P$ son un rango; hallamos los extremos con búsqueda binaria en $O(|P| \log n)$.
- **LCP de dos sufijos cualesquiera**: el mínimo del arreglo `lcp` entre sus posiciones (con una *sparse table*).
- **$k$-ésima subcadena lexicográfica**, subcadenas comunes a dos cadenas (concatenando con un separador), etc.

## Ejemplo resuelto

**Problema.** Dada una cadena, imprima cuántas subcadenas distintas tiene, el largo de su subcadena repetida más larga y, para varios patrones, cuántas veces aparece cada uno.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Arreglo de sufijos en O(n log n): se ordenan los sufijos por sus primeros 2^k caracteres, duplicando k.
vector<int> arreglo_sufijos(string s) {
    s += '$';                                              // un símbolo menor que todos hace los sufijos distintos
    int n = s.size();
    vector<int> p(n), c(n), pn(n), cn(n);
    iota(p.begin(), p.end(), 0);
    sort(p.begin(), p.end(), [&](int a, int b) { return s[a] < s[b]; });
    c[p[0]] = 0;
    for (int i = 1; i < n; i++) c[p[i]] = c[p[i - 1]] + (s[p[i]] != s[p[i - 1]]);
    for (int k = 0; (1 << k) < n; k++) {
        // ordenar por el par (clase de la primera mitad, clase de la segunda): ya está ordenado por la segunda
        // si se desplaza cada sufijo 2^k a la izquierda; falta un conteo estable por la primera.
        for (int i = 0; i < n; i++) pn[i] = (p[i] - (1 << k) + n) % n;
        vector<int> cuenta(n, 0);
        for (int x : c) cuenta[x]++;
        for (int i = 1; i < n; i++) cuenta[i] += cuenta[i - 1];
        for (int i = n - 1; i >= 0; i--) p[--cuenta[c[pn[i]]]] = pn[i];
        cn[p[0]] = 0;
        for (int i = 1; i < n; i++) {
            pair<int, int> a = {c[p[i]], c[(p[i] + (1 << k)) % n]};
            pair<int, int> b = {c[p[i - 1]], c[(p[i - 1] + (1 << k)) % n]};
            cn[p[i]] = cn[p[i - 1]] + (a != b);
        }
        c = cn;
    }
    p.erase(p.begin());                                    // quitar el sufijo vacío "$"
    return p;
}

// LCP de Kasai: lcp[i] = largo del prefijo común entre sa[i] y sa[i+1]; O(n) porque el valor baja a lo sumo 1 por paso.
vector<int> kasai(const string &s, const vector<int> &sa) {
    int n = s.size();
    vector<int> rank(n), lcp(max(n - 1, 0));
    for (int i = 0; i < n; i++) rank[sa[i]] = i;
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (rank[i] == n - 1) { k = 0; continue; }
        int j = sa[rank[i] + 1];
        while (i + k < n && j + k < n && s[i + k] == s[j + k]) k++;
        lcp[rank[i]] = k;
        if (k) k--;
    }
    return lcp;
}

int main() {
    string s;
    cin >> s;
    int n = s.size();
    vector<int> sa = arreglo_sufijos(s);
    vector<int> lcp = kasai(s, sa);
    // Subcadenas distintas: todas las subcadenas (n(n+1)/2) menos las repetidas (suma de LCP).
    long long distintas = (long long)n * (n + 1) / 2;
    for (int x : lcp) distintas -= x;
    cout << distintas << "\n";
    // Repetición más larga: el mayor LCP.
    cout << (lcp.empty() ? 0 : *max_element(lcp.begin(), lcp.end())) << "\n";
    // Cuántas veces aparece un patrón: búsqueda binaria en el arreglo de sufijos.
    int q;
    cin >> q;
    while (q--) {
        string p;
        cin >> p;
        auto menor = [&](int i) { return s.compare(i, p.size(), p) < 0; };
        auto mayor = [&](int i) { return s.compare(i, p.size(), p) > 0; };
        int lo = partition_point(sa.begin(), sa.end(), menor) - sa.begin();
        int hi = partition_point(sa.begin(), sa.end(), [&](int i) { return !mayor(i); }) - sa.begin();
        cout << hi - lo << " ";
    }
    cout << "\n";
    return 0;
}
```

Comprobé el programa contra una enumeración de subcadenas en 500 cadenas aleatorias; con $2 \cdot 10^5$ caracteres la construcción corre en una fracción de segundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Distinct Substrings](https://cses.fi/problemset/task/2105) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Prefix-Suffix Palindrome (Easy version)](https://codeforces.com/problemset/problem/1326/D1) | Codeforces 1326D1 | 1500 | hashing, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Subsequence Hate](https://codeforces.com/problemset/problem/1363/B) | Codeforces 1363B | 1400 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Repeating Substring](https://cses.fi/problemset/task/2106) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Substring Order I](https://cses.fi/problemset/task/2108) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [MUH and Cube Walls](https://codeforces.com/problemset/problem/471/D) | Codeforces 471D | 1800 | estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Substring Order II](https://cses.fi/problemset/task/2109) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Finding Patterns](https://cses.fi/problemset/task/2102) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Pattern Positions](https://cses.fi/problemset/task/2104) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [String Transform](https://cses.fi/problemset/task/1113) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Inverse Suffix Array](https://cses.fi/problemset/task/3225) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Frequency of String](https://codeforces.com/problemset/problem/963/D) | Codeforces 963D | 2500 | hashing, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Olvidar el símbolo final `$`**: la ordenación cíclica trata los sufijos como rotaciones y mezcla los casos.
- **Comparar con `compare(i, m, p)` sin cuidar el final de la cadena**: el sufijo puede ser más corto que el patrón (la función ya lo maneja, pero un `strncmp` manual, no).
- **Calcular subcadenas distintas sin el LCP**: son $O(n^2)$ con un `set`.
- **Alfabetos grandes**: la primera ordenación por caracteres necesita una clase por cada símbolo; para enteros grandes, comprimamos primero.
- **Usar un arreglo de sufijos cuando basta *hashing***: para una sola consulta de igualdad es más simple.
