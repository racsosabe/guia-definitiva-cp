---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Empezar · Teoría"
silabo: "AL1, AL8"
---

# Análisis de complejidad: la teoría completa

!!! abstract "En una frase"
    Una forma precisa de decir "cuánto tarda" y "cuánta memoria usa" un algoritmo cuando la entrada crece, sin depender de la computadora ni del lenguaje.

## Qué cubre

- El modelo de costo y el tamaño de la entrada.
- La notación asintótica **completa**: $O$, $\Omega$, $\Theta$, $o$ y $\omega$, con definiciones y demostraciones.
- Mejor caso, peor caso y caso promedio.
- Cómo analizar bucles, anidamientos y recursión.
- Recurrencias y el **teorema maestro**.
- Análisis **amortizado**.
- Complejidad en memoria.
- Cómo estimar si una solución cabe en el tiempo, a partir de las restricciones.

!!! info "Cómo se relaciona con el resto de la guía"
    La página [Complejidad](../ioi/nivel-0/complejidad.md) del Nivel 0 es la versión **práctica**: estimar rápido si nuestro código entra en el límite de tiempo. Esta es la **teoría** que está detrás. Si algún paso nos pierde, repasemos [Matemática discreta básica](matematica-discreta.md) (sumas, logaritmos, funciones) y [Demostraciones](demostraciones.md) (inducción).

    Sobre el sílabo de la IOI: incluye la notación $O$, las clases de complejidad estándar, el compromiso tiempo-memoria, las mediciones empíricas y el análisis amortizado. Deja **fuera de foco** las notaciones $o$, $\Omega$, $\Theta$ y la distinción entre mejor, peor y promedio, y **excluye** resolver recurrencias. Aun así conviene conocerlas: aparecen en el ICPC, en libros de texto, y nos ayudan a razonar con precisión.

## 1. Qué medimos

Medir en segundos no sirve para comparar algoritmos: depende de la computadora, del compilador y de los datos. En su lugar, usamos el **modelo RAM**:

- Cada operación elemental cuesta **una unidad**: aritmética, comparación, asignación, acceso a una posición de un arreglo.
- Contamos cuántas unidades gasta el algoritmo en función del **tamaño de la entrada**, que llamamos $n$.

El modelo es una simplificación (una división no cuesta igual que una suma, y un acceso a memoria lejana es más lento que uno cercano), pero para comparar algoritmos funciona muy bien. Las constantes que ignora se vuelven a mirar al final, en la sección de estimación.

### ¿Qué es "el tamaño de la entrada"?

- Si la entrada es un **arreglo**, $n$ es la cantidad de elementos.
- Si la entrada es un **grafo**, se usan $n$ vértices y $m$ aristas: el costo se escribe en función de ambos, por ejemplo $O(n + m)$.
- Si la entrada es **un número** $N$, el tamaño real es la cantidad de **bits**, que es $\log_2 N$, no $N$.

Esto último tiene consecuencias. Por ejemplo, comprobar si $N$ es primo con división de prueba cuesta $O(\sqrt{N})$. Parece rápido, pero $\sqrt{N}$ es $2^{(\log_2 N)/2}$: **exponencial en el tamaño real** de la entrada. A estos algoritmos, cuyo costo es polinomial en el *valor* de un número pero no en su cantidad de bits, se les llama **pseudopolinomiales**. La mochila $O(nW)$ es el ejemplo clásico.

## 2. Notación asintótica

Queremos decir "crece como $n^2$" ignorando constantes y términos pequeños, porque para $n$ grande lo que manda es el término dominante.

!!! note "Definiciones"
    Sean $f$ y $g$ funciones de los enteros positivos a los reales positivos.

    - **$O$ (cota superior).** $f(n) = O(g(n))$ si existen $c > 0$ y $n_0$ tales que $f(n) \le c \cdot g(n)$ para todo $n \ge n_0$.
    - **$\Omega$ (cota inferior).** $f(n) = \Omega(g(n))$ si existen $c > 0$ y $n_0$ tales que $f(n) \ge c \cdot g(n)$ para todo $n \ge n_0$.
    - **$\Theta$ (cota ajustada).** $f(n) = \Theta(g(n))$ si $f(n) = O(g(n))$ **y** $f(n) = \Omega(g(n))$.
    - **$o$ (estrictamente menor).** $f(n) = o(g(n))$ si para **toda** constante $c > 0$ existe $n_0$ con $f(n) < c \cdot g(n)$ para todo $n \ge n_0$.
    - **$\omega$ (estrictamente mayor).** $f(n) = \omega(g(n))$ si $g(n) = o(f(n))$.

La lectura intuitiva es como comparar con $\le$, $\ge$, $=$, $<$ y $>$:

| Notación | Se lee como | Intuición |
|---|---|---|
| $f = O(g)$ | $f \lesssim g$ | $f$ no crece más rápido que $g$ |
| $f = \Omega(g)$ | $f \gtrsim g$ | $f$ no crece más lento que $g$ |
| $f = \Theta(g)$ | $f \approx g$ | $f$ y $g$ crecen igual (salvo constantes) |
| $f = o(g)$ | $f \ll g$ | $f$ crece **estrictamente** más lento |
| $f = \omega(g)$ | $f \gg g$ | $f$ crece **estrictamente** más rápido |

