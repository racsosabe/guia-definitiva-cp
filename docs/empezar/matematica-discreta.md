---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Empezar · Teoría"
silabo: "DS1, DS2, DS4, DS5, DS6, NG"
---

# Matemática discreta básica

!!! abstract "En una frase"
    El lenguaje matemático de los algoritmos: lógica, conjuntos, funciones, relaciones, conteo y grafos. Todo lo que usamos sin darnos cuenta cuando programamos, dicho con precisión.

## Qué cubre

- Lógica: proposiciones, conectivos, cuantificadores.
- Conjuntos y operaciones con ellos.
- Funciones y relaciones.
- Sumas, potencias, logaritmos, piso y techo.
- Conteo: reglas básicas, permutaciones, combinaciones.
- Aritmética entera: divisibilidad y restos.
- Vocabulario de grafos y árboles.
- Probabilidad discreta, lo justo.

!!! info "Qué parte pide el sílabo de la IOI"
    El sílabo incluye la lógica (DS2), los conjuntos, funciones y relaciones (DS1), el conteo (DS4) y los grafos y árboles (DS5), y deja la probabilidad discreta **fuera de foco** (DS6), salvo aplicaciones finitas. Aquí vemos la base; el conteo con más profundidad está en [Conteo básico](../ioi/nivel-2/conteo.md), y los grafos en el [Nivel 2](../ioi/nivel-2/index.md).

## 1. Lógica

Una **proposición** es una afirmación que es verdadera o falsa, nunca ambas: "$7$ es primo" es verdadera, "$10$ es impar" es falsa. "$x > 3$" no es una proposición hasta que se le da valor a $x$.

### Conectivos

Con dos proposiciones $p$ y $q$ se forman otras:

| Conectivo | Símbolo | Se lee | En C++ |
|---|---|---|---|
| Negación | $\lnot p$ | no $p$ | `!p` |
| Conjunción | $p \land q$ | $p$ y $q$ | `p && q` |
| Disyunción | $p \lor q$ | $p$ o $q$ (o ambas) | <code>p &#124;&#124; q</code> |
| O exclusivo | $p \oplus q$ | $p$ o $q$, pero no ambas | `p != q` o `p ^ q` |
| Implicación | $p \to q$ | si $p$ entonces $q$ | <code>!p &#124;&#124; q</code> |
| Equivalencia | $p \leftrightarrow q$ | $p$ si y solo si $q$ | `p == q` |

Su **tabla de verdad** (1 es verdadero y 0 es falso):

| $p$ | $q$ | $\lnot p$ | $p \land q$ | $p \lor q$ | $p \oplus q$ | $p \to q$ | $p \leftrightarrow q$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |

!!! warning "La implicación es la más confusa"
    $p \to q$ solo es **falsa** cuando $p$ es verdadera y $q$ es falsa. Si $p$ es falsa, la implicación es verdadera **sin importar** $q$ (se dice que es *vacuamente* verdadera). "Si llueve, me mojo" no se contradice en un día soleado.

### Equivalencias que usarás siempre

- **Leyes de De Morgan:** $\lnot (p \land q) \equiv \lnot p \lor \lnot q$ y $\lnot (p \lor q) \equiv \lnot p \land \lnot q$.
- **Implicación como disyunción:** $p \to q \equiv \lnot p \lor q$.
- **Contrapositiva:** $p \to q \equiv \lnot q \to \lnot p$. Son la **misma** afirmación dicha de dos formas.
- **Doble negación:** $\lnot \lnot p \equiv p$.

La **conversa** de $p \to q$ es $q \to p$, y **no** es equivalente a la original: "si llueve, hay nubes" es cierta, pero "si hay nubes, llueve" no.

De Morgan es lo que nos permite negar una condición compleja en un `if`: la negación de `a > 0 && b > 0` es `a <= 0 || b <= 0`.

### Cuantificadores

- **Para todo:** $\forall x\;P(x)$ afirma que $P(x)$ vale para cada $x$ del universo.
- **Existe:** $\exists x\;P(x)$ afirma que hay **al menos un** $x$ para el que vale $P(x)$.

Su negación intercambia los cuantificadores:

$$\lnot\,\forall x\;P(x) \;\equiv\; \exists x\;\lnot P(x) \qquad\qquad \lnot\,\exists x\;P(x) \;\equiv\; \forall x\;\lnot P(x)$$

