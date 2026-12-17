---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Empezar · Teoría"
silabo: "DS3, AL1, SE10"
---

# Demostraciones

!!! abstract "En una frase"
    Una demostración es un argumento que convence de que algo es verdadero **siempre**, no solo en los ejemplos que probamos. En programación competitiva nos sirve para saber que nuestro algoritmo es correcto antes de escribirlo.

## Qué cubre

- Por qué una prueba con ejemplos no demuestra nada.
- Las técnicas básicas: directa, por casos, contrapositiva, contradicción, contraejemplo, palomar.
- **Inducción**: simple, fuerte y estructural.
- Cómo demostrar que un **algoritmo es correcto**: invariantes de bucle, argumento de intercambio para algoritmos voraces y terminación.
- Cómo escribir una demostración, y los errores más comunes.

!!! info "Antes de empezar"
    Esta página usa el vocabulario de [Matemática discreta básica](matematica-discreta.md): implicación, contrapositiva, cuantificadores, funciones. Si alguno te suena raro, empecemos por ahí. Para el análisis de algoritmos, el teorema maestro y el análisis amortizado, podemos ver [Análisis de complejidad](analisis-complejidad.md).

## 1. Para qué sirve demostrar

- **Saber que un algoritmo voraz funciona.** El error más caro en un concurso es escribir un voraz que parece correcto y falla en un caso. Una demostración de dos líneas lo evita.
- **Encontrar el invariante** de un bucle o de una estructura de datos, que es lo que hace que el código sea correcto y que nos dice dónde buscar cuando no lo es.
- **Entender por qué** una fórmula o una técnica funciona, en vez de memorizarla. Eso nos permite adaptarla cuando el enunciado cambia un detalle.
- **Descartar ideas falsas** rápido, con un contraejemplo.

## 2. Un ejemplo no es una demostración

Un **teorema** es una afirmación que se demuestra, y se escribe como "si [hipótesis], entonces [conclusión]". Demostrarla es dar una cadena de pasos válidos, desde la hipótesis hasta la conclusión, donde cada paso se apoya en definiciones, en resultados ya demostrados o en el paso anterior. El símbolo $\blacksquare$ marca el final.

Probar con muchos casos **no** es una demostración. El polinomio de Euler lo muestra:

$$n^2 + n + 41$$

Da un número primo para $n = 0, 1, 2, \dots$, y parece funcionar siempre. Este programa busca el primer $n$ donde falla:

```cpp
#include <bits/stdc++.h>
using namespace std;

bool esPrimo(long long x) {
    if (x < 2) return false;
    for (long long d = 2; d * d <= x; d++)
        if (x % d == 0) return false;
    return true;
}

int main() {
    for (long long n = 0; ; n++) {
        long long v = n * n + n + 41;
        if (!esPrimo(v)) {
            cout << n << " " << v << "\n";
            break;
        }
    }
    return 0;
}
```

Imprime `40 1681`: la fórmula acierta 40 veces seguidas y falla en la 41, porque $40^2 + 40 + 41 = 41^2$. Si hubiéramos "comprobado" hasta $n = 39$, habríamos creído que era cierta.

!!! tip "Comprobar sí sirve, pero para refutar"
    Un programa que prueba muchos casos (un *stress test*) no demuestra que nuestra solución es correcta, pero **un solo fallo sí demuestra que es incorrecta**. Usémoslo para encontrar errores, y las demostraciones para estar seguros.

## 3. Técnicas básicas

### Demostración directa

Se parte de la hipótesis y se llega a la conclusión con pasos lógicos.

**Teorema.** Si $n$ es impar, entonces $n^2$ es impar.

*Demostración.* Como $n$ es impar, $n = 2k + 1$ para algún entero $k$. Entonces

$$n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$$

que tiene la forma $2m + 1$, es decir, es impar. $\blacksquare$

Esto es lo que hay detrás de "las paridades se pueden calcular con restos": todo se reduce a escribir los números en la forma $2k$ o $2k + 1$.

