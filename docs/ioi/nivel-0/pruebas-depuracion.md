---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "SE, PF2"
---

# Pruebas y depuración

!!! abstract "En una frase"
    Cuando una solución falla, no la releamos esperando ver el error: armemos casos pequeños, comparémosla con una solución lenta pero correcta y dejemos que la computadora encuentre el contraejemplo.

## Qué cubre

- Qué mirar antes de depurar y qué casos de borde probar siempre.
- Imprimir valores sin ensuciar nuestro envío (`#ifdef LOCAL`).
- `assert`, advertencias del compilador y el modo de depuración de la STL.
- El método del **stress testing**: generador, fuerza bruta y comparación automática.
- Qué hacer cuando el caso que falla es grande, y qué señal da cada veredicto.

## Intuición

En la OPI y en la IOI no vemos los datos de prueba: el juez solo dice "incorrecto". Si nuestra solución falla en un caso de 100 000 números, nadie puede seguirlo a mano. Pero casi siempre existe **otro caso, de 3 o 4 números, que falla por la misma razón**, y ese sí lo podemos rastrear con lápiz y papel.

Buscar ese caso pequeño es un trabajo mecánico, y por eso conviene dejárselo a la computadora: generamos miles de casos pequeños al azar y comparamos las respuestas de nuestra solución con las de una **fuerza bruta** que es lenta, pero tan simple que casi no puede estar mal.

## Concepto

### Antes de tocar el código

1. Releamos el enunciado buscando lo que no usamos: los límites de $n$ y de los valores, si hay números negativos o repetidos, si el resultado puede ser vacío.
2. Probemos **a mano** los ejemplos del enunciado y un caso propio muy pequeño.
3. Revisemos los casos de borde:

| Caso | Qué suele romper |
|---|---|
| $n = 1$ o entrada mínima | Un bucle que asume al menos dos elementos |
| Todos los valores iguales | Comparaciones estrictas (`<` contra `<=`) |
| Todos negativos o todos cero | Inicializar la respuesta en `0` |
| Valores máximos | Desbordamiento de `int` (ver [tipos de datos](tipos-datos.md)) |
| Entrada ya ordenada o en orden inverso | Un algoritmo que solo funciona "en promedio" |
| Varios casos de prueba en un solo archivo | Variables globales que no se reinician |

### Imprimir sin arruinar el envío

Imprimimos a `cerr` (no a `cout`) y envolvemos esas líneas para que desaparezcan en el juez. Compilamos en nuestra computadora con `-DLOCAL` y el juez, que no lo define, no las ve:

```cpp
#ifdef LOCAL
#define dbg(x) cerr << #x << " = " << (x) << endl
#else
#define dbg(x) ((void)0)
#endif
```

Así podemos escribir `dbg(suma);` en nuestro código y dejarlo ahí. Desde la terminal, agregamos `-DLOCAL` al comando `g++`. En CLion, agregamos la línea `add_compile_definitions(LOCAL)` al `CMakeLists.txt` del [proyecto de práctica](../../empezar/setup.md) y usamos **File → Reload CMake Project**. En los ejemplos de [invariantes](../../empezar/demostraciones.md) y de [problemas interactivos](../nivel-3/formatos-ioi.md) también se usa `LOCAL`.

### Que el programa se queje solo

- **`-Wall -Wextra`:** el compilador avisa de variables sin inicializar, comparaciones entre `int` y `unsigned` y mucho más. **Leámoslas todas**: es el chequeo más barato que existe.
- **`assert(condicion);`:** detiene el programa con un mensaje si la condición falsa. Lo usamos para escribir nuestras suposiciones ("aquí `i` está dentro del arreglo").
- **`-D_GLIBCXX_DEBUG`:** hace que `vector[i]` fuera de rango y otros errores de la STL aborten el programa con un mensaje claro, en vez de leer basura en silencio. Lo usamos solo para depurar, porque vuelve el programa más lento.
- **`-fsanitize=address,undefined`:** detecta accesos fuera de memoria, desbordamientos de enteros con signo y más. Funciona en Linux, macOS y WSL.

