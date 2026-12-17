# Introducción rápida a C++

Un recorrido corto por lo que necesitamos de C++ para empezar a resolver problemas: la estructura de un programa, los conceptos básicos, las bibliotecas más útiles y la STL. Cada punto se desarrolla más en los temas del [Nivel 0](../ioi/nivel-0/index.md).

!!! info "Cómo usar esta página"
    Escribamos y ejecutemos **cada programa nosotros mismos**, sin copiar y pegar. En la IOI y en el ICPC tendremos que teclearlo todo, así que conviene empezar así. Más detalle en [Setup](setup.md#editor).

## 1. Anatomía de un programa

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int a, b;
    cin >> a >> b;
    cout << a + b << "\n";
    return 0;
}
```

- `#include <bits/stdc++.h>`: trae toda la biblioteca estándar de una vez. Es una cabecera de GCC; funciona con `g++` (ver el aviso de macOS en [Setup](setup.md)).
- `using namespace std;`: nos deja escribir `cin` en vez de `std::cin`.
- `int main()`: donde empieza el programa.
- `ios::sync_with_stdio(false); cin.tie(nullptr);`: acelera `cin` y `cout`. Con esto, **no mezclemos** `cin` con `scanf`.
- `"\n"` en vez de `endl`: `endl` vacía el buffer y es lento.

## 2. Variables y tipos

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n = 7;
    long long grande = 3LL * 1000000000;
    double mitad = n / 2.0;
    char c = 'a';
    bool impar = n % 2 == 1;
    string s = "hola";

    cout << n / 2 << "\n";             // 3: división entera
    cout << mitad << "\n";             // 3.5
    cout << grande << "\n";            // 3000000000, no cabe en int
    cout << char(c + 1) << "\n";       // b
    cout << impar << "\n";             // 1
    cout << s.size() << "\n";          // 4
    return 0;
}
```

| Tipo | Uso | Rango aproximado |
|---|---|---|
| `int` | Enteros normales | $\pm 2 \times 10^9$ |
| `long long` | Enteros grandes | $\pm 9 \times 10^{18}$ |
| `double` | Decimales | unos 15 dígitos de precisión |
| `char` | Un carácter | |
| `bool` | Verdadero o falso | |
| `string` | Texto | |

Dos reglas para recordar: dividir dos enteros da un entero (`7 / 2` es `3`), y si un valor o una suma puede pasar de $2 \times 10^9$, usemos `long long`. Más en [Tipos de datos y desbordamiento](../ioi/nivel-0/tipos-datos.md).

## 3. Condicionales, bucles y funciones

```cpp
#include <bits/stdc++.h>
using namespace std;

int cuadrado(int x) {
    return x * x;
}

int main() {
    int n;
    cin >> n;
    long long suma = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) {
            suma += cuadrado(i);
        }
    }
    cout << suma << "\n";
    return 0;
}
```

Con $n = 6$ imprime `56` (4 + 16 + 36).

- `if` / `else if` / `else` para decidir.
- `for (inicio; condición; paso)` cuando sabemos cuántas vueltas damos, y `while (condición)` cuando no.
- `break` sale del bucle y `continue` salta a la siguiente vuelta.
- Una función recibe parámetros **por valor** (una copia). Para modificar el original o evitar copiar algo grande, usamos referencia: `int &x` o `const vector<int> &v`.

Ver [Condicionales y bucles](../ioi/nivel-0/control.md) y [Funciones y recursión](../ioi/nivel-0/recursion.md).

## 4. Arreglos, `vector` y `string`

```cpp
#include <bits/stdc++.h>
using namespace std;

void duplicar(vector<int> &v) {
    for (int &x : v) x *= 2;
}

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int &x : v) cin >> x;

    duplicar(v);
    for (int i = 0; i < (int)v.size(); i++) {
        if (i > 0) cout << " ";
        cout << v[i];
    }
    cout << "\n";

    string s;
    cin >> s;
    reverse(s.begin(), s.end());
    cout << s << "\n";
    return 0;
}
```

Con la entrada `3`, `1 2 3` y `hola`, imprime `2 4 6` y `aloh`.

- `vector<int> v(n)` crea $n$ ceros. Los índices van de `0` a $n - 1$.
- `for (int &x : v)` recorre todos los elementos, y con `&` podemos modificarlos.
- `v.size()` devuelve un entero **sin signo**; por eso lo convertimos con `(int)` al comparar con enteros normales.
- Un `string` se indexa igual que un `vector<char>`.

Ver [Arreglos, `vector` y `string`](../ioi/nivel-0/arreglos-strings.md).

## 5. La STL en un vistazo

La STL (*Standard Template Library*) es el conjunto de estructuras y algoritmos que ya vienen con C++.

| Estructura | Para qué sirve | Costo por operación |
|---|---|---|
| `vector<T>` | Arreglo que crece | acceso $O(1)$, `push_back` $O(1)$ amortizado |
| `pair<A, B>` / `tuple` | Agrupar valores | $O(1)$ |
| `set<T>` | Conjunto ordenado sin repetidos | $O(\log n)$ |
| `map<K, V>` | Clave → valor, ordenado por clave | $O(\log n)$ |
| `queue<T>` | Cola: el primero que entra sale primero | $O(1)$ |
| `stack<T>` | Pila: el último que entra sale primero | $O(1)$ |
| `priority_queue<T>` | Siempre te da el mayor | $O(\log n)$ |

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {5, 2, 9, 2, 7};
    sort(v.begin(), v.end());                      // 2 2 5 7 9
    cout << v.front() << " " << v.back() << "\n";  // 2 9

    v.erase(unique(v.begin(), v.end()), v.end());  // 2 5 7 9
    cout << v.size() << "\n";                      // 4

    auto it = lower_bound(v.begin(), v.end(), 6);  // primero >= 6
    cout << *it << "\n";                           // 7

    set<int> s(v.begin(), v.end());
    s.insert(5);                                   // ya estaba: no cambia
    s.insert(1);
    cout << s.size() << " " << *s.begin() << "\n"; // 5 1

    map<string, int> m;
    m["ana"]++;
    m["luis"] += 3;
    m["ana"]++;
    for (auto &[nombre, cuenta] : m) {
        cout << nombre << "=" << cuenta << "\n";   // ana=2, luego luis=3
    }

    priority_queue<int> pq;
    pq.push(4);
    pq.push(10);
    pq.push(1);
    cout << pq.top() << "\n";                      // 10

    queue<int> q;
    q.push(1);
    q.push(2);
    q.pop();
    cout << q.front() << "\n";                     // 2

    stack<int> st;
    st.push(1);
    st.push(2);
    cout << st.top() << "\n";                      // 2
    return 0;
}
```