Para refutar un "para todo" basta **un contraejemplo**. Para probar un "existe" basta **un ejemplo**. Los `for` que buscan algo (`any_of`, `all_of`) son cuantificadores hechos código.

!!! tip "Cuidado con el orden"
    $\forall x\;\exists y\;(y > x)$ ("para cada número hay uno mayor") es verdadera. $\exists y\;\forall x\;(y > x)$ ("hay un número mayor que todos") es falsa. Cambiar el orden de los cuantificadores **cambia el significado**.

## 2. Conjuntos

Un **conjunto** es una colección de elementos distintos, sin importar el orden. Se escribe $A = \{1, 3, 5\}$, y $x \in A$ significa "$x$ pertenece a $A$". El **cardinal** $\lvert A \rvert$ es la cantidad de elementos, y $\varnothing$ es el conjunto vacío.

| Operación | Símbolo | Significado |
|---|---|---|
| Unión | $A \cup B$ | Elementos que están en $A$ **o** en $B$ |
| Intersección | $A \cap B$ | Elementos que están en $A$ **y** en $B$ |
| Diferencia | $A \setminus B$ | Elementos de $A$ que no están en $B$ |
| Complemento | $\overline{A}$ | Elementos del universo $U$ que no están en $A$ |
| Subconjunto | $A \subseteq B$ | Todo elemento de $A$ está en $B$ |
| Producto cartesiano | $A \times B$ | Todos los pares $(a, b)$ con $a \in A$ y $b \in B$ |
| Conjunto potencia | $\mathcal{P}(A)$ | El conjunto de **todos los subconjuntos** de $A$ |

Cardinales que conviene recordar:

- $\lvert A \times B \rvert = \lvert A \rvert \cdot \lvert B \rvert$.
- $\lvert \mathcal{P}(A) \rvert = 2^{\lvert A \rvert}$: cada elemento se **elige o no**, y son $\lvert A \rvert$ decisiones independientes. Por eso las soluciones que recorren todos los subconjuntos son exponenciales, y sirven solo con $n \le 20$.

### Leyes

- **De Morgan:** $\overline{A \cup B} = \overline{A} \cap \overline{B}$ y $\overline{A \cap B} = \overline{A} \cup \overline{B}$.
- **Distributiva:** $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.
- **Inclusión-exclusión para dos conjuntos:**

$$\lvert A \cup B \rvert = \lvert A \rvert + \lvert B \rvert - \lvert A \cap B \rvert$$

  Se resta la intersección porque se contó dos veces. Para tres conjuntos se suma otra vez la intersección triple; el caso general está en [Conteo básico](../ioi/nivel-2/conteo.md).

### Conjuntos en código

- `set<T>` guarda un conjunto de cualquier tipo, con $O(\log n)$ por operación.
- Un subconjunto de $\{0, 1, \dots, n-1\}$ con $n \le 30$ cabe en un entero, donde el bit $i$ vale 1 si el elemento $i$ está. La unión es `|`, la intersección es `&`, el complemento es `~` (acotado al universo) y el cardinal es `__builtin_popcount`.