### Cómo demostrar una cota

**Ejemplo.** Demostremos que $3n^2 + 10n + 7 = O(n^2)$.

Para todo $n \ge 1$ se cumple $n \le n^2$ y $1 \le n^2$. Entonces

$$3n^2 + 10n + 7 \le 3n^2 + 10n^2 + 7n^2 = 20\,n^2$$

Con $c = 20$ y $n_0 = 1$ se cumple la definición. $\blacksquare$

**Ejemplo (una cota falsa).** $n^3 \ne O(n^2)$. Si lo fuera, existiría $c$ con $n^3 \le c\,n^2$ para $n$ grande, es decir $n \le c$ para todo $n \ge n_0$, lo cual es imposible porque $n$ crece sin límite. $\blacksquare$

### Criterio del límite

Una forma rápida de comparar es calcular el límite del cociente:

$$L = \lim_{n \to \infty} \frac{f(n)}{g(n)}$$

| Valor de $L$ | Conclusión |
|---|---|
| $L = 0$ | $f = o(g)$ (y por tanto $f = O(g)$) |
| $0 < L < \infty$ | $f = \Theta(g)$ |
| $L = \infty$ | $f = \omega(g)$ (y por tanto $f = \Omega(g)$) |

**Ejemplo.** Comparar $n \log n$ con $n^2$: el cociente es $\dfrac{\log n}{n} \to 0$, así que $n \log n = o(n^2)$.

### Propiedades que se usan todo el tiempo

- **Constantes:** $c \cdot f(n) = \Theta(f(n))$ para $c > 0$.
- **Suma:** $f(n) + g(n) = \Theta(\max(f, g))$. En una secuencia de pasos manda el más caro.
- **Producto:** si $f_1 = O(g_1)$ y $f_2 = O(g_2)$, entonces $f_1 f_2 = O(g_1 g_2)$. Sirve para bucles anidados.
- **Transitividad:** si $f = O(g)$ y $g = O(h)$, entonces $f = O(h)$.
- **Polinomios:** $a_k n^k + \dots + a_1 n + a_0 = \Theta(n^k)$ si $a_k > 0$. Manda el grado.
- **Logaritmos:** $\log_a n = \dfrac{\log_b n}{\log_b a} = \Theta(\log_b n)$. **La base no importa**, por eso se escribe solo $\log n$. Además $\log(n^k) = k \log n$.
- **Jerarquía:** para cualquier $\varepsilon > 0$ y $k > 0$, $\log^k n = o(n^{\varepsilon})$, $n^k = o(2^n)$ y $2^n = o(n!)$.

### Lo que **no** se puede simplificar

Las constantes **en el exponente** sí importan:

- $2^{n+1} = 2 \cdot 2^n = \Theta(2^n)$, porque sumar una constante en el exponente multiplica por una constante.
- $2^{2n} = 4^n \neq O(2^n)$, porque multiplicar el exponente por una constante cambia la base.

Y la base del logaritmo no importa, pero un logaritmo **dentro** de un exponente sí: $n^{\log n}$ crece mucho más que cualquier polinomio.

### Dos errores de lenguaje frecuentes

- El signo "$=$" es un abuso: $O(g)$ es un **conjunto** de funciones, y "$f = O(g)$" significa $f \in O(g)$. Por eso no tiene sentido escribir $O(n) = f(n)$ al revés.
- "El algoritmo es *al menos* $O(n^2)$" no significa nada, porque $O$ es una cota **superior**. Para decir "al menos" usamos $\Omega$.

### La escalera de crecimiento

$$1 \;\ll\; \log n \;\ll\; \sqrt{n} \;\ll\; n \;\ll\; n \log n \;\ll\; n^2 \;\ll\; n^3 \;\ll\; 2^n \;\ll\; n! \;\ll\; n^n$$

Para $n = 10^5$ y una computadora que hace unas $10^8$ operaciones simples por segundo:

| Complejidad | Operaciones | ¿Cabe en 1 segundo? |
|---|---|---|
| $\log n$ | $\approx 17$ | Sí |
| $\sqrt{n}$ | $\approx 316$ | Sí |
| $n$ | $10^5$ | Sí |
| $n \log n$ | $\approx 1.7 \times 10^6$ | Sí |
| $n \sqrt{n}$ | $\approx 3.2 \times 10^7$ | Sí |
| $n^2$ | $10^{10}$ | No (unos 100 s) |
| $n^3$ | $10^{15}$ | No |
| $2^n$ | $\approx 10^{30103}$ | Imposible |

## 3. Mejor caso, peor caso y caso promedio

Un mismo algoritmo puede tardar distinto según **qué** entrada reciba, no solo su tamaño.

**Ejemplo: búsqueda secuencial** de un valor en un arreglo de $n$ elementos.

