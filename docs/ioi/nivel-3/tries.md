---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3b"
---

# *Tries*

!!! abstract "En una frase"
    Con este árbol guardamos un conjunto de palabras compartiendo los prefijos, y respondemos en $O(\text{largo de la palabra})$ si una palabra o un prefijo está.

## Qué cubre

- Qué es un *trie* y cómo se construye.
- Insertar y buscar una palabra.
- Contar cuántas palabras empiezan con un prefijo.

## Intuición

Pensemos en el autocompletado del teléfono. Al escribir "ca", aparecen "casa", "cama" y "cantar". Las tres comparten el camino `c → a`, y recién después se separan. Un *trie* guarda las palabras como **caminos** de un árbol, donde cada arista es una letra.

## Concepto

- La **raíz** representa la palabra vacía. Cada nodo tiene hasta 26 hijos (uno por letra).
- Para **insertar** una palabra, bajamos por el árbol letra por letra, creando los nodos que falten.
- Cada nodo guarda cuántas palabras **pasan** por él, y cuántas **terminan** en él.
- Buscar una palabra o contar las que empiezan con un prefijo cuesta $O(L)$, con $L$ el largo, **sin importar cuántas palabras** hay guardadas.
- Memoria: hasta $26 \times$ (suma de los largos de las palabras) enteros. Si el alfabeto es grande, usamos un `map` por nodo.

## Ejemplo resuelto

**Problema.** Se dan $n$ palabras y $q$ prefijos. Para cada prefijo, imprima cuántas palabras empiezan con él.

```cpp
#include <bits/stdc++.h>
using namespace std;

struct Trie {
    vector<array<int, 26>> hijo;
    vector<int> pasan;                 // cuántas palabras pasan por el nodo

    Trie() { nuevo(); }                // el nodo 0 es la raíz

    int nuevo() {
        array<int, 26> vacio;
        vacio.fill(-1);
        hijo.push_back(vacio);
        pasan.push_back(0);
        return (int)hijo.size() - 1;
    }

    void insertar(const string &s) {
        int u = 0;
        for (char ch : s) {
            int c = ch - 'a';
            if (hijo[u][c] == -1) {
                int v = nuevo();       // ojo: nuevo() puede reubicar `hijo`; por eso se guarda en v antes
                hijo[u][c] = v;
            }
            u = hijo[u][c];
            pasan[u]++;
        }
    }

    int contar_prefijo(const string &s) const {
        int u = 0;
        for (char ch : s) {
            int c = ch - 'a';
            if (hijo[u][c] == -1) return 0;
            u = hijo[u][c];
        }
        return pasan[u];
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    Trie t;
    for (int i = 0; i < n; i++) {
        string s;
        cin >> s;
        t.insertar(s);
    }
    while (q--) {
        string p;
        cin >> p;
        cout << t.contar_prefijo(p) << "\n";
    }
    return 0;
}
```

Con las 5 palabras `apple`, `app`, `apply`, `bat` y `bath`, los prefijos `app`, `ba`, `c` y `bath` dan `3`, `2`, `0` y `1`. Complejidad: $O(\text{suma de los largos})$ para construir y $O(L)$ por consulta.

!!! note "Por qué `int v = nuevo();` antes de asignar"
    `nuevo()` agrega un elemento a `hijo` y puede mover el vector en memoria. Si escribiéramos `hijo[u][c] = nuevo();`, el compilador podría calcular la dirección de `hijo[u][c]` **antes** de la llamada, y escribiríamos en memoria ya liberada. Guardar el resultado en `v` primero lo evita.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación |
| <input type="checkbox" disabled> | Fácil | [Subsequence Hate](https://codeforces.com/problemset/problem/1363/B) | Codeforces 1363B | 1400 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Balanced Bitstring](https://codeforces.com/problemset/problem/1404/A) | Codeforces 1404A | 1500 | implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Word Combinations](https://cses.fi/problemset/task/1731) | CSES | n/d | una DP sobre el texto donde, en cada posición, usas el *trie* para encontrar todas las palabras que empiezan ahí. |
| <input type="checkbox" disabled> | Medio | [String Matching](https://cses.fi/problemset/task/1753) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Vasiliy's Multiset](https://codeforces.com/problemset/problem/706/D) | Codeforces 706D | 1800 | búsqueda binaria, máscaras de bits, estructuras de datos, árboles |
| <input type="checkbox" disabled> | Difícil | [Sausage Maximization](https://codeforces.com/problemset/problem/282/E) | Codeforces 282E | 2200 | máscaras de bits, estructuras de datos, árboles |
| <input type="checkbox" disabled> | Difícil | [Beautiful Subarrays](https://codeforces.com/problemset/problem/665/E) | Codeforces 665E | 2100 | estructuras de datos, divide y vencerás, strings, árboles |
| <input type="checkbox" disabled> | Difícil | [Watto and Mechanism](https://codeforces.com/problemset/problem/514/C) | Codeforces 514C | 2000 | búsqueda binaria, estructuras de datos, hashing, estructuras de sufijos, strings |
| <input type="checkbox" disabled> | Muy difícil | [Counting Patterns](https://cses.fi/problemset/task/2103) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Pattern Positions](https://cses.fi/problemset/task/2104) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Tree and XOR](https://codeforces.com/problemset/problem/1055/F) | Codeforces 1055F | 2900 | strings, árboles |

**Para pensar**

- [ ] el ejemplo de arriba: contar palabras por prefijo.
- [ ] hallar el prefijo común más largo de un conjunto de palabras (baja mientras el nodo tenga un solo hijo y ninguna palabra termine en él).
- [ ] con números en binario en vez de letras (alfabeto $\{0, 1\}$), hallar el par con el XOR más grande. Es el mismo *trie*.

## Errores comunes

- Recorrer un hijo `-1` sin comprobar: acceso fuera de rango.
- Tratar de buscar una palabra y devolver "sí" solo porque el camino existe: puede ser solo un **prefijo** de otra palabra. Para palabras completas, guardemos también cuántas **terminan** en cada nodo.
- Usar un alfabeto de 26 letras con mayúsculas o dígitos en la entrada.
- Gastar demasiada memoria: con $10^6$ caracteres en total, $26$ enteros por nodo son unos 100 MB. Si hace falta, usemos `map` por nodo.