!!! tip "El truco de `priority_queue`"
    Por defecto devuelve el **mayor**. Para que devuelva el menor: `priority_queue<int, vector<int>, greater<int>>`.

Todo esto se desarrolla en [STL esencial](../ioi/nivel-0/stl-esencial.md), [Ordenamiento](../ioi/nivel-1/ordenamiento.md) y [Búsqueda binaria](../ioi/nivel-1/busqueda-binaria.md).

## 6. Bibliotecas que vale la pena conocer

Con `<bits/stdc++.h>` ya las tenemos todas. Estas son las que más se usan:

| Biblioteca | Qué trae |
|---|---|
| `<algorithm>` | `sort`, `reverse`, `min_element`, `max_element`, `count`, `lower_bound`, `next_permutation`… |
| `<numeric>` | `accumulate` (suma), `partial_sum` (prefijos), `iota` (1, 2, 3…), `gcd`, `lcm` |
| `<cmath>` | `sqrt`, `pow`, `abs`, `floor`, `ceil`, `log` |
| `<iomanip>` | `setprecision` para imprimir decimales |
| `<climits>` | `INT_MAX`, `LLONG_MAX` |
| `<bitset>` | Un número como una fila de bits |
| `<random>` | Números aleatorios (útil para generar casos de prueba) |
| `<chrono>` | Medir el tiempo de ejecución |
| `<cassert>` | `assert(condición)`: detiene el programa si algo que creías cierto no lo es |

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a = {3, 1, 4, 1, 5};

    cout << accumulate(a.begin(), a.end(), 0) << "\n";            // 14
    cout << gcd(12, 18) << " " << lcm(4, 6) << "\n";              // 6 12

    vector<int> p(a.size());
    partial_sum(a.begin(), a.end(), p.begin());                   // 3 4 8 9 14
    cout << p[2] << "\n";                                         // 8

    cout << *max_element(a.begin(), a.end()) << " "
         << *min_element(a.begin(), a.end()) << "\n";             // 5 1
    cout << count(a.begin(), a.end(), 1) << "\n";                 // 2

    vector<int> perm = {1, 2, 3};
    int formas = 0;
    do {
        formas++;
    } while (next_permutation(perm.begin(), perm.end()));
    cout << formas << "\n";                                       // 6

    cout << __builtin_popcount(13) << "\n";                       // 3: 13 = 1101
    bitset<8> b(13);
    cout << b << "\n";                                            // 00001101

    cout << fixed << setprecision(3) << sqrt(2.0) << "\n";        // 1.414
    cout << INT_MAX << " " << LLONG_MAX << "\n";                  // 2147483647 9223372036854775807
    return 0;
}
```

Para números aleatorios y medir tiempo (por ejemplo, al comparar una solución rápida con una de fuerza bruta):

```cpp
mt19937 rng(chrono::steady_clock::now().time_since_epoch().count());
int dado = rng() % 6 + 1;                       // de 1 a 6

auto inicio = chrono::steady_clock::now();
// ... tu código ...
auto fin = chrono::steady_clock::now();
cerr << chrono::duration_cast<chrono::milliseconds>(fin - inicio).count() << " ms\n";
```

!!! note "Funciones de GCC"
    `__builtin_popcount` y `<bits/stdc++.h>` son extensiones de GCC. Funcionan en los jueces que usan `g++`, que son la mayoría. Los estándares más nuevos (C++20) traen versiones propias, como `<bit>` con `popcount`, pero **verifiquemos qué estándar admite nuestro juez** antes de usarlos.

## Qué sigue

1. Practiquemos con el [Nivel 0](../ioi/nivel-0/index.md), empezando por [Entrada y salida](../ioi/nivel-0/entrada-salida.md).
2. Inscribámonos en un [juez en línea](jueces.md) y resolvamos los primeros problemas.
3. Cada vez que usemos una función de la STL, escribámosla nosotros mismos hasta que no necesitemos mirarla.