- **Mejor caso:** está en la primera posición, $\Theta(1)$.
- **Peor caso:** está al final o no está, $\Theta(n)$.
- **Caso promedio:** si el valor está en una posición al azar, se revisan unos $n/2$ elementos, $\Theta(n)$.

En programación competitiva **analizamos el peor caso**, porque los casos de prueba los eligen personas que buscan romper nuestra solución. Un algoritmo que es rápido "en promedio" pero tiene un caso malo que el juez incluye, falla.

!!! example "Quicksort"
    *Quicksort* con pivote fijo tiene peor caso $\Theta(n^2)$ (por ejemplo, con el arreglo ya ordenado) y caso promedio $\Theta(n \log n)$. La función `sort` de C++ usa *introsort*, que cambia de estrategia cuando detecta que está yendo mal, y garantiza $O(n \log n)$ **en el peor caso**.

Cuando el algoritmo usa azar (*algoritmos aleatorizados*) se habla del costo **esperado**: el promedio sobre las elecciones al azar del propio algoritmo, no sobre la entrada.

## 4. Cómo analizar un código

### Reglas básicas

1. **Secuencia:** se suman los costos, y manda el mayor.
2. **Bucle:** (cantidad de iteraciones) $\times$ (costo de una iteración).
3. **Bucles anidados independientes:** se multiplican.
4. **Bucles anidados dependientes:** tenemos que sumar, no multiplicar.
5. **Llamada a una función:** se cuenta el costo de lo que hace por dentro.

### Patrones que aparecen siempre

| Código | Iteraciones | Complejidad |
|---|---|---|
| `for (i = 1; i <= n; i++)` | $n$ | $\Theta(n)$ |
| `for (i = 1; i <= n; i++) for (j = 1; j <= n; j++)` | $n^2$ | $\Theta(n^2)$ |
| `for (i = 1; i <= n; i++) for (j = 1; j <= i; j++)` | $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$ | $\Theta(n^2)$ |
| `for (i = 1; i <= n; i *= 2)` | $\lfloor \log_2 n \rfloor + 1$ | $\Theta(\log n)$ |
| `for (i = 1; i * i <= n; i++)` | $\lfloor \sqrt{n} \rfloor$ | $\Theta(\sqrt{n})$ |
| `for (i = 1; i <= n; i++) for (j = i; j <= n; j += i)` | $\displaystyle\sum_{i=1}^{n} \left\lfloor \frac{n}{i} \right\rfloor$ | $\Theta(n \log n)$ |

**La suma armónica.** El último patrón es la base de la criba y de muchos problemas de divisores. Para cada $i$, el bucle interno salta de $i$ en $i$, así que da $\lfloor n/i \rfloor$ pasos. La suma total es aproximadamente

$$n\left(1 + \frac12 + \frac13 + \dots + \frac1n\right) = n \cdot H_n \approx n \ln n$$

donde $H_n$ es el **número armónico**, que crece como $\ln n$. Por eso este patrón cuesta $\Theta(n \log n)$ y no $\Theta(n^2)$, aunque tenga dos bucles.

**Tres bucles dependientes.** Con `i`, luego `j < i` y luego `k < j`, el total es $\binom{n}{3} \approx \dfrac{n^3}{6}$, que es $\Theta(n^3)$: el $1/6$ es una constante.

### Ejemplo: contar las iteraciones

