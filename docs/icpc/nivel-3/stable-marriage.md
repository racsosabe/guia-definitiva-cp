---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Emparejamiento estable

!!! abstract "En una frase"
    El algoritmo de **Gale-Shapley** nos da un emparejamiento **estable** entre dos grupos con preferencias, donde nadie preferiría estar con otra persona que también lo prefiera a él: los que proponen obtienen su mejor pareja posible.

## Qué cubre

- Qué significa "estable" y por qué siempre existe.
- El algoritmo de proposiciones y rechazos en $O(n^2)$.
- Optimalidad para quien propone, y variantes con capacidades.

## Intuición

Supongamos que tenemos $n$ hombres y $n$ mujeres, cada uno con una lista de preferencias completa. Un emparejamiento es **inestable** si existe un par $(h, m)$ que **no** están juntos pero se prefieren mutuamente sobre sus parejas actuales ("pareja bloqueante"). Gale-Shapley nos asegura que siempre hay uno estable y lo construye con un proceso muy natural.

## Concepto

1. Cada hombre libre **propone** a la mujer más alta de su lista a la que aún no ha propuesto.
2. Una mujer **acepta** si está libre; si ya tiene pareja, se queda con el que prefiera y **rechaza** al otro.
3. El rechazado vuelve a estar libre y propone a la siguiente.
4. Termina cuando todos están emparejados. Cada hombre propone a lo sumo $n$ veces: $O(n^2)$.

**Propiedades.**

- El resultado es **estable**: si $h$ prefiere a $m$ sobre su pareja, es porque ya le propuso a $m$ y ella lo rechazó por alguien mejor.
- Es **óptimo para quien propone**: cada hombre obtiene la mejor mujer que puede tener en *cualquier* emparejamiento estable, y cada mujer, la peor. Si invertimos los roles, el resultado favorece al otro lado.
- No depende del orden en que los libres proponen.

**Variantes.** *Residentes y hospitales* (cada hospital tiene capacidad $c$), listas incompletas y empates; el esquema es el mismo.

!!! note "En competencias"
    Aparece como problema directo ("empareja de forma estable") o como paso de un problema de verificación ("¿hay una pareja bloqueante?"). Es más común en finales de ICPC que en rondas regionales.

## Ejemplo resuelto

**Problema.** $n$ hombres y $n$ mujeres con preferencias completas. Imprima, para cada hombre, la mujer con la que queda en el emparejamiento estable que favorece a los hombres.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Emparejamiento estable (Gale-Shapley): n hombres y n mujeres con listas de preferencias completas.
// Los hombres proponen en orden de preferencia; cada mujer se queda con la mejor propuesta que ha recibido.
// Termina en O(n^2) y el resultado es óptimo para quien propone (y pésimo para quien recibe).
int main() {
    int n;
    scanf("%d", &n);
    vector<vector<int>> pref_h(n, vector<int>(n)), rango_m(n, vector<int>(n));
    for (auto &fila : pref_h)
        for (auto &x : fila) scanf("%d", &x), x--;
    for (int m = 0; m < n; m++)
        for (int pos = 0; pos < n; pos++) {
            int h;
            scanf("%d", &h);
            rango_m[m][h - 1] = pos;                       // rango_m[m][h]: qué tan arriba está h en la lista de m (0 = favorito)
        }
    vector<int> siguiente(n, 0), pareja_m(n, -1), pareja_h(n, -1);
    queue<int> libres;
    for (int h = 0; h < n; h++) libres.push(h);
    while (!libres.empty()) {
        int h = libres.front();
        libres.pop();
        int m = pref_h[h][siguiente[h]++];                 // la mejor a la que aún no se ha propuesto
        if (pareja_m[m] == -1) pareja_m[m] = h, pareja_h[h] = m;
        else if (rango_m[m][h] < rango_m[m][pareja_m[m]]) {   // m prefiere a h: deja a su pareja actual
            libres.push(pareja_m[m]);
            pareja_h[pareja_m[m]] = -1;
            pareja_m[m] = h, pareja_h[h] = m;
        } else libres.push(h);                             // rechazado: h seguirá con su siguiente opción
    }
    for (int h = 0; h < n; h++) printf("%d%c", pareja_h[h] + 1, h + 1 == n ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa en 400 casos pequeños verificando que el resultado sea una permutación y que **no exista ninguna pareja bloqueante**.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Chewbaсca and Number](https://codeforces.com/problemset/problem/514/A) | Codeforces 514A | 1200 | voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Given Length and Sum of Digits...](https://codeforces.com/problemset/problem/489/C) | Codeforces 489C | 1400 | DP, voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Assembly via Minimums](https://codeforces.com/problemset/problem/1857/C) | Codeforces 1857C | 1200 | voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Armchairs](https://codeforces.com/problemset/problem/1525/D) | Codeforces 1525D | 1800 | DP, flujos, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Potions (Hard Version)](https://codeforces.com/problemset/problem/1526/C2) | Codeforces 1526C2 | 1600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Array Walk](https://codeforces.com/problemset/problem/1389/B) | Codeforces 1389B | 1600 | fuerza bruta, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Serval and Kaitenzushi Buffet](https://codeforces.com/problemset/problem/2085/D) | Codeforces 2085D | 2000 | estructuras de datos, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Two Sets](https://codeforces.com/problemset/problem/468/B) | Codeforces 468B | 2000 | 2-SAT, DFS, DSU, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Jzzhu and Cities](https://codeforces.com/problemset/problem/449/B) | Codeforces 449B | 2000 | grafos, voraz, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Path Split](https://codeforces.com/problemset/problem/2165/D) | Codeforces 2165D | 2600 | emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Least Cost Bracket Sequence](https://codeforces.com/problemset/problem/3/D) | Codeforces 3D | 2600 | voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Triple Attack](https://codeforces.com/problemset/problem/2152/F) | Codeforces 2152F | 2600 | estructuras de datos, voraz <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Invertir la tabla de preferencias** de quien recibe: necesitamos el **rango** de cada proponente para comparar en $O(1)$, no su posición en la lista.
- **No avanzar el puntero de propuestas** del que fue rechazado.
- **Confundir "estable" con "óptimo global"**: puede existir otro emparejamiento con mejor suma de preferencias que no sea estable.
- **Listas incompletas**: el algoritmo debe poder terminar con personas sin pareja.
- **Olvidar que el lado que propone cambia el resultado**.