### Por casos

Se divide el problema en casos que cubran **todas** las posibilidades y se prueba cada uno.

**Teorema.** Para todo entero $n$, el producto $n(n+1)$ es par.

*Demostración.* Si $n$ es par, $n = 2k$ y $n(n+1) = 2k(n+1)$ es par. Si $n$ es impar, $n + 1$ es par, $n + 1 = 2k$, y $n(n+1) = 2kn$ es par. $\blacksquare$

El error típico es olvidar un caso, así que comprobemos que los casos cubren todo.

### Por contrapositiva

Como $p \to q$ y $\lnot q \to \lnot p$ son equivalentes, a veces es más fácil demostrar la segunda.

**Teorema.** Si $n^2$ es par, entonces $n$ es par.

*Demostración.* Demostramos la contrapositiva: si $n$ es impar, entonces $n^2$ es impar. Eso es justo lo que se demostró en el primer teorema. $\blacksquare$

### Por contradicción

Se supone que la conclusión es **falsa** y se llega a algo imposible. Entonces la suposición no puede ser cierta.

**Teorema.** Existen infinitos números primos.

*Demostración.* Supongamos que hay finitos: $p_1, p_2, \dots, p_k$. Sea

$$N = p_1 \cdot p_2 \cdots p_k + 1$$

Todo entero mayor que 1 tiene algún divisor primo, así que $N$ tiene un primo $p_i$ que lo divide. Pero $p_i$ también divide al producto $p_1 \cdots p_k$, y por tanto divide a la diferencia $N - p_1 \cdots p_k = 1$, lo cual es imposible. Contradicción: no puede haber finitos primos. $\blacksquare$

Notemos que **no** dijimos que $N$ fuera primo, solo que tiene un divisor primo que no está en la lista.

### Contraejemplo

Para refutar un "para todo" basta **un** caso donde falle.

**Afirmación:** "si $a^2 \equiv b^2 \pmod m$, entonces $a \equiv b \pmod m$". **Falsa:** con $m = 8$, $a = 1$ y $b = 3$ se tiene $1 \equiv 9 \pmod 8$, pero $1 \not\equiv 3 \pmod 8$.

Los contraejemplos son nuestra mejor herramienta para descartar un algoritmo voraz.

### Principio del palomar

!!! note "Principio del palomar"
    Si se reparten más de $k$ objetos en $k$ cajas, alguna caja recibe **al menos dos** objetos. En general, si se reparten $n$ objetos en $k$ cajas, alguna caja recibe al menos $\lceil n / k \rceil$.

Es simple y sirve para demostrar que algo **existe** sin construirlo.

**Teorema.** Dados $n$ enteros $a_1, \dots, a_n$, siempre hay un bloque **consecutivo** no vacío cuya suma es divisible por $n$.

*Demostración.* Sean las sumas de prefijos $P_0 = 0$ y $P_i = a_1 + \dots + a_i$. Son $n + 1$ valores. Sus restos módulo $n$ solo pueden tomar $n$ valores distintos ($0, 1, \dots, n-1$), así que, por el palomar, dos prefijos $P_i$ y $P_j$ con $i < j$ tienen el mismo resto. Entonces $P_j - P_i = a_{i+1} + \dots + a_j$ es divisible por $n$. $\blacksquare$