Este programa cuenta las iteraciones de cinco patrones para $n = 1000$ y las compara con la teoría.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    const int n = 1000;
    long long doble = 0, triangulo = 0, potencias = 0, armonica = 0, raiz = 0;

    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) doble++;                 // n * n

    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= i; j++) triangulo++;             // 1 + 2 + ... + n

    for (int i = 1; i <= n; i *= 2) potencias++;              // floor(log2 n) + 1

    for (int i = 1; i <= n; i++)
        for (int j = i; j <= n; j += i) armonica++;           // suma de floor(n / i)

    for (int i = 1; (long long)i * i <= n; i++) raiz++;       // floor(sqrt(n))

    cout << doble << " " << triangulo << " " << potencias << " " << armonica << " " << raiz << "\n";
    return 0;
}
```

Imprime `1000000 500500 10 7069 31`. Fijémonos en el cuarto número: $n \ln n \approx 6908$ y el valor real es $7069$, del mismo orden, mientras que $n^2 = 10^6$ está lejísimos.

### Costos escondidos

El análisis falla cuando una línea que parece barata cuesta mucho. Estos son los casos más comunes en C++:

| Operación | Costo real |
|---|---|
| `s = s + t` (strings) | $O(\lvert s \rvert + \lvert t \rvert)$: copia todo |
| `s += c` (strings) | $O(1)$ amortizado |
| `s.substr(i, k)` | $O(k)$ |
| `v.insert(v.begin(), x)` o `v.erase(v.begin())` | $O(n)$: desplaza todos los elementos |
| Pasar un `vector` o `string` **por valor** a una función | $O(\text{tamaño})$ por llamada |
| `v.push_back(x)` | $O(1)$ amortizado (ver la sección 6) |
| `set`, `map`: insertar, buscar, borrar | $O(\log n)$ |
| `v.size()`, `s.size()` | $O(1)$ |
| `sort` | $O(n \log n)$ |

!!! warning "El error clásico"
    Un bucle `for (int i = 0; i < n; i++) s = s + 'a';` parece lineal, pero cada paso copia la cadena entera: son $1 + 2 + \dots + n = \Theta(n^2)$ operaciones. Con `s += 'a'` sí es lineal.

## 5. Recurrencias y el teorema maestro

Para analizar un algoritmo recursivo escribimos una **recurrencia**: una ecuación que expresa el costo $T(n)$ en términos del costo de las llamadas más pequeñas.

### Recurrencias que debes reconocer

| Recurrencia | Resultado | Ejemplo |
|---|---|---|
| $T(n) = T(n-1) + O(1)$ | $\Theta(n)$ | Recorrer una lista recursivamente |
| $T(n) = T(n-1) + O(n)$ | $\Theta(n^2)$ | Ordenamiento por selección |
| $T(n) = T(n/2) + O(1)$ | $\Theta(\log n)$ | Búsqueda binaria |
| $T(n) = 2\,T(n/2) + O(n)$ | $\Theta(n \log n)$ | *Merge sort* |
| $T(n) = 2\,T(n-1) + O(1)$ | $\Theta(2^n)$ | Torres de Hanoi |
| $T(n) = T(n-1) + T(n-2) + O(1)$ | $\Theta(\varphi^n)$, con $\varphi = \dfrac{1+\sqrt{5}}{2} \approx 1.618$ | Fibonacci ingenuo |

### Método 1: expansión

Reemplazamos la recurrencia en sí misma hasta ver el patrón. Para $T(n) = T(n-1) + n$ con $T(0) = 0$:

$$T(n) = n + (n-1) + (n-2) + \dots + 1 = \frac{n(n+1)}{2} = \Theta(n^2)$$

### Método 2: árbol de recursión

Dibujamos cada llamada con su costo y sumamos **por niveles**. Para $T(n) = 2\,T(n/2) + n$:

| Nivel | Cantidad de subproblemas | Tamaño de cada uno | Costo del nivel |
|---|---|---|---|
| 0 | 1 | $n$ | $n$ |
| 1 | 2 | $n/2$ | $n$ |
| 2 | 4 | $n/4$ | $n$ |
| $\vdots$ | $\vdots$ | $\vdots$ | $\vdots$ |
| $\log_2 n$ | $n$ | 1 | $n$ |

Hay $\log_2 n + 1$ niveles y cada uno cuesta $n$, así que el total es $\Theta(n \log n)$.

### Método 3: el teorema maestro

Sirve para recurrencias de la forma "dividimos en $a$ subproblemas de tamaño $n/b$ y combinamos en tiempo $n^d$".

!!! note "Teorema maestro (versión simple)"
    Si $T(n) = a\,T(n/b) + \Theta(n^d)$, con $a \ge 1$, $b > 1$ y $d \ge 0$, entonces

    $$
    T(n) =
    \begin{cases}
    \Theta(n^d) & \text{si } d > \log_b a \\
    \Theta(n^d \log n) & \text{si } d = \log_b a \\
    \Theta(n^{\log_b a}) & \text{si } d < \log_b a
    \end{cases}
    $$

**Por qué funciona.** En el nivel $k$ del árbol hay $a^k$ subproblemas de tamaño $n/b^k$, y el costo del nivel es

$$a^k \left(\frac{n}{b^k}\right)^d = n^d \left(\frac{a}{b^d}\right)^k$$

Es una **suma geométrica** de razón $a / b^d$:

- Si la razón es **menor que 1**, los costos bajan al ir hacia las hojas y manda la **raíz**: $\Theta(n^d)$.
- Si la razón es **igual a 1**, todos los niveles cuestan lo mismo: hay $\log n$ niveles, $\Theta(n^d \log n)$.
- Si la razón es **mayor que 1**, los costos suben y mandan las **hojas**: hay $a^{\log_b n} = n^{\log_b a}$ de ellas.

| Algoritmo | $a$ | $b$ | $d$ | $\log_b a$ | Resultado |
|---|---|---|---|---|---|
| Búsqueda binaria | 1 | 2 | 0 | 0 | $\Theta(\log n)$ |
| *Merge sort* | 2 | 2 | 1 | 1 | $\Theta(n \log n)$ |
| *Quickselect* (caso promedio) | 1 | 2 | 1 | 0 | $\Theta(n)$ |
| Multiplicación de Karatsuba | 3 | 2 | 1 | $\approx 1.585$ | $\Theta(n^{1.585})$ |
| Multiplicación ingenua por bloques | 4 | 2 | 1 | 2 | $\Theta(n^2)$ |

!!! warning "Cuándo no aplica"
    El teorema exige subproblemas **del mismo tamaño**. Para $T(n) = T(n/3) + T(2n/3) + n$ tenemos que usar el árbol de recursión: cada nivel cuesta a lo sumo $n$ y hay unos $\log_{3/2} n$ niveles, así que es $O(n \log n)$.

## 6. Análisis amortizado

A veces una operación individual puede ser cara, pero **no puede serlo muchas veces seguidas**. El análisis amortizado mide el costo **promedio por operación sobre una secuencia entera**, en el peor caso. No hay azar: es una garantía sobre el total.

### Ejemplo 1: `push_back` de un `vector`

Cuando el vector se llena, reserva el doble de espacio y copia todo. Esa operación cuesta $O(n)$, pero ocurre pocas veces. Si el arreglo parte con capacidad 1, se copia al tener $1, 2, 4, 8, \dots$ elementos, así que tras $n$ inserciones el total de copias es

$$1 + 2 + 4 + \dots + 2^{\lfloor \log_2 n \rfloor} \le 2n$$

El trabajo total es $n$ escrituras más a lo sumo $2n$ copias, es decir $O(n)$, y por tanto **$O(1)$ amortizado** por inserción. Podemos comprobarlo:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    const int n = 1'000'000;
    int capacidad = 1, tam = 0;
    int *dato = new int[capacidad];
    long long copias = 0;                       // elementos copiados al agrandar

    for (int x = 0; x < n; x++) {
        if (tam == capacidad) {                 // lleno: duplicar
            int *nuevo = new int[2 * capacidad];
            copy(dato, dato + tam, nuevo);
            copias += tam;
            delete[] dato;
            dato = nuevo;
            capacidad *= 2;
        }
        dato[tam++] = x;
    }
    delete[] dato;

    cout << "inserciones: " << n << "\n";
    cout << "copias por crecimiento: " << copias << "\n";
    cout << "trabajo por insercion: " << fixed << setprecision(2) << (double)(n + copias) / n << "\n";
    return 0;
}
```