Este programa recorre **todos** los pares de subconjuntos de $\{0, 1, 2, 3\}$ y comprueba por fuerza bruta las leyes de De Morgan y la inclusión-exclusión:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    const int n = 4;                           // universo {0, 1, 2, 3}
    const int U = (1 << n) - 1;                // el universo completo, como máscara
    int subconjuntos = 1 << n;                 // |P(U)| = 2^n
    long long pares = 0;
    bool ok = true;

    for (int A = 0; A <= U; A++) {
        for (int B = 0; B <= U; B++) {
            pares++;
            int uni = A | B, inter = A & B;
            int cA = ~A & U, cB = ~B & U;      // complementos dentro del universo

            // |A u B| = |A| + |B| - |A n B|
            ok = ok && __builtin_popcount(uni) ==
                       __builtin_popcount(A) + __builtin_popcount(B) - __builtin_popcount(inter);
            // De Morgan: complemento de (A u B) = cA n cB
            ok = ok && (~uni & U) == (cA & cB);
            // De Morgan: complemento de (A n B) = cA u cB
            ok = ok && (~inter & U) == (cA | cB);
        }
    }
    cout << subconjuntos << " " << pares << " " << (ok ? "ok" : "falla") << "\n";
    return 0;
}
```

Imprime `16 256 ok`: hay $2^4 = 16$ subconjuntos y $16 \times 16 = 256$ pares, y todas las identidades se cumplen. Fijémonos en el "universo": el complemento de una máscara solo tiene sentido dentro de $U$, por eso hacemos `& U`.

## 3. Funciones

Una **función** $f : A \to B$ asigna a **cada** elemento de $A$ (el **dominio**) exactamente **un** elemento de $B$ (el **codominio**).

- **Inyectiva:** elementos distintos tienen imágenes distintas. Nunca dos entradas dan la misma salida.
- **Sobreyectiva:** todo elemento de $B$ es imagen de alguno de $A$. No sobra nada en el codominio.
- **Biyectiva:** inyectiva y sobreyectiva a la vez. Entonces existe la **función inversa** $f^{-1} : B \to A$.
- **Composición:** $(g \circ f)(x) = g(f(x))$.

Conexiones con lo que ya programamos:

- Un **arreglo** `a[0..n-1]` es una función de $\{0, \dots, n-1\}$ a los valores guardados. Un `map<K, V>` es una función de las claves a los valores.
- Una **permutación** de $n$ elementos es una función **biyectiva** de $\{1, \dots, n\}$ en sí mismo. Hay $n!$ de ellas.
- **Principio del palomar (versión de funciones):** si $\lvert A \rvert > \lvert B \rvert$, ninguna función $A \to B$ es inyectiva. Se usa en [Demostraciones](demostraciones.md).
- Una función **inyectiva** entre conjuntos del mismo tamaño finito es también biyectiva. Sirve para demostrar que dos cantidades son iguales.

## 4. Relaciones

Una **relación** $R$ sobre un conjunto $A$ es un subconjunto de $A \times A$; se escribe $a \mathrel{R} b$ cuando el par $(a, b)$ está. Ejemplos: "$a \le b$", "$a$ divide a $b$", "$a$ y $b$ están conectados en un grafo".

Propiedades:

| Propiedad | Significa | Ejemplo con $\le$ |
|---|---|---|
| **Reflexiva** | $a \mathrel{R} a$ para todo $a$ | Sí |
| **Simétrica** | si $a \mathrel{R} b$ entonces $b \mathrel{R} a$ | No |
| **Antisimétrica** | si $a \mathrel{R} b$ y $b \mathrel{R} a$ entonces $a = b$ | Sí |
| **Transitiva** | si $a \mathrel{R} b$ y $b \mathrel{R} c$ entonces $a \mathrel{R} c$ | Sí |

Dos tipos de relación aparecen constantemente:

- **Relación de equivalencia:** reflexiva, simétrica y transitiva. Parte el conjunto en **clases** disjuntas de elementos "equivalentes". Ejemplos: "tener el mismo resto al dividir entre $m$", "estar en la misma componente conexa de un grafo". La estructura [DSU](../ioi/nivel-2/dsu.md) existe justamente para mantener estas clases mientras se van uniendo.
- **Orden:** reflexivo, antisimétrico y transitivo. Es **total** si cualquier par de elementos se puede comparar, y **parcial** si no (en la divisibilidad, $2$ y $3$ no se comparan). El **orden lexicográfico** es el del diccionario, el que usa `string` y `pair` para comparar.

!!! warning "El comparador de `sort` debe ser un orden estricto"
    `sort` necesita un comparador que sea **irreflexivo** (`comp(a, a)` es falso), **transitivo** y que trate bien los empates. Escribir `a <= b` en vez de `a < b` rompe la irreflexividad y produce errores de ejecución que parecen aleatorios. Podemos ver [Ordenamiento](../ioi/nivel-1/ordenamiento.md).

## 5. Sumas, potencias, logaritmos, piso y techo

Esta es la "aritmética de supervivencia" para analizar algoritmos.

### Sumas que conviene saber de memoria

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2} \qquad\qquad \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$$

$$\sum_{i=0}^{n} r^i = \frac{r^{n+1} - 1}{r - 1} \quad (r \ne 1) \qquad\qquad \sum_{i=0}^{n} 2^i = 2^{n+1} - 1$$

La suma **aritmética** (la primera) es cuadrática; la **geométrica** (la tercera) está dominada por su último término. Para $n$ grande, $1 + 2 + 4 + \dots + 2^n$ es casi $2^{n+1}$, que es el truco detrás del análisis de `push_back` en [Análisis de complejidad](analisis-complejidad.md).

### Potencias y logaritmos

- $a^{x} \cdot a^{y} = a^{x+y}$ y $(a^x)^y = a^{xy}$.
- $\log_b x = y$ significa $b^y = x$: el logaritmo responde "¿a cuánto elevo $b$ para obtener $x$?".
- $\log(xy) = \log x + \log y$ y $\log(x^k) = k \log x$.
- **Cambio de base:** $\log_a x = \dfrac{\log_b x}{\log_b a}$.
- $\log_2 n$ es la cantidad de veces que podemos **dividir $n$ entre 2** hasta llegar a 1, y también la cantidad de bits de $n$. Por eso aparece en la búsqueda binaria y en toda estructura que "parte a la mitad".

### Piso y techo

- $\lfloor x \rfloor$ es el mayor entero $\le x$, y $\lceil x \rceil$ es el menor entero $\ge x$.
- En C++, la división entera de **positivos** ya es el piso: `a / b` es $\lfloor a/b \rfloor$.
- El **techo de una división** de enteros positivos se calcula como

$$\left\lceil \frac{a}{b} \right\rceil = \left\lfloor \frac{a + b - 1}{b} \right\rfloor$$

  es decir, `(a + b - 1) / b`. Es la fórmula más usada de todas.

### Sucesiones definidas recursivamente

Una definición **recursiva** da el primer término y una regla para obtener cada uno a partir de los anteriores: el factorial es $0! = 1$ y $n! = n \cdot (n-1)!$; Fibonacci es $F_0 = 0$, $F_1 = 1$ y $F_n = F_{n-1} + F_{n-2}$. Son la base de la [recursión](../ioi/nivel-0/recursion.md) y de la [DP](../ioi/nivel-2/dp-intro.md).

## 6. Conteo

### Las dos reglas

- **Regla de la suma:** si una tarea se hace de $m$ formas **o** de $n$ formas (y no hay formas en común), hay $m + n$ en total.
- **Regla del producto:** si se hace una elección de $m$ formas **y después** otra de $n$ formas, hay $m \cdot n$.

### Permutaciones y combinaciones

| Qué se cuenta | Fórmula |
|---|---|
| Ordenar $n$ objetos distintos | $n!$ |
| Ordenar $k$ de $n$ objetos distintos (importa el orden) | $\dfrac{n!}{(n-k)!}$ |
| Elegir $k$ de $n$ (no importa el orden) | $\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$ |
| Repartir $n$ objetos iguales en $k$ grupos (se permiten grupos vacíos) | $\dbinom{n+k-1}{k-1}$ |
| Subconjuntos de un conjunto de $n$ elementos | $2^n$ |

La última fila es consecuencia de $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$: se cuentan los subconjuntos por tamaño.

### Identidades

- **Simetría:** $\dbinom{n}{k} = \dbinom{n}{n-k}$. Elegir lo que entra es lo mismo que elegir lo que se queda fuera.
- **Pascal:** $\dbinom{n}{k} = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$.
- **Binomio:** $(x + y)^n = \displaystyle\sum_{k=0}^{n} \binom{n}{k} x^k y^{n-k}$.

### Comprobar una fórmula por fuerza bruta

La fila "repartir objetos iguales" (*estrellas y barras*) se puede verificar contando a mano. ¿De cuántas formas se escribe $5 = a + b + c$ con $a, b, c \ge 0$?

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    const int n = 5;
    long long fuerza = 0;
    for (int a = 0; a <= n; a++)
        for (int b = 0; b <= n; b++)
            for (int c = 0; c <= n; c++)
                if (a + b + c == n) fuerza++;

    // fórmula: C(n + k - 1, k - 1) con k = 3 grupos, o sea C(7, 2)
    int N = n + 3 - 1, K = 3 - 1;
    long long formula = 1;
    for (int i = 1; i <= K; i++) formula = formula * (N - K + i) / i;

    cout << fuerza << " " << formula << "\n";
    return 0;
}
```