La demostración es un algoritmo: guardamos el primer índice en que apareció cada resto, y en cuanto se repita uno, tenemos el bloque.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    vector<int> visto(n, -1);        // visto[r] = primer prefijo cuyo resto es r
    visto[0] = 0;                    // el prefijo vacío tiene resto 0
    int suma = 0;
    for (int i = 1; i <= n; i++) {
        suma = ((suma + a[i - 1]) % n + n) % n;
        if (visto[suma] != -1) {     // resto repetido: el bloque (visto[suma], i] suma 0 mod n
            cout << visto[suma] + 1 << " " << i << "\n";
            return 0;
        }
        visto[suma] = i;
    }
    return 0;
}
```

Con `5` y `1 2 3 4 5` imprime `2 3`: los números $2 + 3 = 5$ suman un múltiplo de 5. El programa **siempre** encuentra respuesta, por el palomar; el `return 0` del final nunca se alcanza.

## 4. Inducción

La inducción demuestra que algo vale para **todos** los enteros $n \ge n_0$. Es como una fila de fichas de dominó: si la primera cae y cada una hace caer a la siguiente, caen todas.

!!! note "Plantilla de inducción"
    Para demostrar $P(n)$ para todo $n \ge n_0$:

    1. **Caso base.** Demostrar $P(n_0)$.
    2. **Hipótesis inductiva.** Suponer que $P(k)$ es cierta para un $k \ge n_0$ cualquiera.
    3. **Paso inductivo.** Demostrar $P(k+1)$ usando la hipótesis.

    Concluir que $P(n)$ vale para todo $n \ge n_0$.

**Teorema.** Para todo $n \ge 1$, $\displaystyle\sum_{i=1}^{n} i = \dfrac{n(n+1)}{2}$.

*Demostración.* **Base:** para $n = 1$, la suma es $1$ y la fórmula da $\frac{1 \cdot 2}{2} = 1$. **Paso:** supongamos que vale para $k$, es decir $\sum_{i=1}^{k} i = \frac{k(k+1)}{2}$. Entonces

$$\sum_{i=1}^{k+1} i = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$$

que es la fórmula para $k + 1$. $\blacksquare$

**Teorema.** Para todo $n \ge 0$, $\displaystyle\sum_{i=0}^{n-1} 2^i = 2^n - 1$.

*Demostración.* **Base:** para $n = 0$ la suma es vacía y vale $0 = 2^0 - 1$. **Paso:** si $\sum_{i=0}^{k-1} 2^i = 2^k - 1$, entonces $\sum_{i=0}^{k} 2^i = 2^k - 1 + 2^k = 2^{k+1} - 1$. $\blacksquare$

Este es el resultado que usa el [análisis de `push_back`](analisis-complejidad.md) y el costo de las Torres de Hanoi.

### Inducción fuerte

En el paso inductivo se supone que $P$ vale **para todos los valores anteriores** (de $n_0$ hasta $k$), no solo para $k$. Se necesita cuando $P(k+1)$ depende de varios casos anteriores, no solo del inmediato.

**Teorema.** Todo monto $n \ge 8$ se puede pagar usando solo monedas de 3 y de 5.

*Demostración.* **Bases:** $8 = 3 + 5$, $9 = 3 + 3 + 3$ y $10 = 5 + 5$. **Paso:** sea $n \ge 11$ y supongamos que todos los montos de 8 a $n - 1$ se pueden pagar. Como $n - 3 \ge 8$, el monto $n - 3$ se puede pagar, y agregando una moneda de 3 se paga $n$. $\blacksquare$

Se necesitaron **tres** casos base porque el paso "retrocede 3". Es un error común poner muy pocos casos base.

### Inducción estructural: los árboles

Se puede hacer inducción sobre el **tamaño** de una estructura.

**Teorema.** Un árbol con $n$ vértices tiene exactamente $n - 1$ aristas.

*Demostración.* Usamos que todo árbol con al menos 2 vértices tiene una **hoja** (un vértice de grado 1): si tomas el camino más largo del árbol, su primer vértice no puede tener otro vecino, pues habría un ciclo o un camino más largo. **Base:** con $n = 1$ no hay aristas, y $1 - 1 = 0$. **Paso:** sea un árbol con $k + 1$ vértices, y sea $h$ una hoja. Al quitar $h$ y su única arista queda un árbol con $k$ vértices, que por hipótesis tiene $k - 1$ aristas. Entonces el original tiene $(k - 1) + 1 = k$ aristas, que es $(k+1) - 1$. $\blacksquare$

## 5. Demostrar que un algoritmo es correcto

Un algoritmo es **correcto** si, para toda entrada válida, termina y da la respuesta que pide el enunciado. Eso son dos cosas: **terminación** y **resultado correcto**.

### Invariantes de bucle

Un **invariante** es una afirmación sobre las variables que es **verdadera cada vez que se evalúa la condición del bucle**. Se demuestra como una inducción sobre las iteraciones:

1. **Inicialización:** es verdadero antes de la primera iteración.
2. **Mantenimiento:** si es verdadero antes de una iteración, sigue siéndolo después de ella.
3. **Terminación:** cuando el bucle termina, el invariante **más** la condición de salida implican que el resultado es el correcto.

**Ejemplo: sumar un arreglo.** En `for (i = 0; i < n; i++) s += a[i];`, el invariante es "al evaluar la condición, `s` vale $a_0 + \dots + a_{i-1}$". Al inicio `s = 0` es la suma vacía; cada iteración agrega $a_i$; y al salir, $i = n$ y `s` es la suma completa.

**Ejemplo: búsqueda binaria.** Para hallar la primera posición con `a[i] >= x` en un arreglo ordenado, el invariante es:

- Todos los elementos de `a[0..lo-1]` son **menores** que $x$.
- Todos los elementos de `a[hi..n-1]` son **mayores o iguales** que $x$.

Al inicio, `lo = 0` y `hi = n`, y ambas partes están vacías. En cada paso, si `a[mid] < x`, entonces todo lo anterior a `mid` es menor, y se hace `lo = mid + 1`; si no, `a[mid]` y todo lo posterior es mayor o igual, y se hace `hi = mid`. Cuando `lo == hi`, la frontera entre las dos partes es exactamente la respuesta.

Podemos comprobar el invariante **dentro del código** durante las pruebas. Con `-DLOCAL`, el programa verifica la afirmación en cada vuelta y se detiene con un error si alguna vez es falsa:

```cpp
#include <bits/stdc++.h>
using namespace std;

