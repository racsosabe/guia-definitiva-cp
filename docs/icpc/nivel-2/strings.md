---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo (excluido)"
---

# Strings: función Z y *hashing*

!!! abstract "En una frase"
    Buscamos un patrón dentro de un texto, y comparamos subcadenas en $O(1)$, sin revisar carácter por carácter.

!!! warning "Este tema NO está en el sílabo de la IOI"
    El sílabo de la IOI excluye de forma explícita los **algoritmos y estructuras de datos para strings**, como KMP, el *hashing* de Rabin-Karp, los arreglos de sufijos y Aho-Corasick; la función Z cae en esa misma familia. Solo incluye la búsqueda de subcadenas ingenua y los [*tries*](tries.md). Esta página es para el ICPC y Codeforces.

## Qué cubre

- La **función Z** para buscar patrones en $O(n + m)$.
- *Hashing* polinomial para comparar subcadenas.
- Cuándo usar cada uno.

## Intuición

Si buscamos un patrón de longitud $m$ en un texto de longitud $n$ comparando en cada posición, el costo es $O(nm)$. ¿Podemos hacerlo mejor? Sí: la función Z (y KMP) reutilizan lo ya comparado y lo bajan a $O(n + m)$. Por su parte, el *hashing* resume cada subcadena en un número, y comparar números es instantáneo.

## Concepto

**Función Z.** Para una cadena $s$, `z[i]` es la longitud del prefijo más largo de $s$ que también empieza en la posición $i$. Para buscar el patrón $p$ en el texto $t$, calculamos `Z` de `p + '#' + t` (con un separador que no aparezca en ninguna). Cada `z[i] == |p|` marca una aparición.

```cpp
vector<int> zfunc(const string &s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, l = 0, r = 0; i < n; i++) {
        if (i < r) z[i] = min(r - i, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    return z;
}
```

**Hashing polinomial.** El *hash* de $s$ es $s_0 \cdot B^{n-1} + \dots + s_{n-1}$ módulo un primo grande. Con *hashes* de prefijos, el de cualquier subcadena sale en $O(1)$:

```cpp
// h[i] = hash del prefijo de longitud i;  pw[i] = B^i
// hash de s[l..r) = h[r] - h[l] * pw[r - l]   (todo módulo M)
```

!!! warning "Colisiones"
    Dos cadenas distintas pueden tener el mismo *hash*. Usemos un módulo grande (por ejemplo $2^{61} - 1$) y una base **aleatoria**, o dos módulos a la vez. Un módulo pequeño fijo es fácil de romper con casos adversarios.

## Ejemplo resuelto

**Problema.** Dados un texto y un patrón, cuente cuántas veces aparece el patrón en el texto.

```cpp
#include <bits/stdc++.h>
using namespace std;

vector<int> zfunc(const string &s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, l = 0, r = 0; i < n; i++) {
        if (i < r) z[i] = min(r - i, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    return z;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string texto, patron;
    cin >> texto >> patron;
    string s = patron + '#' + texto;
    vector<int> z = zfunc(s);

    int m = patron.size(), cuenta = 0;
    for (size_t i = m + 1; i < s.size(); i++)
        if (z[i] == m) cuenta++;
    cout << cuenta << "\n";
    return 0;
}
```

Para el texto `saippuakauppias` y el patrón `pp`, el programa imprime `2`. Complejidad: $O(n + m)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [String Task](https://codeforces.com/problemset/problem/118/A) | Codeforces 118A | 1000 | implementación, strings |
| <input type="checkbox" disabled> | Fácil | [Chat room](https://codeforces.com/problemset/problem/58/A) | Codeforces 58A | 1000 | voraz, strings |
| <input type="checkbox" disabled> | Fácil | [cAPS lOCK](https://codeforces.com/problemset/problem/131/A) | Codeforces 131A | 1000 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [String Matching](https://cses.fi/problemset/task/1753) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Finding Borders](https://cses.fi/problemset/task/1732) | CSES | n/d | prefijos que también son sufijos (función Z o KMP). |
| <input type="checkbox" disabled> | Medio | [Finding Periods](https://cses.fi/problemset/task/1733) | CSES | n/d | períodos de una cadena con la función Z. |
| <input type="checkbox" disabled> | Difícil | [Word Combinations](https://cses.fi/problemset/task/1731) | CSES | n/d | DP con un diccionario de palabras y *hashing*. |
| <input type="checkbox" disabled> | Difícil | [Good Substrings](https://codeforces.com/problemset/problem/271/D) | Codeforces 271D | 1800 | estructuras de datos, strings |
| <input type="checkbox" disabled> | Difícil | [Diane](https://codeforces.com/problemset/problem/1554/D) | Codeforces 1554D | 1800 | constructivo, voraz, strings |
| <input type="checkbox" disabled> | Muy difícil | [Minimal Rotation](https://cses.fi/problemset/task/1110) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Isomorphic Strings](https://codeforces.com/problemset/problem/985/F) | Codeforces 985F | 2300 | hashing, strings |
| <input type="checkbox" disabled> | Muy difícil | [Anthem of Berland](https://codeforces.com/problemset/problem/808/G) | Codeforces 808G | 2300 | DP, strings |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- Usar un separador que sí aparece en el texto.
- Calcular `h[r] - h[l] * pw[r - l]` sin sumar `M` antes del módulo: queda negativo.
- Usar un módulo pequeño y una base fija (fácil de romper).
- Mezclar índices de la cadena unida con los del texto original.