Imprime `21 21`: las dos formas coinciden. Este hábito (comprobar una fórmula con una fuerza bruta pequeña) es una de las mejores herramientas para no equivocarnos. Más técnicas de conteo, como el triángulo de Pascal y la inclusión-exclusión, en [Conteo básico](../ioi/nivel-2/conteo.md).

## 7. Aritmética entera

- **Divisibilidad:** $a \mid b$ significa que existe un entero $k$ con $b = ak$. Si $a \mid b$ y $a \mid c$, entonces $a \mid (b + c)$.
- **División euclidiana:** para $b > 0$, todo entero $a$ se escribe de forma **única** como $a = qb + r$ con $0 \le r < b$. Ese $r$ es $a \bmod b$.
- **Paridad:** par $\times$ cualquiera es par; impar $\times$ impar es impar. Los restos módulo 2 siguen estas reglas: $\text{par} + \text{par} = \text{par}$, $\text{impar} + \text{impar} = \text{par}$.
- **Congruencia:** $a \equiv b \pmod m$ significa $m \mid (a - b)$, o sea, que tienen el mismo resto. Se pueden sumar, restar y multiplicar congruencias: [Aritmética modular](../ioi/nivel-2/modular.md). La **división no**.
- **MCD:** el máximo común divisor, que se calcula con el algoritmo de Euclides: $\gcd(a, b) = \gcd(b, a \bmod b)$. Podemos ver [Divisibilidad, MCD y criba](../ioi/nivel-2/divisibilidad.md).

