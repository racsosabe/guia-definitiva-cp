---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# KMP y algoritmo de Manacher

!!! abstract "En una frase"
    La **función prefijo** (KMP) encuentra, para cada prefijo, el borde más largo y con eso buscamos un patrón en $O(n + m)$; **Manacher** calcula todos los palíndromos centrados en cada posición en $O(n)$.

## Qué cubre

- La función prefijo y su uso para buscar patrones.
- Bordes y períodos de una cadena.
- Radios de palíndromos con Manacher; contar palíndromos y el más largo.

## Intuición

Buscar un patrón de largo $m$ en un texto de largo $n$ ingenuamente cuesta $O(nm)$. Pero, cuando una comparación **falla**, ya sabemos mucho sobre el texto (lo que coincidió), y KMP reutiliza esa información en lugar de retroceder.

Con los palíndromos pasa algo parecido: si ya conocemos un palíndromo grande, **el espejo** de una posición dentro de él nos dice cuánto vale al menos su radio.

## Concepto

### Función prefijo

$\pi[i]$ es el largo del **borde** más largo de $s[0..i]$: un prefijo propio que también es sufijo. Lo calculamos con esta regla: si el borde de $s[0..i-1]$ tiene largo $k$ y $s[i] = s[k]$, el nuevo borde es $k + 1$; si no, probamos con el borde del borde ($k \leftarrow \pi[k-1]$) hasta que coincida o llegue a $0$. Es $O(n)$ **amortizado** porque $k$ solo sube de a uno por carácter.

**Usos.**

- **Buscar** el patrón $P$ en el texto $T$: calculamos $\pi$ de $P + \# + T$ (con `#` un símbolo que no está en ninguno). Hay una ocurrencia terminando en $i$ cuando $\pi[i] = |P|$.
- **Período mínimo** de $s$: $p = n - \pi[n-1]$; si $p$ divide a $n$, la cadena es $p$ repetida; si no, el período "entero" es $n$.
- **Todos los bordes** de $s$: $\pi[n-1], \pi[\pi[n-1]-1], \dots$

### Manacher

Mantenemos el palíndromo $[l, r]$ que llega más a la derecha. Para una posición $i$ dentro de él, su espejo $l + r - i$ ya fue calculado, y $i$ tiene **al menos** su mismo radio (acotado por $r - i + 1$). Desde ahí **extendemos** comparando. El puntero $r$ solo avanza: $O(n)$.

Calculamos dos arreglos: `d1[i]` (palíndromos de largo impar con centro $i$) y `d2[i]` (de largo par, centrados entre $i - 1$ e $i$). La suma de todos los valores es la cantidad de **subcadenas palíndromas**.

## Ejemplo resuelto

### Buscar un patrón y calcular el período

**Problema.** Dado un texto y un patrón, imprima cuántas veces aparece el patrón, sus posiciones y el menor período del patrón.

```cpp
#include <bits/stdc++.h>
using namespace std;

// pi[i] = largo del borde más largo de s[0..i] (prefijo propio que también es sufijo).
vector<int> prefijo(const string &s) {
    vector<int> pi(s.size(), 0);
    for (int i = 1; i < (int)s.size(); i++) {
        int k = pi[i - 1];
        while (k > 0 && s[i] != s[k]) k = pi[k - 1];     // acortar el borde hasta que se pueda extender
        if (s[i] == s[k]) k++;
        pi[i] = k;
    }
    return pi;
}

int main() {
    string texto, patron;
    cin >> texto >> patron;
    // Se busca el patrón con el truco del separador: la función prefijo de patron + '#' + texto.
    string s = patron + "#" + texto;
    vector<int> pi = prefijo(s);
    int m = patron.size();
    vector<int> pos;
    for (int i = m + 1; i < (int)s.size(); i++)
        if (pi[i] == m) pos.push_back(i - 2 * m);        // posición de inicio en el texto
    cout << pos.size() << "\n";
    for (int p : pos) cout << p << " ";
    cout << "\n";

    // Menor período del patrón: m - pi[m-1] si divide a m (si no, el patrón entero).
    vector<int> pp = prefijo(patron);
    int per = m - pp[m - 1];
    cout << (m % per == 0 ? per : m) << "\n";
    return 0;
}
```