Imprime `1048575` copias y un trabajo de `2.05` unidades por inserción: una constante, sin importar $n$.

### Ejemplo 2: la pila monótona y los dos punteros

En la [pila monótona](../ioi/nivel-1/pilas-colas-heaps.md) hay un `while` dentro de un `for`, y el `while` puede sacar muchos elementos de golpe. Pero cada elemento entra **una vez** y sale **a lo sumo una vez**, así que en total hay a lo sumo $2n$ operaciones: $O(n)$. Lo mismo ocurre con [dos punteros](../ioi/nivel-1/dos-punteros.md): ambos índices solo avanzan, y cada uno recorre a lo sumo $n$ posiciones.

### Ejemplo 3: contador binario

Incrementar un contador de bits cambia, en un incremento malo, todos los bits (de `0111` a `1000`). Pero el bit número $i$ cambia solo una vez cada $2^i$ incrementos. En $n$ incrementos, el total de cambios es

$$\sum_{i \ge 0} \left\lfloor \frac{n}{2^i} \right\rfloor \le 2n$$

así que cada incremento cuesta $O(1)$ amortizado.

### Método del potencial

Es la forma general. Se define una **función de potencial** $\Phi$, que mide "cuánto trabajo pendiente se ha acumulado" en la estructura, con $\Phi \ge 0$ y $\Phi = 0$ al inicio. El costo amortizado de una operación es

$$\hat{c} = c + \Phi_{\text{después}} - \Phi_{\text{antes}}$$

Sumando sobre toda la secuencia, los potenciales se cancelan y el costo real total es a lo sumo el amortizado total. En la pila monótona tomamos $\Phi$ como el tamaño de la pila: insertar sube $\Phi$ en 1 y un `pop` lo baja en 1, así que el `while` "se paga solo" con lo acumulado antes.

!!! warning "Amortizado no es lo mismo que promedio"
    - **Promedio** supone que las entradas son aleatorias. **Amortizado** no supone nada: es un peor caso sobre secuencias de operaciones.
    - Una operación **sola** puede seguir costando $O(n)$. Lo que se garantiza es el total.
    - Las garantías amortizadas **se rompen** si puedes deshacer operaciones (*rollback*) o volver a una versión anterior de la estructura, porque puedes repetir la operación cara una y otra vez.

## 7. Complejidad en memoria

También analizamos cuánta memoria usa el algoritmo, en función de $n$.

- Un `int` ocupa 4 bytes y un `long long` 8. Un arreglo de $10^6$ enteros son unos 4 MB.
- El límite habitual es 256 MB: caben unos $6 \times 10^7$ `int`, pero **una tabla de $5000 \times 5000$ de `int` ocupa 100 MB**, y una de `long long`, 200 MB.
- La **pila de recursión también cuenta**: una DFS sobre una cadena de $n$ nodos usa $O(n)$ de pila, y puede desbordarla antes de agotar la memoria.
- **Compromiso tiempo-memoria:** muchas veces se gasta memoria para ahorrar tiempo. Las [sumas de prefijos](../ioi/nivel-1/prefijos.md) usan $O(n)$ de memoria extra para responder cada suma en $O(1)$. Al revés, en la DP se pueden guardar solo las dos últimas filas de la tabla para bajar de $O(nm)$ a $O(m)$ de memoria.

