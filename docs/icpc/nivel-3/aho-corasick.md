---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Aho-Corasick

!!! abstract "En una frase"
    Con Aho-Corasick buscamos **muchos patrones a la vez** en un texto en una sola pasada: es un *trie* de los patrones al que le agregamos **enlaces de falla**, como la función prefijo de KMP pero sobre el árbol.

## Qué cubre

- El autómata: *trie*, enlaces de falla y transiciones completas.
- Contar apariciones de todos los patrones en un texto.
- Cómo se combina con DP ("construir cadenas que eviten ciertas palabras").

## Intuición

KMP busca **un** patrón, y con $k$ patrones repetir KMP cuesta $O(k \cdot n)$. En cambio, Aho-Corasick lee el texto una sola vez: en cada carácter, el autómata está en el nodo que representa **el sufijo más largo del texto leído que es prefijo de algún patrón**.

## Concepto

1. **Trie.** Insertamos todos los patrones. Cada nodo es un prefijo.
2. **Enlace de falla** de un nodo $v$ (cuyo texto es $s$): el nodo del **sufijo propio más largo** de $s$ que también es nodo del trie. Lo calculamos con un BFS: la falla de un hijo $u = v\cdot c$ es la transición con $c$ desde la falla de $v$.
3. **Transiciones completas.** Si el nodo $v$ no tiene hijo con la letra $c$, copiamos la transición de su falla, y así el autómata nunca "retrocede" y cada carácter del texto cuesta $O(1)$.
4. **Cuántos patrones terminan** en un nodo: los suyos, **más** los de su cadena de fallas. Los acumulamos en el BFS: `cuenta[v] += cuenta[falla[v]]`.

El costo total es $O(\text{suma de los largos} \cdot |\Sigma| + n)$.

!!! tip "Autómata con DP"
    Como el autómata es un grafo con transiciones por letra, nos sirve para contar cadenas de largo $L$ con propiedades sobre patrones prohibidos o requeridos: la DP es `dp[posición][nodo]` y avanzamos por las transiciones, evitando los nodos con `cuenta > 0`.

## Ejemplo resuelto

**Problema.** Dado un texto en minúsculas y $k$ patrones, imprima cuántas apariciones (contando solapadas y repeticiones) de patrones hay en total.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Aho-Corasick: un trie de los patrones con "enlaces de falla" (como la función prefijo de KMP, pero en el trie).
struct Aho {
    vector<array<int, 26>> nxt;
    vector<int> falla, cuenta;                             // cuenta[v]: patrones que terminan en v (o en un sufijo de v)
    Aho() { nuevo(); }
    int nuevo() {
        nxt.push_back({});
        nxt.back().fill(-1);
        falla.push_back(0);
        cuenta.push_back(0);
        return nxt.size() - 1;
    }
    void insertar(const string &s) {
        int v = 0;
        for (char ch : s) {
            int c = ch - 'a';
            if (nxt[v][c] == -1) {
                int w = nuevo();                           // ojo: nuevo() puede reubicar nxt
                nxt[v][c] = w;
            }
            v = nxt[v][c];
        }
        cuenta[v]++;
    }
    void construir() {                                     // BFS: la falla de un nodo se calcula con la de su padre
        queue<int> q;
        for (int c = 0; c < 26; c++) {
            if (nxt[0][c] == -1) nxt[0][c] = 0;
            else q.push(nxt[0][c]);
        }
        while (!q.empty()) {
            int v = q.front();
            q.pop();
            cuenta[v] += cuenta[falla[v]];                 // heredar los patrones que son sufijo
            for (int c = 0; c < 26; c++) {
                int u = nxt[v][c];
                if (u == -1) nxt[v][c] = nxt[falla[v]][c]; // completar la transición con la de la falla (autómata completo)
                else {
                    falla[u] = nxt[falla[v]][c];
                    q.push(u);
                }
            }
        }
    }
};

int main() {
    int k;
    string texto;
    cin >> texto >> k;
    Aho a;
    for (int i = 0; i < k; i++) {
        string p;
        cin >> p;
        a.insertar(p);
    }
    a.construir();
    int v = 0;
    long long total = 0;                                   // apariciones totales de todos los patrones en el texto
    for (char ch : texto) {
        v = a.nxt[v][ch - 'a'];
        total += a.cuenta[v];
    }
    cout << total << "\n";
    return 0;
}
```

Comprobé el programa contra una búsqueda directa en 500 casos pequeños.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Finding Patterns](https://cses.fi/problemset/task/2102) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Counting Patterns](https://cses.fi/problemset/task/2103) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [WOW Factor](https://codeforces.com/problemset/problem/1178/B) | Codeforces 1178B | 1300 | DP, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Pattern Positions](https://cses.fi/problemset/task/2104) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Word Combinations](https://cses.fi/problemset/task/1731) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Password](https://codeforces.com/problemset/problem/126/B) | Codeforces 126B | 1700 | búsqueda binaria, DP, hashing, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Required Substring](https://cses.fi/problemset/task/1112) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [String Set Queries](https://codeforces.com/problemset/problem/710/F) | Codeforces 710F | 2400 | fuerza bruta, estructuras de datos, hashing, interactivo, estructuras de sufijos, strings |
| <input type="checkbox" disabled> | Difícil | [Prefixes and Suffixes](https://codeforces.com/problemset/problem/432/D) | Codeforces 432D | 2000 | DP, estructuras de sufijos, strings, dos punteros <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Palindrome Partition](https://codeforces.com/problemset/problem/932/G) | Codeforces 932G | 2900 | DP, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Rescue Niwen!](https://codeforces.com/problemset/problem/1562/E) | Codeforces 1562E | 2500 | DP, voraz, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [x-prime Substrings](https://codeforces.com/problemset/problem/1400/F) | Codeforces 1400F | 2800 | fuerza bruta, DFS, DP, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No completar las transiciones**: sin copiar las de la falla, tenemos que seguir fallas en cada carácter y el costo se degrada.
- **Contar solo los patrones que terminan exactamente en el nodo** y olvidar los que son sufijo (la herencia por falla).
- **Reubicación del vector** al agregar nodos: no guardemos referencias a `nxt[v]` mientras insertamos.
- **Patrones repetidos**: se cuentan una vez por cada copia, salvo que el enunciado pida distintos.
- **Alfabeto grande**: la tabla de 26 columnas por nodo no sirve para enteros; usemos un `map` por nodo.
