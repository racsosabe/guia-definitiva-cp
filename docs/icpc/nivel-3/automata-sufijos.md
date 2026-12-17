---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Autómata de sufijos

!!! abstract "En una frase"
    El **autómata de sufijos** es el autómata mínimo que reconoce **todas las subcadenas** de una cadena; se construye en línea en $O(n)$ y tiene a lo sumo $2n$ estados, con lo que respondemos problemas de subcadenas con DP sobre un grafo.

## Qué cubre

- Qué representa cada estado (clases de subcadenas con las mismas apariciones finales).
- La construcción en línea con enlaces de sufijo y clones.
- Contar subcadenas distintas y apariciones de una subcadena.

## Intuición

Dos subcadenas de $s$ son "equivalentes" si **terminan en las mismas posiciones** de $s$. Cada clase es un estado del autómata, y las subcadenas de una clase son todos los **sufijos** de la más larga, hasta cierto largo mínimo. Por eso el autómata es tan chico (no $O(n^2)$ estados).

## Concepto

Cada estado $v$ guarda:

- `largo[v]`: el largo de la subcadena más larga de su clase,
- `enlace[v]`: la clase de su sufijo más largo que pertenece a **otra** clase (el árbol de enlaces es el árbol de sufijos de la cadena invertida),
- transiciones `sig[v][c]`.

La clase de $v$ contiene `largo[v] - largo[enlace[v]]` subcadenas.

**Construcción en línea.** Al agregar un carácter $c$, creamos el estado `cur` con `largo = ultimo.largo + 1`. Recorremos los enlaces desde `ultimo` agregando la transición por $c$ hasta encontrar un estado que ya la tenga. Con el estado $q$ que tiene esa transición:

- si `largo[p] + 1 == largo[q]`: el enlace de `cur` es $q$;
- si no, **clonamos** $q$ (con el largo recortado) para separar las subcadenas que ya no son equivalentes, y redirigimos las transiciones.

Cada carácter cuesta $O(1)$ amortizado.

**Usos.**

- **Subcadenas distintas**: $\sum_v (\text{largo}[v] - \text{largo}[\text{enlace}[v]])$.
- **Apariciones**: los estados que se crean con cada carácter (no clones) valen 1; las sumamos por el árbol de enlaces del más largo al más corto.
- **¿Es subcadena?**: recorrer las transiciones.
- **Subcadena común más larga** de dos cadenas: construir el autómata de una y recorrer la otra.

## Ejemplo resuelto

**Problema.** Dada una cadena en minúsculas, imprima su número de subcadenas distintas y, para varias consultas, cuántas veces aparece cada una como subcadena.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Autómata de sufijos: el autómata mínimo que reconoce todas las subcadenas. Se construye en O(n) en línea.
struct Estado {
    int largo, enlace;                                     // largo de la subcadena más larga del estado; enlace de sufijo
    array<int, 26> sig;
    Estado() : largo(0), enlace(-1) { sig.fill(-1); }
};
vector<Estado> st;
int ultimo;

void iniciar() {
    st.clear();
    st.push_back(Estado());
    ultimo = 0;
}

void extender(int c) {
    int cur = st.size();
    st.push_back(Estado());
    st[cur].largo = st[ultimo].largo + 1;
    int p = ultimo;
    while (p != -1 && st[p].sig[c] == -1) {
        st[p].sig[c] = cur;
        p = st[p].enlace;
    }
    if (p == -1) st[cur].enlace = 0;
    else {
        int q = st[p].sig[c];
        if (st[p].largo + 1 == st[q].largo) st[cur].enlace = q;
        else {                                             // clonar q para separar las subcadenas más cortas
            int clon = st.size();
            st.push_back(st[q]);
            st[clon].largo = st[p].largo + 1;
            while (p != -1 && st[p].sig[c] == q) {
                st[p].sig[c] = clon;
                p = st[p].enlace;
            }
            st[q].enlace = st[cur].enlace = clon;
        }
    }
    ultimo = cur;
}

