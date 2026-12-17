---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Código de Huffman y caché óptimo

!!! abstract "En una frase"
    Dos voraces clásicos con prueba por intercambio: con **Huffman** construimos el código de prefijos de menor costo juntando siempre los dos símbolos menos frecuentes, y con **Bélády** (caché óptimo) expulsamos siempre la página cuyo próximo uso está más lejos.

## Qué cubre

- Códigos de prefijos y el algoritmo de Huffman.
- Optimal Caching: la política de Bélády y su demostración.
- Cómo reconocer estos voraces en problemas.

## Intuición

**Huffman.** Para comprimir un texto, asignamos a cada símbolo una cadena de bits. Si ningún código es prefijo de otro (**código de prefijos**), el mensaje se decodifica sin ambigüedad. Y lo ideal es que los símbolos frecuentes tengan códigos **cortos**.

**Caché.** Tenemos un caché de $k$ páginas y una secuencia **conocida** de peticiones. Cada vez que pedimos una página que no está, hay un *fallo* y debemos cargarla (y sacar otra si está lleno). ¿Cómo minimizamos los fallos?

## Concepto

### Huffman

Un código de prefijos es un árbol binario donde los símbolos son hojas y el código es el camino desde la raíz. El costo total es $\sum f_i \cdot \text{profundidad}_i$.

**Algoritmo.** Mientras haya más de un nodo: sacamos los **dos de menor frecuencia**, los unimos en un nodo nuevo con la suma, y lo volvemos a insertar. Cada unión suma $f_a + f_b$ al costo, porque todos los símbolos que cuelgan de ese nodo ganan un bit. El costo total es la suma de todas las uniones. Con una cola de prioridad es $O(n \log n)$.

**Por qué funciona.** En un árbol óptimo, podemos poner los dos símbolos menos frecuentes como **hermanos en el nivel más profundo** (intercambiando con quien esté ahí no empeora el costo). Entonces los fusionamos y el problema queda con un símbolo menos.

Este mismo esquema resuelve "unir $n$ cuerdas con costo la suma de sus largos" y "unir archivos ordenados": son Huffman sin código.

### Optimal Caching (Bélády)

**Regla.** En un fallo con el caché lleno, expulsamos la página que **tardará más en volver a pedirse** (o que nunca se pedirá). 

**Por qué funciona (intercambio).** Tomemos cualquier estrategia óptima que, en un fallo, expulsa una página $q$ distinta de la que Bélády expulsaría ($p$, con uso más lejano). Si la cambiamos para que expulse $p$, hasta la siguiente petición de $q$ ambos cachés difieren solo en una página; y como $p$ se pide **después** que $q$, la estrategia nueva no tiene más fallos.

Lo implementamos precalculando para cada petición cuándo se vuelve a pedir esa página, y manteniendo un `set` ordenado por próximo uso.

## Ejemplo resuelto

### Huffman