## 8. Estimar con las restricciones

La habilidad más útil es mirar el límite de $n$ del enunciado y deducir qué complejidad se espera.

Una computadora de juez hace del orden de $10^8$ operaciones simples por segundo. Con un límite de 1 a 2 segundos, la meta es un máximo de unas $10^8$ a $2 \times 10^8$ operaciones.

| Límite de $n$ | Complejidad que suele hacer falta | Ejemplos |
|---|---|---|
| $n \le 10$ | $O(n!)$ o $O(n^6)$ | Permutaciones, fuerza bruta |
| $n \le 20$ | $O(2^n \cdot n)$ | Subconjuntos, [DP con máscaras](../ioi/nivel-3/dp-bitmask.md) |
| $n \le 500$ | $O(n^3)$ | Floyd-Warshall |
| $n \le 5000$ | $O(n^2)$ | DP de dos dimensiones, LCS |
| $n \le 2 \times 10^5$ | $O(n \log n)$ | Ordenar, [*segment tree*](../ioi/nivel-3/segment-tree.md), Dijkstra |
| $n \le 10^6$ a $10^7$ | $O(n)$, o $O(n \log n)$ con constante pequeña | Criba, prefijos, dos punteros |
| $n$ hasta $10^{18}$ | $O(\log n)$ o $O(\sqrt{n})$ | Potencia rápida, divisores |

**Ejemplo.** Con $n = 2 \times 10^5$, una solución $O(n^2)$ hace $4 \times 10^{10}$ operaciones, que son unos 400 segundos. Una $O(n \log n)$ hace unas $3.5 \times 10^6$: tres órdenes de magnitud menos. El enunciado ya nos dijo que hay que buscar otra idea.

### ¿Pasará el límite de tiempo? Una regla a simple vista

Antes de programar, contemos las operaciones del **peor caso** con las constantes a la vista, y comparémoslas con el presupuesto del límite de tiempo. Para un límite de **1 segundo** en C++:

| Operaciones estimadas | Veredicto | Qué hacer |
|---|---|---|
| hasta $10^7$ | Pasa casi seguro | Programa sin miedo |
| $10^7$ a $10^8$ | Pasa casi siempre | Cuida solo lo evidente (la lectura de datos, copias) |
| $10^8$ a $5 \times 10^8$ | **Zona gris** | Depende de la constante y de la memoria: escribe el código limpio y cruza los dedos |
| más de $10^9$ | Casi seguro TLE | Busca otra idea antes de escribir una línea |

Cómo usarla:

1. **Escala con el límite.** Con 2 segundos el presupuesto se duplica; con 0.5 s se reduce a la mitad. Un enunciado con límite generoso suele avisar que la solución esperada es más pesada.
2. **No todas las operaciones cuestan lo mismo.** Una suma, una comparación o un acceso secuencial a un arreglo cuentan como 1. Una división o un módulo cuenta como varias. Un acceso a un arreglo enorme en posiciones al azar, o una operación de `set` o `map`, puede equivaler a decenas de operaciones simples. Si tu bucle hace eso en cada paso, el presupuesto de $10^8$ baja a $10^7$ o menos.
3. **Suma sobre todos los casos de prueba.** Si el enunciado trae $t$ casos, lo que cuenta es el total: busca una frase como "la suma de $n$ no pasa de $2 \times 10^5$". Sin ella, multiplica por $t$.
4. **Pregúntate por el peor caso, no por el típico.** Los jueces incluyen entradas que fuerzan el máximo: arreglos ya ordenados, todos los valores iguales, un árbol que es una cadena.
5. **El lenguaje importa.** Python suele ser decenas de veces más lento que C++ en bucles; con él, $10^7$ operaciones simples ya es mucho. Es una razón más para que la guía use C++.

**Tres ejemplos a ojo** (límite de 1 segundo):

- $n = 2 \times 10^5$ y una solución $O(n \sqrt{n})$: $2 \times 10^5 \cdot 447 \approx 9 \times 10^7$. **Pasa**, con constantes pequeñas.
- $n = 2 \times 10^5$, $q = 2 \times 10^5$ consultas con un *segment tree*: $q \log n \approx 3.5 \times 10^6$ pasos del árbol, cada uno con varias operaciones. **Pasa** con holgura.
- $n = 5000$ y una solución $O(n^2)$ de DP: $2.5 \times 10^7$. **Pasa**. Con $n = 10^5$ serían $10^{10}$: **no**.

!!! warning "Esto es una estimación, no una garantía"
    Los números son órdenes de magnitud: el juez, el compilador y tu código cambian el resultado. Si estás en la zona gris, lo más útil es medir con un caso de tamaño máximo (ver más abajo) y, si dudas, buscar una solución más rápida. Y si ya sabes que pasa por mucho, no pierdas tiempo optimizando.

### Las constantes sí importan (un poco)

