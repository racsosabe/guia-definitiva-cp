---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "Fuera del sílabo"
---

# Backtracking clásico: reinas y Sudoku

!!! abstract "En una frase"
    Con el *backtracking* probamos decisiones una por una y **abandonamos** una rama apenas descubrimos que no puede llevar a una solución; con **máscaras de bits** podemos comprobar en $O(1)$ qué opciones quedan.

## Qué cubre

- El problema de las $N$ reinas, contando soluciones con máscaras de bits.
- Resolver un Sudoku con la heurística de la casilla con menos candidatos.
- La receta general: estado, elegir, recursión, deshacer.

## Intuición

Ya vimos el *backtracking* en [Fuerza bruta y *backtracking*](fuerza-bruta.md). Ahora veamos dos problemas clásicos donde **la poda lo decide todo**:

- En las reinas, notemos que cada reina elimina una columna y dos diagonales. Así, no necesitamos revisar casilla por casilla: nos basta mirar tres máscaras.
- En el Sudoku, ¿qué pasa si en lugar de recorrer las casillas en orden elegimos **siempre la que tiene menos candidatos**? La mayoría de los tableros se resuelven casi sin retroceder.

## Concepto

La receta siempre es la misma:

1. **Estado** que se pueda actualizar y deshacer rápido (máscaras, contadores).
2. **Caso base**: se completó la solución, o ya no quedan decisiones.
3. Para cada **opción válida**: aplicarla, llamar a la recursión y deshacerla.
4. **Poda**: si el estado actual ya no puede completarse, cortar.

Con máscaras de bits, la pregunta "¿qué columnas puedo usar?" se responde con `~(cols | diag1 | diag2)`, y si recorremos los bits en 1 con `x & -x` visitamos solo las opciones válidas.

## Ejemplo resuelto

### $N$ reinas

**Problema.** ¿De cuántas formas se pueden colocar $N$ reinas en un tablero de $N \times N$ sin que ninguna ataque a otra?

```cpp
#include <bits/stdc++.h>
using namespace std;

int n;
long long soluciones = 0;

// Una máscara por cada cosa que ya está ocupada: columnas y las dos diagonales.
// En cada fila, los bits libres son los lugares permitidos.
void poner(int fila, int cols, int diag1, int diag2) {
    if (fila == n) {
        soluciones++;
        return;
    }
    int libres = ~(cols | diag1 | diag2) & ((1 << n) - 1);
    while (libres) {
        int bit = libres & -libres;       // la posición libre más baja
        libres -= bit;
        poner(fila + 1, cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
    }
}

int main() {
    cin >> n;
    poner(0, 0, 0, 0);
    cout << soluciones << "\n";
    return 0;
}
```

Notemos que las diagonales se desplazan un bit al pasar a la fila siguiente: una hacia la izquierda y la otra hacia la derecha. Algunos resultados conocidos son: $N = 8$ da $92$; $N = 10$, $724$; $N = 12$, $14\,200$. Con esto podemos recorrer sin problemas hasta $N \approx 14$ o $15$.

### Sudoku

**Problema.** Complete un tablero de Sudoku de $9 \times 9$. La entrada son 9 líneas de 9 caracteres, con `.` para las casillas vacías.

```cpp
#include <bits/stdc++.h>
using namespace std;

int tab[9][9];
int fila[9], col[9], caja[9];   // máscaras: el bit d está en 1 si el dígito d ya se usó

bool resolver() {
    // Elegir la casilla vacía con MENOS candidatos: poda mucho.
    int bi = -1, bj = -1, mejor = 10, mejor_mask = 0;
    for (int i = 0; i < 9; i++)
        for (int j = 0; j < 9; j++)
            if (tab[i][j] == 0) {
                int libres = ~(fila[i] | col[j] | caja[i / 3 * 3 + j / 3]) & 0x3FE;  // bits 1..9
                int c = __builtin_popcount(libres);
                if (c < mejor) mejor = c, bi = i, bj = j, mejor_mask = libres;
            }
    if (bi == -1) return true;       // no quedan vacías: resuelto
    for (int d = 1; d <= 9; d++) {
        if (!(mejor_mask >> d & 1)) continue;
        tab[bi][bj] = d;
        fila[bi] |= 1 << d, col[bj] |= 1 << d, caja[bi / 3 * 3 + bj / 3] |= 1 << d;
        if (resolver()) return true;
        fila[bi] ^= 1 << d, col[bj] ^= 1 << d, caja[bi / 3 * 3 + bj / 3] ^= 1 << d;
        tab[bi][bj] = 0;
    }
    return false;
}

int main() {
    for (int i = 0; i < 9; i++) {
        string s;
        cin >> s;                    // 9 caracteres, '.' o '0' para vacío
        for (int j = 0; j < 9; j++) {
            tab[i][j] = (s[j] >= '1' && s[j] <= '9') ? s[j] - '0' : 0;
            if (tab[i][j]) {
                int d = tab[i][j];
                fila[i] |= 1 << d, col[j] |= 1 << d, caja[i / 3 * 3 + j / 3] |= 1 << d;
            }
        }
    }
    if (!resolver()) {
        cout << "SIN SOLUCION\n";
        return 0;
    }
    for (int i = 0; i < 9; i++) {
        for (int j = 0; j < 9; j++) cout << tab[i][j];
        cout << "\n";
    }
    return 0;
}
```

Cada casilla vacía tiene un conjunto de candidatos (los dígitos que no están en su fila, columna ni caja). Si elegimos la casilla con **menos** candidatos, muchas veces nos quedamos con un solo candidato, por lo que la recursión se vuelve casi una deducción. Es lo mismo que hacemos a mano: empezar siempre por la casilla más obvia.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Creating Strings](https://cses.fi/problemset/task/1622) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Apple Division](https://cses.fi/problemset/task/1623) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Not Quite Latin Square](https://codeforces.com/problemset/problem/1915/B) | Codeforces 1915B | 800 | máscaras de bits, fuerza bruta, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Chessboard and Queens](https://cses.fi/problemset/task/1624) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | Codeforces 1097B | 1200 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Tournament](https://codeforces.com/problemset/problem/27/B) | Codeforces 27B | 1300 | máscaras de bits, fuerza bruta, DFS, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Grid Path Description](https://cses.fi/problemset/task/1625) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Undoubtedly Lucky Numbers](https://codeforces.com/problemset/problem/244/B) | Codeforces 244B | 1600 | máscaras de bits, fuerza bruta, DFS <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Flexible String](https://codeforces.com/problemset/problem/1778/C) | Codeforces 1778C | 1600 | máscaras de bits, fuerza bruta, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Knight's Tour](https://cses.fi/problemset/task/1689) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Compatible Numbers](https://codeforces.com/problemset/problem/165/E) | Codeforces 165E | 2200 | máscaras de bits, fuerza bruta, DFS, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [XOR-gun](https://codeforces.com/problemset/problem/1415/D) | Codeforces 1415D | 2000 | máscaras de bits, fuerza bruta, constructivo <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **No deshacer el estado al volver de la recursión**: la segunda opción hereda las marcas de la primera, así que ten cuidado de deshacer todo lo que aplicaste.
- **Recorrer las casillas del Sudoku en orden fijo**: en tableros difíciles es mucho más lento que elegir la casilla más restringida.
- **Contar soluciones guardando todas**: en las reinas nos basta un contador.
- **Máscaras con más bits de los que tiene el tablero**: sin `& ((1 << n) - 1)`, los desplazamientos introducen "columnas" falsas.