**Problema.** Dadas las frecuencias de $n$ símbolos, imprima el costo del código óptimo y un código por símbolo.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int main() {
    int n;
    cin >> n;
    vector<ll> f(n);                                       // frecuencias de n símbolos
    for (auto &x : f) cin >> x;
    // Cola de prioridad de (frecuencia, nodo). Un nodo interno agrupa a dos hijos.
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;
    vector<array<int, 2>> hijo(2 * n, {-1, -1});
    for (int i = 0; i < n; i++) pq.push({f[i], i});
    int sig = n;
    ll costo = 0;                                          // suma de (frecuencia * largo del código)
    while (pq.size() > 1) {
        auto [fa, a] = pq.top(); pq.pop();
        auto [fb, b] = pq.top(); pq.pop();
        hijo[sig] = {a, b};
        costo += fa + fb;                                  // cada fusión suma 1 al largo de todos los símbolos de abajo
        pq.push({fa + fb, sig++});
    }
    cout << costo << "\n";
    // Códigos: izquierda = 0, derecha = 1 (pila para no usar recursión).
    vector<string> codigo(n);
    int raiz = pq.top().second;
    vector<pair<int, string>> pila = {{raiz, ""}};
    while (!pila.empty()) {
        auto [v, c] = pila.back(); pila.pop_back();
        if (v < n) codigo[v] = c.empty() ? "0" : c;        // un solo símbolo: código "0"
        else {
            pila.push_back({hijo[v][0], c + "0"});
            pila.push_back({hijo[v][1], c + "1"});
        }
    }
    for (int i = 0; i < n; i++) cout << codigo[i] << " \n"[i + 1 == n];
    return 0;
}
```

Comprobé el costo contra la fuerza bruta (probar todas las formas de fusionar) en 200 casos, y que los códigos formen un conjunto libre de prefijos con ese costo.

### Caché óptimo

**Problema.** Con un caché de capacidad $k$ y una secuencia de $n$ peticiones, imprima el mínimo de fallos.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Optimal Caching (Bélády): se conoce la secuencia completa de peticiones.
// Si hay que sacar algo del caché, se saca la página cuyo PRÓXIMO uso está más lejos.
int main() {
    int k, n;
    cin >> k >> n;                                         // capacidad del caché y número de peticiones
    vector<int> req(n);
    for (auto &x : req) cin >> x;
    // sig[i] = próxima posición donde se vuelve a pedir req[i] (n si nunca más)
    vector<int> sig(n);
    map<int, int> ultima;
    for (int i = n - 1; i >= 0; i--) {
        sig[i] = ultima.count(req[i]) ? ultima[req[i]] : n;
        ultima[req[i]] = i;
    }
    set<pair<int, int>> cache;                             // (próximo uso, página): el máximo es la víctima
    map<int, int> proximo;                                 // página -> su próximo uso actual
    int fallos = 0;
    for (int i = 0; i < n; i++) {
        int p = req[i];
        if (proximo.count(p)) {                            // acierto: se actualiza su próximo uso
            cache.erase({proximo[p], p});
        } else {
            fallos++;
            if ((int)cache.size() == k) {                  // lleno: sacar la que tardará más en volver
                auto v = *cache.rbegin();
                cache.erase(v);
                proximo.erase(v.second);
            }
        }
        proximo[p] = sig[i];
        cache.insert({sig[i], p});
    }
    cout << fallos << "\n";
    return 0;
}
```

Verifiqué el programa contra una búsqueda exhaustiva de todas las políticas de expulsión (300 casos pequeños).

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Reading Books](https://cses.fi/problemset/task/1631) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Romantic Glasses](https://codeforces.com/problemset/problem/1915/E) | Codeforces 1915E | 1300 | estructuras de datos, voraz, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Matryoshkas](https://codeforces.com/problemset/problem/1790/D) | Codeforces 1790D | 1200 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | Codeforces 1526C2 | 1600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Alternating Current](https://codeforces.com/problemset/problem/343/B) | Codeforces 343B | 1600 | estructuras de datos, voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Reading Books (easy version)](https://codeforces.com/problemset/problem/1374/E1) | Codeforces 1374E1 | 1600 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Buy Low Sell High](https://codeforces.com/problemset/problem/865/D) | Codeforces 865D | 2400 | constructivo, estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Money Buys Less Happiness Now ](https://codeforces.com/problemset/problem/1974/G) | Codeforces 1974G | 2000 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Serval and Kaitenzushi Buffet](https://codeforces.com/problemset/problem/2085/D) | Codeforces 2085D | 2000 | estructuras de datos, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Triple Attack](https://codeforces.com/problemset/problem/2152/F) | Codeforces 2152F | 2600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Sorting Books](https://codeforces.com/problemset/problem/1481/E) | Codeforces 1481E | 2500 | estructuras de datos, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Frequency Problem (Easy Version)](https://codeforces.com/problemset/problem/1446/D1) | Codeforces 1446D1 | 2600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Usar Huffman para un solo símbolo**: el árbol queda sin aristas; asignemos el código `0` a mano.
- **Confundir con una política online** (LRU, FIFO): Bélády **necesita conocer el futuro**; solo es óptima cuando la secuencia está dada.
- **Elegir al expulsar la página usada hace menos** en lugar de la que se usa más tarde: eso es LRU, que no es óptima.
- **No actualizar el próximo uso en un acierto**: la página sigue en el caché con su siguiente distancia.
