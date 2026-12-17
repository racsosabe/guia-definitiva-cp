---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Submáscaras y máscaras en otras bases

!!! abstract "En una frase"
    Recorrer **todas las submáscaras de todas las máscaras** cuesta $3^n$ (no $4^n$); y cuando cada elemento tiene tres estados en lugar de dos, la máscara es un número en **base 3**.

## Qué cubre

- El truco `sub = (sub - 1) & mask` para recorrer las submáscaras.
- Por qué el total es $3^n$ y cuándo aplica ($n \le 15$ a $18$).
- Estados en base 3 (o cualquier base) como alternativa a una máscara de bits.

## Intuición

En [DP con máscaras de bits](dp-bitmask.md) cada subconjunto es un número de $0$ a $2^n - 1$. Hay problemas donde una transición **parte un conjunto en dos**: "el conjunto $m$ se reparte en un grupo $s \subseteq m$ y el resto $m \setminus s$". Entonces tenemos que enumerar, para cada $m$, todos sus subconjuntos $s$.

## Concepto

### El truco

Para recorrer todas las submáscaras de `mask` (de la mayor a la menor), hacemos lo siguiente:

```cpp
for (int sub = mask; sub > 0; sub = (sub - 1) & mask) {
    // usar sub (la submáscara vacía, 0, se trata aparte)
}
```

`sub - 1` baja el número en uno, lo que "da vuelta" los bits bajos; `& mask` descarta los bits que no están en la máscara. El resultado es la **siguiente submáscara menor**, sin saltarse ninguna.

### Por qué cuesta $3^n$

Cada elemento está, respecto del par $(m, s)$ con $s \subseteq m$, en uno de **tres** estados: fuera de $m$, en $m$ pero no en $s$, o en $s$. Hay $3^n$ pares. Con $n = 15$ son 14 millones; con $n = 18$, 387 millones (al límite).

!!! tip "Fija un elemento para no repetir"
    Si el reparto no depende del orden de los grupos, obligamos a que $s$ contenga el elemento más bajo de $m$ (`sub & (mask & -mask)`). Evita contar el mismo reparto en distinto orden.

### Máscaras en base 3

Si cada elemento tiene tres estados (por ejemplo, "no usado", "usado una vez", "usado dos veces"; o una casilla vacía, X u O), el estado es un número en **base 3**: $\sum_i e_i \cdot 3^i$. Leemos y modificamos los dígitos con divisiones y potencias precalculadas:

- leer el estado de $i$: `(x / pot3[i]) % 3`
- cambiar ese estado de $0$ a $t$: `x + t * pot3[i]`

El número de estados es $3^n$, que con $n \le 12$ cabe en memoria.

## Ejemplo resuelto

### Repartir en grupos

**Problema.** $n \le 15$ personas deben viajar en grupos; para cada subconjunto de personas se conoce el costo de que viajen juntas. Minimice el costo total de repartir a todos.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Repartir n <= 15 elementos en grupos. costo[g] es el costo de que el grupo g (una máscara) viaje junto.
// dp[m] = costo mínimo de repartir el conjunto m.
int main() {
    int n;
    cin >> n;
    vector<long long> costo(1 << n);
    for (int m = 1; m < (1 << n); m++) cin >> costo[m];

    const long long INF = 4e18;
    vector<long long> dp(1 << n, INF);
    dp[0] = 0;
    for (int m = 1; m < (1 << n); m++) {
        int bajo = m & -m;                            // el elemento más bajo de m va en algún grupo...
        for (int sub = m; sub > 0; sub = (sub - 1) & m)   // ...y recorremos TODAS las submáscaras de m
            if (sub & bajo)                           // ...que lo contienen (evita contar el mismo reparto en otro orden)
                dp[m] = min(dp[m], dp[m ^ sub] + costo[sub]);
    }
    cout << dp[(1 << n) - 1] << "\n";
    return 0;
}
```

La entrada lista los $2^n - 1$ costos de los subconjuntos no vacíos, en el orden de sus máscaras. El tiempo es $O(3^n)$.

### Tres en raya con estados en base 3

**Problema.** ¿Quién gana el tres en raya con juego perfecto? ¿Cuántas posiciones se visitan?

```cpp
#include <bits/stdc++.h>
using namespace std;