!!! warning "En Windows con el compilador de CLion"
    El MinGW que trae CLion **no incluye** los *sanitizers* (el enlazador responde `cannot find -lasan`). `-D_GLIBCXX_DEBUG` sí funciona. Si usamos PowerShell, escribamos la opción entre comillas, porque la coma separa argumentos: `g++ "-fsanitize=address,undefined" ...`.

## El stress testing, paso a paso

Necesitamos tres programas:

1. **`sol.cpp`**: nuestra solución, la que falla.
2. **`brute.cpp`**: una solución lenta y obviamente correcta (probar todo).
3. **`gen.cpp`**: un generador de casos pequeños al azar, que recibe la semilla como argumento.

Después, un *script* que repite lo siguiente: generar, ejecutar las dos soluciones y comparar. Al primer desacuerdo se detiene y deja el caso en `in.txt`.

### Ejemplo resuelto

**Problema.** Dado un arreglo de $n$ enteros, imprima la mayor suma de un tramo **no vacío** de elementos consecutivos.

Nuestra solución (la de Kadane) pasa los ejemplos del enunciado, pero el juez dice "respuesta incorrecta":

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<long long> a(n);
    for (auto &x : a) scanf("%lld", &x);

    long long mejor = 0, actual = 0;          // ERROR: si todos son negativos, la respuesta correcta es negativa
    for (int i = 0; i < n; i++) {
        actual = max(a[i], actual + a[i]);
        mejor = max(mejor, actual);
    }
    printf("%lld\n", mejor);
    return 0;
}
```

La fuerza bruta prueba todos los tramos, en $O(n^2)$:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<long long> a(n);
    for (auto &x : a) scanf("%lld", &x);

    long long mejor = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long suma = 0;
        for (int j = i; j < n; j++) {
            suma += a[j];
            mejor = max(mejor, suma);
        }
    }
    printf("%lld\n", mejor);
    return 0;
}
```

El generador crea casos **muy pequeños** (de 1 a 6 elementos, entre $-5$ y $5$), porque eso hace los contraejemplos fáciles de leer. La semilla viene de la línea de comandos para poder repetir el mismo caso:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(int, char **argv) {
    mt19937 rng(atoi(argv[1]));                  // la semilla viene de la l??nea de comandos
    int n = rng() % 6 + 1;                       // casos MUY peque??os: m??s f??ciles de leer
    printf("%d\n", n);
    for (int i = 0; i < n; i++) printf("%d ", (int)(rng() % 11) - 5);
    printf("\n");
    return 0;
}
```

=== "Windows (PowerShell)"

    ```powershell
    g++ -O2 -o sol.exe sol.cpp; g++ -O2 -o brute.exe brute.cpp; g++ -O2 -o gen.exe gen.cpp
    for ($i = 1; $i -le 500; $i++) {
        cmd /c ".\gen.exe $i > in.txt"
        cmd /c ".\sol.exe < in.txt > out1.txt"
        cmd /c ".\brute.exe < in.txt > out2.txt"
        cmd /c "fc out1.txt out2.txt > nul"
        if ($LASTEXITCODE -ne 0) { "Diferencia con la semilla $i"; break }
    }
    ```

=== "Linux, macOS o WSL"

    ```bash
    g++ -O2 -o sol sol.cpp && g++ -O2 -o brute brute.cpp && g++ -O2 -o gen gen.cpp
    for i in $(seq 1 500); do
        ./gen $i > in.txt
        ./sol < in.txt > out1.txt
        ./brute < in.txt > out2.txt
        if ! cmp -s out1.txt out2.txt; then echo "Diferencia con la semilla $i"; break; fi
    done
    ```

El *script* se detiene con la semilla 10. En `in.txt` queda:

```text
6
-4 -3 -3 -1 -2 -1
```

Nuestra solución imprime `0` y la fuerza bruta imprime `-1`. Ya no hay misterio: si **todos** son negativos, la mejor suma es la del elemento menos malo, pero la solución inicializó `mejor = 0`, que equivale a admitir el tramo vacío. La corrección es empezar con el primer elemento:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<long long> a(n);
    for (auto &x : a) scanf("%lld", &x);

    long long mejor = a[0], actual = a[0];
    for (int i = 1; i < n; i++) {
        actual = max(a[i], actual + a[i]);
        mejor = max(mejor, actual);
    }
    printf("%lld\n", mejor);
    return 0;
}
```

