---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "Fuera del sílabo"
---

# DP: reconstruir la solución, ahorrar memoria y *subset sum* con `bitset`

!!! abstract "En una frase"
    La tabla de DP casi siempre da **cuánto** vale la mejor solución; para saber **cuál** es, guardamos una decisión por estado y recorremos hacia atrás, y si la memoria no alcanza, conservamos solo las filas que hacen falta.

## Qué cubre

- Recuperar la solución a partir de la tabla (o de un arreglo de decisiones).
- Reducir memoria: dos filas, una fila, y cuándo **no** se puede.
- *Subset sum* con `bitset`, $64$ veces más rápido.

## Intuición

Los problemas de DP piden dos tipos de respuesta:

- **Valor**: "¿cuál es el mínimo de monedas?". Basta la tabla.
- **Solución**: "imprima las monedas". Tenemos que saber **qué decisión** llevó a cada estado.

Y a veces la tabla no cabe en memoria: $5000 \times 5000$ enteros son 100 MB. Pero, ¿y si cada fila solo usa la anterior? Entonces no hace falta guardarlas todas.

## Concepto

### Recuperar la solución

Veamos dos formas, equivalentes:

1. **Guardar la decisión** en cada estado (`ultima[s]` = la moneda con la que llegamos a $s$) y retroceder desde el estado final.
2. **No guardar nada** y, al retroceder, volver a probar las transiciones: nos preguntamos "¿qué opción da exactamente `dp[estado]`?". Ahorramos memoria, a costa de tiempo.

Si hay empates, cualquier opción vale, salvo que el problema pida la **lexicográficamente menor**; entonces conviene calcular la DP "desde el final" para decidir de adelante hacia atrás.

### Ahorrar memoria

- **Dos filas** (como en LCS): si `dp[i][j]` solo usa la fila `i - 1` y la `i`, alternamos dos arreglos.
- **Una fila** (mochila 0/1): si recorremos el peso **de mayor a menor**, `dp[w] = max(dp[w], dp[w - p] + v)` usa los valores del paso anterior sin pisarlos.
- **Qué se pierde**: sin la tabla completa no podemos retroceder para reconstruir. Para eso existe la técnica de **Hirschberg**, que reconstruye una solución de LCS con memoria lineal dividiendo el problema a la mitad (a costa de duplicar el tiempo).

### *Subset sum* con `bitset`

¿Qué sumas podemos formar con un subconjunto de los números? Usamos un `bitset` `posible` donde el bit $s$ indica "la suma $s$ se puede formar". Al agregar $x$, las sumas nuevas son las anteriores desplazadas $x$ posiciones:

```cpp
posible |= posible << x;
```

Es una sola operación sobre palabras de 64 bits: $O(S / 64)$ por número, en lugar de $O(S)$.

## Ejemplo resuelto

### Monedas, con las monedas usadas

**Problema.** Con monedas de valores dados (cantidad ilimitada), forme el monto $T$ con el mínimo de monedas e imprima cuáles.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, objetivo;
    cin >> n >> objetivo;
    vector<int> monedas(n);
    for (auto &c : monedas) cin >> c;

    const int INF = 1e9;
    vector<int> dp(objetivo + 1, INF), ultima(objetivo + 1, -1);   // ultima[s] = moneda usada para llegar a s
    dp[0] = 0;
    for (int s = 1; s <= objetivo; s++)
        for (int c : monedas)
            if (c <= s && dp[s - c] + 1 < dp[s]) {
                dp[s] = dp[s - c] + 1;
                ultima[s] = c;
            }

    if (dp[objetivo] >= INF) {
        cout << -1 << "\n";
        return 0;
    }
    cout << dp[objetivo] << "\n";
    for (int s = objetivo; s > 0; s -= ultima[s]) cout << ultima[s] << " ";   // recuperar la solución
    cout << "\n";
    return 0;
}
```

### LCS con memoria lineal

```cpp
#include <bits/stdc++.h>
using namespace std;

// Largo de la subsecuencia común más larga con memoria O(|b|) en lugar de O(|a|*|b|):
// cada fila solo depende de la anterior.
int main() {
    string a, b;
    cin >> a >> b;
    vector<int> antes(b.size() + 1, 0), ahora(b.size() + 1, 0);
    for (size_t i = 1; i <= a.size(); i++) {
        for (size_t j = 1; j <= b.size(); j++) {
            if (a[i - 1] == b[j - 1]) ahora[j] = antes[j - 1] + 1;
            else ahora[j] = max(antes[j], ahora[j - 1]);
        }
        swap(antes, ahora);
    }
    cout << antes[b.size()] << "\n";
    return 0;
}
```

Usamos dos arreglos de tamaño $|b| + 1$ en lugar de una matriz, así que entra incluso con $|a| = |b| = 10^4$ (unas $10^8$ operaciones).

### *Subset sum* con `bitset`

**Problema.** Dados $n$ números, imprima cuántas sumas positivas distintas se pueden formar con un subconjunto y cuáles son (cada suma está acotada por $10^5$).

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXS = 100001;

int main() {
    int n;
    cin >> n;
    bitset<MAXS> posible;
    posible[0] = 1;                       // la suma 0 se logra sin elegir nada
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        posible |= posible << x;          // todas las sumas anteriores, con y sin x: 64 sumas por operación
    }
    cout << posible.count() - 1 << "\n";  // cuántas sumas positivas distintas
    for (int s = 1; s < MAXS; s++)
        if (posible[s]) cout << s << " ";
    cout << "\n";
    return 0;
}
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Minimizing Coins](https://cses.fi/problemset/task/1634) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Petr and a Combination Lock](https://codeforces.com/problemset/problem/1097/B) | Codeforces 1097B | 1200 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [MIN-MEX Cut](https://codeforces.com/problemset/problem/1566/B) | Codeforces 1566B | 800 | máscaras de bits, constructivo, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Money Sums](https://cses.fi/problemset/task/1745) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Book Shop](https://cses.fi/problemset/task/1158) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Edit Distance](https://cses.fi/problemset/task/1639) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Longest Common Subsequence](https://cses.fi/problemset/task/3403) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Kefa and Dishes](https://codeforces.com/problemset/problem/580/D) | Codeforces 580D | 1800 | máscaras de bits, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Minimax Problem](https://codeforces.com/problemset/problem/1288/D) | Codeforces 1288D | 2000 | búsqueda binaria, máscaras de bits, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [A Simple Task](https://codeforces.com/problemset/problem/11/D) | Codeforces 11D | 2200 | máscaras de bits, DP, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D) | Codeforces 449D | 2400 | máscaras de bits, combinatoria, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Earn or Unlock](https://codeforces.com/problemset/problem/1854/B) | Codeforces 1854B | 2200 | máscaras de bits, fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Recorrer los pesos de menor a mayor en la mochila de una fila**: el mismo objeto se usa varias veces (eso es la mochila **sin límite**, otro problema).
- **Retroceder con una desigualdad en lugar de la igualdad** cuando se reconstruye sin guardar decisiones.
- **`bitset` con tamaño variable**: el tamaño es una constante de compilación; declaremos la cota máxima.
- **Compararlo con la DP normal**: si la suma máxima es $10^9$, el `bitset` tampoco sirve; tenemos que cambiar de técnica (por ejemplo, *meet in the middle*).