!!! warning "El `%` de C++ con números negativos"
    En C++, `-7 % 3` vale `-1`, no `2`. Si necesitamos el resto matemático (siempre entre $0$ y $m-1$), usemos `((a % m) + m) % m`.

## 8. Grafos y árboles: el vocabulario

Un **grafo** es un conjunto de **vértices** (o nodos) y un conjunto de **aristas** que unen pares de vértices.

- **Dirigido** si las aristas tienen sentido; **no dirigido** si no. **Con pesos** si cada arista tiene un costo.
- **Grado** de un vértice: cuántas aristas lo tocan. En uno dirigido se distingue grado de **entrada** y de **salida**.
- **Camino:** una sucesión de vértices donde cada par consecutivo está unido por una arista. **Ciclo:** un camino que vuelve a su inicio.
- **Conexo:** hay camino entre cualquier par de vértices. Si no, el grafo se parte en **componentes conexas**.
- **Árbol:** un grafo conexo **sin ciclos**. Con $n$ vértices tiene exactamente $n - 1$ aristas, y entre dos vértices hay **un único camino**.
- **Bipartito:** los vértices se pueden pintar con dos colores sin que ninguna arista una dos del mismo color. Equivale a no tener ciclos de longitud impar.
- **DAG:** grafo dirigido **sin ciclos** (*directed acyclic graph*). Son los que admiten [orden topológico](../ioi/nivel-2/orden-topologico.md).

**Lema del apretón de manos.** En todo grafo no dirigido, la suma de los grados es $2m$, donde $m$ es la cantidad de aristas.

*Demostración.* Cada arista aporta 1 al grado de cada uno de sus dos extremos, o sea 2 a la suma de grados. $\blacksquare$

Una consecuencia: **la cantidad de vértices de grado impar siempre es par**. Los algoritmos sobre grafos están en el [Nivel 2](../ioi/nivel-2/index.md) y el [Nivel 3](../ioi/nivel-3/index.md).

## 9. Probabilidad discreta, lo justo

Es un tema fuera de foco para la IOI, pero aparece en el ICPC y en los problemas de "valor esperado".

- Un **espacio muestral** $\Omega$ es el conjunto de resultados posibles, y un **evento** es un subconjunto de él. Si todos los resultados son **igualmente probables**:

$$P(E) = \frac{\lvert E \rvert}{\lvert \Omega \rvert}$$

- **Eventos independientes:** $P(A \cap B) = P(A) \cdot P(B)$.
- **Esperanza** (valor esperado): $E[X] = \displaystyle\sum_{x} x \cdot P(X = x)$. Para un dado, $E = \dfrac{1 + 2 + \dots + 6}{6} = 3.5$.
- **Linealidad de la esperanza:** $E[X + Y] = E[X] + E[Y]$, **aunque $X$ e $Y$ no sean independientes**. Es la herramienta más poderosa del tema.

**Ejemplo.** Se lanzan $n$ monedas justas. ¿Cuántas caras salen en promedio? Sea $X_i = 1$ si la moneda $i$ sale cara y $0$ si no, con $E[X_i] = \tfrac12$. Por linealidad,

$$E\!\left[\sum_{i=1}^{n} X_i\right] = \sum_{i=1}^{n} E[X_i] = \frac{n}{2}$$

sin necesidad de calcular la distribución completa.

## Ejercicios

