---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# DP sobre subconjuntos (SOS)

!!! abstract "En una frase"
    La **suma sobre subconjuntos** (SOS DP) nos da, para cada máscara, la suma de los valores de todos sus subconjuntos (o superconjuntos) en $O(B \cdot 2^B)$, en lugar de $O(3^B)$.

## Qué cubre

- La transformada de sumas sobre subconjuntos y superconjuntos.
- Problemas típicos: contar parejas con $a \,\&\, b = 0$, máximos y mínimos sobre subconjuntos.
- Relación con los cuadrados $3^n$ de las submáscaras.

## Intuición

Supongamos que queremos $f[m] = \sum_{s \subseteq m} a[s]$ para **todas** las máscaras $m$ de $B$ bits. Recorrer las submáscaras de cada una cuesta $3^B$ en total. Pero podemos construirlo **un bit a la vez**: primero sumamos solo respecto al bit 0, luego respecto al 0 y 1, y así sucesivamente, como una suma de prefijos multidimensional con dimensión 2 en cada eje.

## Concepto

Para cada bit $b = 0 \dots B - 1$ y cada máscara $m$ que **contiene** el bit $b$:

$$f[m] \mathrel{+}= f[m \oplus 2^b]$$

Después de procesar el bit $b$, $f[m]$ es la suma sobre los subconjuntos de $m$ que **difieren de $m$ solo en los bits $0..b$**. Tras todos los bits, son todos los subconjuntos. Total: $O(B \cdot 2^B)$.

- **Superconjuntos**: lo mismo con las máscaras que **no** tienen el bit, sumando `f[m | (1 << b)]`.
- **Máximo, mínimo, OR** en lugar de la suma: la operación debe ser asociativa y conmutativa; para suma y "contar" hay que tener cuidado con duplicar subconjuntos (aquí no, porque cada paso toma un bit nuevo).
- **Inversa**: restar en el mismo orden recupera los valores originales (inclusión-exclusión), útil para convolución sobre subconjuntos.

**Parejas con $a \& b = 0$.** Para cada $x$, los $y$ que no comparten bits con $x$ son los **subconjuntos del complemento** de $x$. Con `sub[m]` = cantidad de números que son subconjunto de $m$, la respuesta es $\sum_x \text{sub}[\sim x]$.

## Ejemplo resuelto

**Problema.** $n$ números de $B$ bits. Imprima (1) cuántas parejas ordenadas $(i, j)$ cumplen $a_i \,\&\, a_j = 0$ y (2) cuántos números tienen el bit 0 encendido (como superconjuntos de la máscara $1$).

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// SOS DP (suma sobre subconjuntos): f[m] = suma de a[s] para todo s subconjunto de m, en O(n 2^n) en vez de O(3^n).
int main() {
    int B, n;
    cin >> B >> n;                                         // máscaras de B bits; n números
    vector<ll> cnt(1 << B, 0);
    vector<int> a(n);
    for (auto &x : a) cin >> x, cnt[x]++;

    vector<ll> sub = cnt;                                  // sub[m] = cantidad de números que son subconjunto de m
    for (int b = 0; b < B; b++)
        for (int m = 0; m < (1 << B); m++)
            if (m >> b & 1) sub[m] += sub[m ^ (1 << b)];   // la máscara con el bit b incorpora a la que no lo tiene

    vector<ll> sup = cnt;                                  // sup[m] = cantidad de números que contienen a m (superconjuntos)
    for (int b = 0; b < B; b++)
        for (int m = 0; m < (1 << B); m++)
            if (!(m >> b & 1)) sup[m] += sup[m | (1 << b)];

    // Parejas ordenadas (i, j) con a[i] & a[j] == 0: a[j] debe ser subconjunto del complemento de a[i].
    ll parejas = 0;
    int todos = (1 << B) - 1;
    for (int x : a) parejas += sub[todos ^ x];
    cout << parejas << "\n";
    // Cuántos números contienen la máscara 1 (el bit 0):
    cout << sup[1] << "\n";
    return 0;
}
```

Comprobé el programa contra la fuerza bruta en 200 casos aleatorios.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Counting Bits](https://cses.fi/problemset/task/1146) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Factorials and Powers of Two](https://codeforces.com/problemset/problem/1646/C) | Codeforces 1646C | 1500 | máscaras de bits, fuerza bruta, constructivo, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Rock and Lever](https://codeforces.com/problemset/problem/1420/B) | Codeforces 1420B | 1200 | máscaras de bits, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [SOS Bit Problem](https://cses.fi/problemset/task/1654) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Baby Ehab Partitions Again](https://codeforces.com/problemset/problem/1516/C) | Codeforces 1516C | 1700 | máscaras de bits, constructivo, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Carrying Conundrum](https://codeforces.com/problemset/problem/1567/C) | Codeforces 1567C | 1600 | máscaras de bits, combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [And Subset Count](https://cses.fi/problemset/task/3141) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Compatible Numbers](https://codeforces.com/problemset/problem/165/E) | Codeforces 165E | 2200 | máscaras de bits, fuerza bruta, DFS, DP |
| <input type="checkbox" disabled> | Difícil | [Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D) | Codeforces 449D | 2400 | máscaras de bits, combinatoria, DP |
| <input type="checkbox" disabled> | Muy difícil | [Vowels](https://codeforces.com/problemset/problem/383/E) | Codeforces 383E | 2700 | combinatoria, divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [Divide, XOR, and Conquer](https://codeforces.com/problemset/problem/1863/F) | Codeforces 1863F | 2600 | máscaras de bits, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [XOR Counting](https://codeforces.com/problemset/problem/1815/D) | Codeforces 1815D | 2600 | máscaras de bits, combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Cambiar el orden de los bucles** (máscaras por fuera, bits por dentro): suma subconjuntos repetidos. Los bits van por fuera, así que ten cuidado con el orden.
- **Sumar al revés** (usar el subconjunto en lugar de la máscara con el bit): confunde subconjuntos con superconjuntos.
- **Olvidar el complemento** al contar parejas con AND $0$: `todos ^ x`.
- **Memoria**: $2^{B}$ valores de 8 bytes; con $B = 22$ son 32 MB.