// El tablero tiene 9 casillas, cada una con 3 valores (0 vacío, 1 X, 2 O): un número en base 3.
int potencia3[10];
int res[19683];          // -1: sin calcular; 1: gana X; 0: empate; -1 se distingue con 'listo'
bool listo[19683];

int casilla(int estado, int i) { return estado / potencia3[i] % 3; }

int ganador(int estado) {
    static const int L[8][3] = {{0,1,2},{3,4,5},{6,7,8},{0,3,6},{1,4,7},{2,5,8},{0,4,8},{2,4,6}};
    for (auto &l : L) {
        int a = casilla(estado, l[0]);
        if (a && a == casilla(estado, l[1]) && a == casilla(estado, l[2])) return a;
    }
    return 0;
}

// Valor del juego para X: +1 si gana X, 0 empate, -1 si gana O, con juego perfecto.
int valor(int estado, int turno) {                // turno: 1 mueve X, 2 mueve O
    if (listo[estado]) return res[estado];
    int g = ganador(estado), r;
    if (g) r = (g == 1 ? 1 : -1);
    else {
        bool hay = false;
        r = (turno == 1 ? -2 : 2);
        for (int i = 0; i < 9; i++)
            if (casilla(estado, i) == 0) {
                hay = true;
                int v = valor(estado + turno * potencia3[i], 3 - turno);
                r = (turno == 1 ? max(r, v) : min(r, v));
            }
        if (!hay) r = 0;
    }
    listo[estado] = true;
    return res[estado] = r;
}

int main() {
    potencia3[0] = 1;
    for (int i = 1; i < 10; i++) potencia3[i] = potencia3[i - 1] * 3;
    int v = valor(0, 1);
    cout << (v == 1 ? "gana X" : v == 0 ? "empate" : "gana O") << "\n";
    int alcanzables = 0;
    for (int e = 0; e < 19683; e++) alcanzables += listo[e];
    cout << alcanzables << " posiciones visitadas\n";
    return 0;
}
```

El tablero es un número de 9 dígitos en base 3 (como mucho $3^9 = 19\,683$ estados). El resultado es **empate**, y la búsqueda visita las 5478 posiciones legales alcanzables (la cifra conocida).

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Elevator Rides](https://cses.fi/problemset/task/1653) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Two Sets II](https://cses.fi/problemset/task/1093) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | Codeforces 1097B | 1200 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Hamiltonian Flights](https://cses.fi/problemset/task/1690) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [AGAGA XOOORRR](https://codeforces.com/problemset/problem/1516/B) | Codeforces 1516B | 1500 | máscaras de bits, fuerza bruta, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Data Structures Fan](https://codeforces.com/problemset/problem/1872/E) | Codeforces 1872E | 1500 | búsqueda binaria, máscaras de bits, estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Counting Tilings](https://cses.fi/problemset/task/2181) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Kefa and Dishes](https://codeforces.com/problemset/problem/580/D) | Codeforces 580D | 1800 | máscaras de bits, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Minimax Problem](https://codeforces.com/problemset/problem/1288/D) | Codeforces 1288D | 2000 | búsqueda binaria, máscaras de bits, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D) | Codeforces 449D | 2400 | máscaras de bits, combinatoria, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Team Building](https://codeforces.com/problemset/problem/1316/E) | Codeforces 1316E | 2300 | máscaras de bits, DP, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [PolandBall and Gifts](https://codeforces.com/problemset/problem/755/F) | Codeforces 755F | 2600 | máscaras de bits, DP, voraz <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Terminar el bucle con `sub >= 0`**: `(0 - 1) & mask` vuelve a `mask` y el bucle no termina. Mejor usemos `sub > 0` y tratemos la submáscara vacía aparte si hace falta.
- **Creer que son $4^n$.** Es $3^n$, por eso $n = 20$ no funciona pero $n = 15$ sí.
- **Olvidar la restricción del elemento más bajo** y contar repartos repetidos (o multiplicar la respuesta por un factorial de más).
- **Usar `1 << n` con `n` grande en `int`**: con $n \ge 31$ hay overflow; en estos problemas no debería pasar.