Volvamos a correr el *script*: ahora termina las 500 vueltas sin diferencias.

!!! tip "Si el caso es grande, achiquémoslo"
    A veces el primer caso que falla tiene 6 elementos y otras veces no lo podemos reducir. Aun así, podemos **recortarlo a mano**: borramos la mitad del caso y comprobamos si sigue fallando, y repetimos hasta que no podamos borrar nada más.

## ¿Qué indica cada veredicto?

| Veredicto | Sospecha primero |
|---|---|
| Respuesta incorrecta (WA) solo en casos grandes | Desbordamiento de `int`, o un caso de borde que el caso pequeño no tenía |
| Respuesta incorrecta con varios casos por archivo | Una variable global que no se reinicia entre casos |
| Distintas respuestas en dos ejecuciones iguales | Una variable sin inicializar (revisemos las advertencias de `-Wall`) |
| Error de ejecución (RE) | Índice fuera de rango, división entre cero, recursión demasiado profunda |
| Tiempo excedido (TLE) | La complejidad: compárala con los límites (ver [análisis de complejidad](../../empezar/analisis-complejidad.md#8-estimar-con-las-restricciones)) |

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Word Capitalization](https://codeforces.com/problemset/problem/281/A) | Codeforces 281A | 800 | implementación, strings |
| <input type="checkbox" disabled> | Fácil | [Increasing Array](https://cses.fi/problemset/task/1094) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Wrong Subtraction](https://codeforces.com/problemset/problem/977/A) | Codeforces 977A | 800 | implementación |
| <input type="checkbox" disabled> | Medio | [Chewbaсca and Number](https://codeforces.com/problemset/problem/514/A) | Codeforces 514A | 1200 | voraz, implementación |
| <input type="checkbox" disabled> | Medio | [Registration System](https://codeforces.com/problemset/problem/4/C) | Codeforces 4C | 1300 | estructuras de datos, hashing, implementación |
| <input type="checkbox" disabled> | Medio | [Sort the Array](https://codeforces.com/problemset/problem/451/B) | Codeforces 451B | 1300 | implementación, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Spreadsheet](https://codeforces.com/problemset/problem/1/B) | Codeforces 1B | 1600 | implementación, matemática |
| <input type="checkbox" disabled> | Difícil | [Two Substrings](https://codeforces.com/problemset/problem/550/A) | Codeforces 550A | 1500 | fuerza bruta, DP, voraz, implementación, strings |
| <input type="checkbox" disabled> | Difícil | [Winner](https://codeforces.com/problemset/problem/2/A) | Codeforces 2A | 1500 | hashing, implementación |
| <input type="checkbox" disabled> | Muy difícil | [Gargari and Bishops](https://codeforces.com/problemset/problem/463/C) | Codeforces 463C | 1900 | voraz, hashing, implementación |
| <input type="checkbox" disabled> | Muy difícil | [Phoenix and Science](https://codeforces.com/problemset/problem/1348/D) | Codeforces 1348D | 1900 | búsqueda binaria, constructivo, voraz, implementación, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Replace the Numbers](https://codeforces.com/problemset/problem/1620/E) | Codeforces 1620E | 1900 | constructivo, estructuras de datos, DSU, implementación |


## Errores comunes

- Cambiar el código al azar "a ver si funciona" en vez de buscar un caso que falle.
- Probar solo con los ejemplos del enunciado: casi siempre pasan.
- Una fuerza bruta que **comparte el mismo error** que la solución: escribámosla sin mirar nuestra solución, de la forma más ingenua posible.
- Un generador que solo produce casos grandes o muy parecidos entre sí: usemos rangos pequeños para que aparezcan repeticiones y bordes.
- Dejar los `cerr` activos en el envío: mejor usemos `#ifdef LOCAL`.