### Palíndromos

**Problema.** Dada una cadena, imprima cuántas subcadenas son palíndromos y el palíndromo más largo.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size();
    // d1[i]: cantidad de palíndromos de largo IMPAR centrados en i (radio incluyendo el centro).
    // d2[i]: cantidad de palíndromos de largo PAR centrados entre i-1 e i.
    vector<int> d1(n), d2(n);
    for (int i = 0, l = 0, r = -1; i < n; i++) {
        int k = (i > r) ? 1 : min(d1[l + r - i], r - i + 1);   // reflejar en el palíndromo [l, r] más a la derecha
        while (i - k >= 0 && i + k < n && s[i - k] == s[i + k]) k++;
        d1[i] = k--;
        if (i + k > r) l = i - k, r = i + k;
    }
    for (int i = 0, l = 0, r = -1; i < n; i++) {
        int k = (i > r) ? 0 : min(d2[l + r - i + 1], r - i + 1);
        while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] == s[i + k]) k++;
        d2[i] = k--;
        if (i + k > r) l = i - k - 1, r = i + k;
    }
    long long total = 0;                                   // cantidad de subcadenas palíndromas (por posición)
    int mejor = 0, ini = 0;
    for (int i = 0; i < n; i++) {
        total += d1[i] + d2[i];
        if (2 * d1[i] - 1 > mejor) mejor = 2 * d1[i] - 1, ini = i - d1[i] + 1;
        if (2 * d2[i] > mejor) mejor = 2 * d2[i], ini = i - d2[i];
    }
    cout << total << "\n" << s.substr(ini, mejor) << "\n";
    return 0;
}
```

Comprobé los dos programas contra una búsqueda ingenua en 500 cadenas aleatorias cada uno.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [String Matching](https://cses.fi/problemset/task/1753) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Vitaliy and Pie](https://codeforces.com/problemset/problem/525/A) | Codeforces 525A | 1100 | voraz, hashing, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [String Task](https://codeforces.com/problemset/problem/118/A) | Codeforces 118A | 1000 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Finding Borders](https://cses.fi/problemset/task/1732) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Finding Periods](https://cses.fi/problemset/task/1733) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Longest Palindrome](https://cses.fi/problemset/task/1111) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [All Palindromes](https://cses.fi/problemset/task/3138) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Minimal Rotation](https://cses.fi/problemset/task/1110) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [MUH and Cube Walls](https://codeforces.com/problemset/problem/471/D) | Codeforces 471D | 1800 | estructuras de sufijos, strings |
| <input type="checkbox" disabled> | Muy difícil | [Required Substring](https://cses.fi/problemset/task/1112) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Frequency of String](https://codeforces.com/problemset/problem/963/D) | Codeforces 963D | 2500 | hashing, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [String Compression](https://codeforces.com/problemset/problem/825/F) | Codeforces 825F | 2400 | DP, hashing, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Usar KMP sin separador**: sin `#`, un borde puede cruzar del patrón al texto y dar coincidencias falsas.
- **Confundir `pi[i]` con una posición**: es un **largo**; el siguiente borde es `pi[k - 1]`.
- **Manacher con un solo arreglo**: sin separar largo impar y par se pierden los palíndromos pares.
- **Pensar que el período mínimo siempre es $n - \pi[n-1]$**: solo si ese valor divide a $n$.
- **Función Z o *hashing* en su lugar**: son alternativas válidas (ver [Strings: función Z y *hashing*](strings.md)), pero KMP no tiene probabilidad de error.