La notación $O$ las oculta, pero son reales:

- Un *segment tree* hace unas $4$ a $10$ operaciones por nivel; $n \log n$ con $n = 2 \times 10^5$ puede ser $10^7$ a $10^8$ en la práctica.
- Un recorrido que salta por la memoria (por ejemplo, un arreglo 2D recorrido por columnas) puede ser varias veces más lento que uno secuencial, aunque tenga la misma complejidad.
- `cin` sin `sync_with_stdio(false)` puede costar más que todo tu algoritmo (ver [Entrada y salida](../ioi/nivel-0/entrada-salida.md)).

### Medir empíricamente

Cuando dudamos, midamos. Si al duplicar $n$ el tiempo se **duplica**, el costo es lineal; si se **cuadruplica**, cuadrático; si se multiplica por algo ligeramente mayor que 2, es $n \log n$. Este programa ordena arreglos aleatorios y muestra cuánto crece el tiempo:

```cpp
#include <bits/stdc++.h>
using namespace std;
using reloj = chrono::steady_clock;

double medir(int n) {
    mt19937 rng(12345);
    vector<int> a(n);
    for (int &x : a) x = rng();
    auto t0 = reloj::now();
    sort(a.begin(), a.end());
    auto t1 = reloj::now();
    return chrono::duration<double, milli>(t1 - t0).count();
}

int main() {
    double anterior = 0;
    for (int n = 100000; n <= 1600000; n *= 2) {
        double ms = medir(n);
        cout << "n = " << n << "  tiempo = " << fixed << setprecision(1) << ms << " ms";
        if (anterior > 0) cout << "  (x" << setprecision(2) << ms / anterior << ")";
        cout << "\n";
        anterior = ms;
    }
    return 0;
}
```

Veremos factores cercanos a $2.1$ en cada fila: la firma de $n \log n$. Los tiempos exactos dependen de tu computadora; el factor no.

## 9. Más allá: lo polinomial y lo exponencial

Se dice que un algoritmo es **polinomial** si su costo es $O(n^k)$ para alguna constante $k$, y **exponencial** si es del estilo $2^n$. La diferencia práctica es enorme: duplicar $n$ multiplica un costo polinomial por una constante, pero **eleva al cuadrado** uno exponencial.

Para muchos problemas conocidos (como el viajante o la mochila sin restricciones de tamaño) no se conoce ningún algoritmo polinomial. Esa es la familia de los problemas **NP-difíciles**. El sílabo de la IOI **excluye** la teoría de P y NP, pero la intuición sirve: **si $n \le 20$ en un enunciado, lo esperado es una solución exponencial**, y si $n$ es grande es que existe una solución polinomial.

## Ejercicios

Calculemos la complejidad en función de $n$ **antes** de abrir la respuesta.

???+ question "Ejercicio 1"
    ```cpp
    for (int i = 0; i < n; i++)
        for (int j = 0; j < 100; j++) x++;
    ```

    ??? success "Respuesta"

        $\Theta(100\,n) = \Theta(n)$. El bucle interno tiene un número **fijo** de iteraciones, que es una constante.

???+ question "Ejercicio 2"
    ```cpp
    for (int i = 1; i <= n; i *= 3)
        for (int j = 0; j < n; j++) x++;
    ```

    ??? success "Respuesta"

        El bucle externo da $\lfloor \log_3 n \rfloor + 1$ iteraciones, y el interno $n$. Total $\Theta(n \log n)$ (la base del logaritmo no importa).

???+ question "Ejercicio 3"
    ```cpp
    for (int i = 1; i <= n; i++)
        for (int j = 1; j * j <= i; j++) x++;
    ```

    ??? success "Respuesta"

        Para cada $i$ el interno hace $\lfloor \sqrt{i} \rfloor$ iteraciones. La suma $\sum_{i=1}^{n} \sqrt{i}$ es aproximadamente $\frac{2}{3} n^{3/2}$, así que el total es $\Theta(n \sqrt{n})$.

???+ question "Ejercicio 4"
    Resuelva $T(n) = 2\,T(n/2) + n^2$ con el teorema maestro.

    ??? success "Respuesta"

        $a = 2$, $b = 2$, $d = 2$, y $\log_b a = 1 < d$. Manda la raíz: $T(n) = \Theta(n^2)$.

???+ question "Ejercicio 5"
    ¿Es cierto que $2^{n+1} = O(2^n)$? ¿Y que $2^{2n} = O(2^n)$?

    ??? success "Respuesta"

        La primera sí: $2^{n+1} = 2 \cdot 2^n$ y basta tomar $c = 2$. La segunda no: $2^{2n} / 2^n = 2^n$ crece sin límite, así que ninguna constante $c$ sirve.

???+ question "Ejercicio 6"
    ```cpp
    string s;
    for (int i = 0; i < n; i++) s = s + 'a';
    ```

    ??? success "Respuesta"

        Cada `s + 'a'` crea una cadena nueva copiando la anterior: $1 + 2 + \dots + n = \Theta(n^2)$. Con `s += 'a'` serían $\Theta(n)$ en total, por el análisis amortizado.