#ifdef LOCAL
// Invariante: a[0..lo-1] < x   y   a[hi..n-1] >= x
void invariante(const vector<int> &a, int lo, int hi, int x) {
    for (int i = 0; i < lo; i++) assert(a[i] < x);
    for (int i = hi; i < (int)a.size(); i++) assert(a[i] >= x);
}
#endif

int primeroMayorOIgual(const vector<int> &a, int x) {
    int lo = 0, hi = a.size();
    while (lo < hi) {
#ifdef LOCAL
        invariante(a, lo, hi, x);
#endif
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
#ifdef LOCAL
    invariante(a, lo, hi, x);
#endif
    return lo;                       // lo == hi: la primera posición con a[i] >= x
}

int main() {
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    cout << primeroMayorOIgual(a, x) << "\n";
    return 0;
}
```

Con `6 5` y `1 3 5 5 8 9` imprime `2`: la primera posición cuyo valor es al menos 5. Esta técnica de **afirmaciones** (`assert`) nos ahorra horas de depuración; en el envío al juez se quitan (aquí con `#ifdef LOCAL`) porque ralentizan.

### Terminación

Para demostrar que un bucle **termina**, se busca una cantidad entera, no negativa, que **disminuye estrictamente** en cada iteración (un *variante*). Como no puede bajar para siempre, el bucle se detiene.

**Ejemplo: algoritmo de Euclides.** Para calcular $\gcd(a, b)$ se reemplaza $(a, b)$ por $(b, a \bmod b)$ mientras $b \ne 0$. Termina porque $b$ es un entero no negativo y $a \bmod b < b$, así que $b$ disminuye en cada paso.

**Y es correcto**, porque el invariante es "el MCD de la pareja actual es el MCD original". Si $a = qb + r$ con $r = a \bmod b$, los divisores comunes de $(a, b)$ y los de $(b, r)$ son los mismos: un número que divide a $a$ y $b$ divide a $r = a - qb$; y uno que divide a $b$ y $r$ divide a $a = qb + r$. $\blacksquare$

### Algoritmos voraces: el argumento de intercambio

Un algoritmo **voraz** elige en cada paso lo que parece mejor. Para demostrar que es óptimo, la técnica estándar es el **argumento de intercambio**: se toma una solución óptima cualquiera y se la transforma, paso a paso, en la del algoritmo voraz **sin empeorarla**.

**Problema.** Hay $n$ actividades, cada una con hora de inicio y de fin. Elegir la mayor cantidad de actividades que no se solapen.

**Algoritmo voraz.** Ordenar por hora de **fin** y elegir siempre la que termina primero entre las compatibles.

**Teorema.** El voraz es óptimo.

*Demostración.* Sea $g_1$ la actividad que termina primero, y sea $O = (o_1, o_2, \dots)$ una solución óptima, ordenada por hora de fin. Como $g_1$ termina no más tarde que $o_1$, y $o_2$ empieza después de que termina $o_1$, también empieza después de que termina $g_1$. Entonces $(g_1, o_2, o_3, \dots)$ es una solución válida y con **el mismo tamaño** que $O$: hay una solución óptima que contiene a $g_1$. Descartando $g_1$ y todas las actividades que se solapan con ella, el problema que queda es del mismo tipo y más pequeño, y se repite el argumento (por inducción sobre la cantidad de actividades). $\blacksquare$

Comparemos con un voraz **incorrecto**: "elegir la actividad más corta" falla con un contraejemplo claro (una corta en medio de dos largas compatibles entre sí que se solapa con ambas). Podemos ver más en [Voraz](../ioi/nivel-1/voraz.md).

## 6. Cómo escribir una demostración

1. **Entendamos qué se pide.** Escribamos el enunciado con cuantificadores: ¿es un "para todo"?, ¿un "existe"?, ¿una implicación?
2. **Probemos con ejemplos pequeños** para intuir por qué es cierto (o para encontrar un contraejemplo).
3. **Elijamos la técnica:** ¿hay algo que cuenta? (palomar, inducción). ¿Hay una estructura que se puede reducir? (inducción). ¿Es una negación? (contradicción). ¿Son las dos direcciones de un "si y solo si"? (demostremos **ambas**).
4. **Escribamos con claridad:** "Sea...", "Supongamos...", "Entonces...", "Como...". Cada afirmación debe apoyarse en algo.
5. **Revisemos los casos borde:** el vacío, $n = 0$, $n = 1$, valores repetidos.
6. **Cerremos** diciendo qué quedó demostrado.

## Ejercicios

???+ question "Ejercicio 1"
    Demuestre que la suma de un número par y uno impar es impar.

    ??? success "Respuesta"

        Sean $2a$ y $2b + 1$. Su suma es $2a + 2b + 1 = 2(a + b) + 1$, que tiene la forma de un impar. $\blacksquare$

???+ question "Ejercicio 2"
    Demuestre por contrapositiva: si $ab$ es impar, entonces $a$ y $b$ son impares.

    ??? success "Respuesta"

        La contrapositiva es "si $a$ o $b$ es par, entonces $ab$ es par". Si $a = 2k$, entonces $ab = 2(kb)$ es par; el caso de $b$ par es simétrico. $\blacksquare$

???+ question "Ejercicio 3"
    Demuestre por inducción que $1 + 3 + 5 + \dots + (2n - 1) = n^2$.

    ??? success "Respuesta"

        **Base:** $n = 1$ da $1 = 1^2$. **Paso:** si la suma de los primeros $k$ impares es $k^2$, la de los $k + 1$ primeros es $k^2 + (2k + 1) = (k + 1)^2$. $\blacksquare$

???+ question "Ejercicio 4"
    Refuta: "si $n$ es primo, entonces $2^n - 1$ es primo".

    ??? success "Respuesta"

        Con $n = 11$, $2^{11} - 1 = 2047 = 23 \cdot 89$ no es primo.

???+ question "Ejercicio 5"
    En un grupo de 13 personas, demuestre que hay dos que cumplen años el mismo mes.

    ??? success "Respuesta"

        Son 13 personas (objetos) y 12 meses (cajas). Por el palomar, algún mes tiene al menos dos personas. $\blacksquare$

???+ question "Ejercicio 6"
    Encuentre el error en esta "demostración" de que $1 = 2$. Sean $a = b$. Entonces $a^2 = ab$, así que $a^2 - b^2 = ab - b^2$, o sea $(a - b)(a + b) = b(a - b)$. Dividiendo entre $(a - b)$ queda $a + b = b$, y como $a = b$, $2b = b$, es decir, $2 = 1$.

    ??? success "Respuesta"

        Se divide entre $a - b$, que vale **cero** porque $a = b$. Dividir entre cero no está permitido.

???+ question "Ejercicio 7"
    Escriba el invariante del siguiente bucle que calcula el máximo: `m = a[0]; for (i = 1; i < n; i++) m = max(m, a[i]);`

    ??? success "Respuesta"

        Al evaluar la condición, `m` es el máximo de `a[0..i-1]`. Al salir, $i = n$, y `m` es el máximo de todo el arreglo.

## Problemas

Aquí todavía no se necesita ningún tema de los niveles: los problemas son fáciles, de matemática y razonamiento, y los de "Para pensar" son teóricos, sin escribir código. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`).

| Hecho | Problema | Fuente | Dif. | Qué te enseña |
|:-:|---|---|--:|---|
| <input type="checkbox" disabled> | [Two Sets](https://cses.fi/problemset/task/1092) | CSES | n/d | decide con una cuenta de paridad cuándo es posible y justifica la construcción |
| <input type="checkbox" disabled> | [Coin Piles](https://cses.fi/problemset/task/1754) | CSES | n/d | la condición se justifica con dos desigualdades y una divisibilidad |
| <input type="checkbox" disabled> | [Arithmetic Array](https://codeforces.com/problemset/problem/1537/A) | Codeforces 1537A | 800 | compara la suma total con n y explica por qué la respuesta sale solo de ahí |
| <input type="checkbox" disabled> | [Red and Blue Beans](https://codeforces.com/problemset/problem/1519/A) | Codeforces 1519A | 800 | una desigualdad que se prueba repartiendo el grupo más grande entre los más chicos |
| <input type="checkbox" disabled> | [Bachgold Problem](https://codeforces.com/problemset/problem/749/A) | Codeforces 749A | 800 | demuestra qué sumandos primos dan la mayor cantidad posible |

**Para pensar**

- [ ] demuestra por inducción que las Torres de Hanoi con n discos se resuelven en 2^n − 1 movimientos.
- [ ] demuestra que √2 es irracional por contradicción.
- [ ] demuestra que hay infinitos números primos.
- [ ] a un tablero de ajedrez de 8×8 le quitas dos esquinas opuestas. Demuestra que no se puede cubrir con fichas de dominó de 2×1 (pista: colorea).
- [ ] en un cuadrado de lado 2 se colocan 5 puntos. Demuestra que hay dos a distancia a lo más √2 (principio del palomar).
- [ ] encuentra el error en esta afirmación: "todos los caballos son del mismo color", demostrada por inducción sobre el tamaño del grupo.

## Errores comunes

- **Probar con ejemplos** y creer que ya está demostrado.
- **Razonamiento circular:** usar lo que se quiere demostrar como parte de la prueba.
- **Dividir entre algo que puede ser cero** (como en el ejercicio 6).
- **Poner pocos casos base** en inducción, o ninguno. Una "demostración" clásica y falsa dice que todos los caballos son del mismo color: el paso inductivo supone que dos grupos de $k$ caballos se solapan, y eso falla justo al pasar de 1 a 2 caballos, donde no hay solapamiento.
- **Demostrar solo una dirección** de un "si y solo si".
- **Cambiar el orden de los cuantificadores** sin darnos cuenta.
- **Olvidar los casos borde:** el arreglo vacío, $n = 1$, todos los elementos iguales.
- **No distinguir la hipótesis inductiva de lo que se quiere probar** en el paso inductivo.