???+ question "Ejercicio 1"
    Escriba la negación de "para todo $i$ de $1$ a $n$, $a_i > 0$" y exprésela en forma de `if`.

    ??? success "Respuesta"

        "Existe un $i$ con $a_i \le 0$". En código: `if (any_of(a.begin(), a.end(), [](int x) { return x <= 0; }))`.

???+ question "Ejercicio 2"
    ¿Cuántos subconjuntos de $\{1, \dots, 10\}$ tienen exactamente 3 elementos? ¿Y cuántos tienen tamaño par?

    ??? success "Respuesta"

        $\binom{10}{3} = 120$. Los de tamaño par son la mitad de los $2^{10} = 1024$, o sea $512$ (para todo $n \ge 1$ hay tantos subconjuntos de tamaño par como de tamaño impar).

???+ question "Ejercicio 3"
    Una relación sobre las personas de un grupo: "$a$ es amigo de $b$". ¿Es de equivalencia?

    ??? success "Respuesta"

        Suele ser reflexiva (tú eres tu propio amigo, por convención) y simétrica, pero **no transitiva**: el amigo de mi amigo no tiene por qué ser mi amigo. Por eso "ser amigo" no es de equivalencia, y en cambio "estar conectado por cadenas de amistades" sí lo es.

???+ question "Ejercicio 4"
    Calcule $\lceil 17 / 5 \rceil$ con enteros y compruébelo.

    ??? success "Respuesta"

        `(17 + 5 - 1) / 5 = 21 / 5 = 4`, y en efecto $17/5 = 3.4$ y su techo es $4$.

???+ question "Ejercicio 5"
    ¿Cuántas aristas tiene un grafo no dirigido de 6 vértices, todos de grado 3?

    ??? success "Respuesta"

        La suma de grados es $6 \cdot 3 = 18$, así que $m = 9$ por el lema del apretón de manos.

## Problemas

Aquí todavía no se necesita ningún tema de los niveles: los problemas son fáciles, de matemática y razonamiento, y los de "Para pensar" son teóricos, sin escribir código. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`).

| Hecho | Problema | Fuente | Dif. | Qué te enseña |
|:-:|---|---|--:|---|
| <input type="checkbox" disabled> | [Die Roll](https://codeforces.com/problemset/problem/9/A) | Codeforces 9A | 800 | una probabilidad como fracción irreducible: casos favorables entre casos posibles, y el máximo común divisor |
| <input type="checkbox" disabled> | [Add Odd or Subtract Even](https://codeforces.com/problemset/problem/1311/A) | Codeforces 1311A | 800 | razonamiento por paridad: separa casos según la diferencia entre a y b |
| <input type="checkbox" disabled> | [Divisibility Problem](https://codeforces.com/problemset/problem/1328/A) | Codeforces 1328A | 800 | división con techo: cuánto falta para llegar al siguiente múltiplo |
| <input type="checkbox" disabled> | [Odd Divisor](https://codeforces.com/problemset/problem/1475/A) | Codeforces 1475A | 900 | divisibilidad y la forma de un número como potencia de 2 por un impar |

**Para pensar**

- [ ] ¿cuántos enteros entre 1 y 1000 son divisibles por 3 o por 5? Resuélvelo con inclusión-exclusión.
- [ ] en un torneo donde cada equipo juega una vez contra todos los demás, ¿cuántos partidos hay con n equipos? Demuéstralo contando de dos formas distintas.
- [ ] demuestra que en cualquier grupo de 6 personas hay 3 que se conocen entre sí o 3 que no se conocen entre sí.
- [ ] demuestra con el lema del apretón de manos que en una fiesta el número de personas que saludaron a una cantidad impar de personas es par.
- [ ] ¿cuántas cadenas binarias de longitud n no tienen dos 1 seguidos? Encuentra la recurrencia y reconoce la sucesión.
- [ ] calcula el número esperado de elementos que quedan en su posición original al mezclar una permutación al azar (pista: linealidad de la esperanza).

## Errores comunes

- Confundir una implicación con su conversa.
- Negar mal una condición compuesta (olvidar De Morgan).
- Olvidar que la **división entera** redondea hacia cero, y que con números negativos `%` también se comporta distinto del resto matemático.
- Contar $\binom{n}{k}$ cuando importa el orden (o al revés).
- Confiar en que una relación es de equivalencia sin comprobar la **transitividad**.