???+ question "Ejercicio 7"
    Un algoritmo hace $n$ operaciones. En cada paso $k$ que es potencia de 2 cuesta $k$, y en los demás cuesta 1. ¿Cuál es el costo amortizado por operación?

    ??? success "Respuesta"

        El total es $n + (1 + 2 + 4 + \dots) \le n + 2n = 3n$, así que el costo amortizado es $O(1)$. Es el mismo argumento que el de `push_back`.

???+ question "Ejercicio 8"
    Un problema tiene $n \le 3 \times 10^5$, límite de 1 segundo, y se te ocurre una solución $O(n \sqrt{n})$ y otra $O(n \log n)$. ¿Cuál escribes primero y por qué?

    ??? success "Respuesta"

        La de $O(n \log n)$ hace unos $5 \times 10^6$ pasos. La de $O(n \sqrt{n})$ hace $3 \times 10^5 \cdot 548 \approx 1.6 \times 10^8$, que cae en la **zona gris**. Si la de $n \log n$ no es mucho más difícil de escribir, empieza por ella: te da holgura. Si es mucho más difícil, la de $n \sqrt{n}$ puede pasar con una constante pequeña, pero es la que tendrás que cruzar los dedos.

## Problemas

Aquí todavía no se necesita ningún tema de los niveles: los problemas son fáciles, de matemática y razonamiento, y los de "Para pensar" son teóricos, sin escribir código. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`).

| Hecho | Problema | Fuente | Dif. | Qué te enseña |
|:-:|---|---|--:|---|
| <input type="checkbox" disabled> | [Elephant](https://codeforces.com/problemset/problem/617/A) | Codeforces 617A | 800 | con x hasta 10^6 un bucle funciona, pero una división lo resuelve en un paso |
| <input type="checkbox" disabled> | [Domino piling](https://codeforces.com/problemset/problem/50/A) | Codeforces 50A | 800 | el tablero es chico, pero busca la fórmula en vez de simular |
| <input type="checkbox" disabled> | [Theatre Square](https://codeforces.com/problemset/problem/1/A) | Codeforces 1A | 1000 | n, m y a llegan a 10^9: recorrer las losas una por una es demasiado lento; hace falta una fórmula |
| <input type="checkbox" disabled> | [Candies and Two Sisters](https://codeforces.com/problemset/problem/1335/A) | Codeforces 1335A | 800 | n llega a 2·10^9: probar todas las parejas no cabe en el tiempo |
| <input type="checkbox" disabled> | [Weird Algorithm](https://cses.fi/problemset/task/1068) | CSES | n/d | una simulación sencilla; cuenta cuántos pasos puede hacer y ten cuidado con el tamaño de los valores |
| <input type="checkbox" disabled> | [Missing Number](https://cses.fi/problemset/task/1083) | CSES | n/d | n llega a 2·10^5: compararlo todo con todo es cuadrático; piensa en la suma 1 + 2 + … + n |

**Para pensar**

- [ ] ordena de menor a mayor crecimiento: (log n)², n·log n, n², n^(log n), 2^(√n), 3^n. Justifica cada comparación.
- [ ] demuestra que log(n!) = Θ(n·log n). Pista: los n/2 factores más grandes de n! valen al menos n/2.
- [ ] demuestra que cualquier algoritmo que encuentre el máximo de n números distintos solo comparándolos de dos en dos necesita al menos n − 1 comparaciones.
- [ ] un contador binario empieza en 0 y se incrementa n veces. Demuestra que el total de bits que cambian es menor que 2n; es decir, que cada incremento cuesta O(1) amortizado.
- [ ] un algoritmo O(n²) tarda 2 segundos con n = 1000. Estima cuánto tardará con n = 5000 y con n = 10^5, y escribe qué supones para hacer la estimación.
- [ ] demuestra que si f = O(g) y g = O(h), entonces f = O(h).
- [ ] tienes 1000 monedas, una es más liviana que las demás, y una balanza de dos platillos. Demuestra que 7 pesadas bastan y que 6 no alcanzan.

## Errores comunes

- Contar $\Theta(n^2)$ para un doble bucle cuyo interno depende de $i$ **de forma armónica** (da $n \log n$).
- Olvidar los costos escondidos: `substr`, copiar un `vector`, sumar cadenas.
- Analizar solo el caso promedio, o solo un caso de prueba cómodo.
- Mezclar $n$ (cantidad de elementos) con el **valor** de un número cuando el costo depende de uno de ellos.
- Creer que una constante pequeña no importa: $10^9$ operaciones "simples" ya pueden pasar de un segundo.

## Para seguir leyendo

- *Competitive Programmer's Handbook*, capítulo 2 (complejidad): [cses.fi/book/book.pdf](https://cses.fi/book/book.pdf), gratis.
- *Introduction to Algorithms* (Cormen, Leiserson, Rivest y Stein), capítulos 3 y 4: la referencia clásica sobre notación asintótica y recurrencias.