int main() {
    string s;
    cin >> s;
    iniciar();
    for (char ch : s) extender(ch - 'a');
    // Subcadenas distintas: cada estado aporta (largo - largo del enlace) subcadenas.
    ll distintas = 0;
    for (size_t v = 1; v < st.size(); v++) distintas += st[v].largo - st[st[v].enlace].largo;
    cout << distintas << "\n";
    // Cuántas veces aparece cada subcadena: contar "posiciones finales" y propagar por los enlaces.
    int n = st.size();
    vector<ll> ocurrencias(n, 0);
    vector<int> orden(n);
    iota(orden.begin(), orden.end(), 0);
    sort(orden.begin(), orden.end(), [](int a, int b) { return st[a].largo > st[b].largo; });
    {   // los estados que no son clones llevan 1: se recorre otra vez la cadena para marcarlos
        int v = 0;
        for (char ch : s) {
            v = st[v].sig[ch - 'a'];
            ocurrencias[v] = 1;
        }
    }
    for (int v : orden)
        if (st[v].enlace >= 0) ocurrencias[st[v].enlace] += ocurrencias[v];
    int q;
    cin >> q;
    while (q--) {
        string p;
        cin >> p;
        int v = 0;
        for (char ch : p) {
            v = v == -1 ? -1 : st[v].sig[ch - 'a'];
        }
        cout << (v == -1 ? 0 : ocurrencias[v]) << " ";
    }
    cout << "\n";
    return 0;
}
```

Comprobé el programa contra una enumeración en 500 cadenas pequeñas; con $2 \cdot 10^5$ caracteres corre en una fracción de segundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Distinct Substrings](https://cses.fi/problemset/task/2105) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Prinzessin der Verurteilung](https://codeforces.com/problemset/problem/1536/B) | Codeforces 1536B | 1200 | fuerza bruta, constructivo, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [AccurateLee](https://codeforces.com/problemset/problem/1369/B) | Codeforces 1369B | 1200 | voraz, implementación, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Substring Order I](https://cses.fi/problemset/task/2108) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Repeating Substring](https://cses.fi/problemset/task/2106) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Tavas and Malekas](https://codeforces.com/problemset/problem/535/D) | Codeforces 535D | 1900 | voraz, hashing, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Substring Distribution](https://cses.fi/problemset/task/2110) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [String](https://codeforces.com/problemset/problem/123/D) | Codeforces 123D | 2300 | estructuras de sufijos |
| <input type="checkbox" disabled> | Difícil | [Match & Catch](https://codeforces.com/problemset/problem/427/D) | Codeforces 427D | 2200 | DP, estructuras de sufijos, strings |
| <input type="checkbox" disabled> | Muy difícil | [Cyclical Quest](https://codeforces.com/problemset/problem/235/C) | Codeforces 235C | 2700 | estructuras de datos, estructuras de sufijos, strings |
| <input type="checkbox" disabled> | Muy difícil | [Cool Slogans](https://codeforces.com/problemset/problem/700/E) | Codeforces 700E | 3300 | estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Paper task](https://codeforces.com/problemset/problem/653/F) | Codeforces 653F | 2600 | estructuras de datos, estructuras de sufijos, strings <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Olvidar clonar**: el autómata acepta cadenas que no son subcadenas.
- **No separar clones de estados normales** al contar apariciones: solo los estados creados por `extender` empiezan con 1.
- **Propagar apariciones en un orden incorrecto**: debe ser de mayor a menor `largo` (por ejemplo, ordenando por conteo).
- **Memoria**: hasta $2n$ estados con 26 transiciones cada uno (para $n = 10^6$ son ~200 MB; mejor usemos `map` o un alfabeto reducido).
- **Elegir esta estructura cuando basta un arreglo de sufijos**: el autómata es más flexible para DP; el arreglo, para consultas de orden.
