---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL3a"
---

# Enteros grandes y otras bases

!!! abstract "En una frase"
    Cuando un número no cabe en 64 bits (como $100!$ o $2^{1000}$), lo guardamos como una lista de "dígitos" grandes y lo sumamos, restamos y multiplicamos con el mismo algoritmo que usamos en el colegio.

## Qué cubre

- Guardar un entero de cientos de cifras como un `vector<int>` en base $10^9$.
- Leer, imprimir, comparar, sumar, restar y multiplicar enteros grandes.
- Multiplicar por un entero pequeño (el factorial de un número grande).
- Convertir un número entre bases (binaria, hexadecimal, otras).

## Intuición

Un `long long` llega a unos $9 \times 10^{18}$, es decir, 19 cifras. $25!$ ya no cabe, y $100!$ tiene 158 cifras. Aun así, **sumar a mano** dos números de 158 cifras es fácil: sumamos cifra por cifra, de derecha a izquierda, llevando el "me llevo uno".

Entonces, un entero grande es exactamente eso: un arreglo de dígitos y los mismos algoritmos de primaria. La única diferencia es que cada "dígito" no va de 0 a 9 sino de 0 a $10^9 - 1$ (nueve cifras decimales de una sola vez), lo que reduce nueve veces la cantidad de pasos y todavía deja espacio para que el producto de dos dígitos quepa en un `long long`.

!!! info "Qué pide el sílabo de la IOI"
    El sílabo incluye las operaciones sobre enteros de precisión arbitraria **suma, resta y multiplicación simple**, y aclara que la necesidad de implementarlas debe quedar clara en el enunciado. La división de enteros grandes no está incluida.

## Concepto

Guardamos el número en un `vector<int>` con el dígito **menos significativo primero**. Así, el dígito de la posición $i$ vale $a_i \cdot (10^9)^i$ y las operaciones recorren de la posición 0 hacia arriba, que es el orden en que se propaga el acarreo. Por ejemplo, $1\,234\,567\,890\,123$ se guarda como `{567890123, 1234}`.

| Operación | Idea | Costo |
|---|---|---|
| Leer | Cortar la cadena de a 9 cifras desde la derecha | $O(L)$ |
| Imprimir | El primer dígito sin ceros, los demás con 9 cifras (`%09d`) | $O(L)$ |
| Comparar | Primero por cantidad de dígitos, luego de arriba hacia abajo | $O(L)$ |
| Sumar | Dígito a dígito con acarreo | $O(L)$ |
| Restar ($a \ge b$) | Dígito a dígito con "préstamo" | $O(L)$ |
| Multiplicar por un entero pequeño | Cada dígito por $k$, con acarreo | $O(L)$ |
| Multiplicar dos grandes | Producto de primaria: cada dígito de $a$ por cada dígito de $b$ | $O(L_a \cdot L_b)$ |

Con $L$ la cantidad de dígitos en base $10^9$. El producto de dos dígitos es menor que $10^{18}$, y ese número más el acarreo todavía cabe en un `long long`.

## Ejemplo resuelto

**Problema.** Dados dos enteros no negativos $a$ y $b$ de hasta mil cifras, imprima $a + b$, $a - b$ y $a \cdot b$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int BASE = 1000000000;           // cada "dígito" guarda 9 cifras decimales
typedef vector<int> Grande;            // el dígito menos significativo va primero

Grande leer(const string &s) {
    Grande a;
    for (int fin = (int)s.size(); fin > 0; fin -= 9) {
        int ini = max(0, fin - 9);
        a.push_back(stoi(s.substr(ini, fin - ini)));
    }
    return a;
}

void limpiar(Grande &a) {              // quita los ceros a la izquierda
    while (a.size() > 1 && a.back() == 0) a.pop_back();
}

string escribir(const Grande &a) {
    string s = to_string(a.back());
    char buf[16];
    for (int i = (int)a.size() - 2; i >= 0; i--) {
        snprintf(buf, sizeof buf, "%09d", a[i]);   // los demás dígitos se rellenan con ceros
        s += buf;
    }
    return s;
}

int comparar(const Grande &a, const Grande &b) {   // -1, 0 o 1
    if (a.size() != b.size()) return a.size() < b.size() ? -1 : 1;
    for (int i = (int)a.size() - 1; i >= 0; i--)
        if (a[i] != b[i]) return a[i] < b[i] ? -1 : 1;
    return 0;
}

Grande sumar(const Grande &a, const Grande &b) {
    Grande r;
    long long llevo = 0;
    for (size_t i = 0; i < max(a.size(), b.size()) || llevo; i++) {
        long long cur = llevo;
        if (i < a.size()) cur += a[i];
        if (i < b.size()) cur += b[i];
        r.push_back(cur % BASE);
        llevo = cur / BASE;
    }
    return r;
}

Grande restar(const Grande &a, const Grande &b) {  // requiere a >= b
    Grande r = a;
    int prestamo = 0;
    for (size_t i = 0; i < r.size(); i++) {
        long long cur = (long long)r[i] - prestamo - (i < b.size() ? b[i] : 0);
        prestamo = cur < 0;
        if (cur < 0) cur += BASE;
        r[i] = (int)cur;
    }
    limpiar(r);
    return r;
}

Grande multiplicar(const Grande &a, const Grande &b) {
    vector<long long> r(a.size() + b.size() + 1, 0);
    for (size_t i = 0; i < a.size(); i++) {
        long long llevo = 0;
        for (size_t j = 0; j < b.size() || llevo; j++) {
            long long cur = r[i + j] + llevo;
            if (j < b.size()) cur += (long long)a[i] * b[j];
            r[i + j] = cur % BASE;
            llevo = cur / BASE;
        }
    }
    Grande res(r.begin(), r.end());
    limpiar(res);
    return res;
}

int main() {
    string sa, sb;
    cin >> sa >> sb;
    Grande a = leer(sa), b = leer(sb);
    limpiar(a);
    limpiar(b);

    cout << escribir(sumar(a, b)) << "\n";
    if (comparar(a, b) >= 0) cout << escribir(restar(a, b)) << "\n";
    else cout << "-" << escribir(restar(b, a)) << "\n";
    cout << escribir(multiplicar(a, b)) << "\n";
    return 0;
}
```

Con `a = 99999999999999999999` y `b = 1` imprime `100000000000000000000`, `99999999999999999998` y `99999999999999999999`. Si $a < b$, la resta imprime un `-` y resta en el orden contrario.

### Multiplicar por un entero pequeño: el factorial

Para $n!$ no hace falta multiplicar dos números grandes: en cada paso multiplicamos el número grande por un entero pequeño $k$, en $O(L)$. Calcular $n!$ cuesta entonces $O(n \cdot L)$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const int BASE = 1000000000;

// Multiplica un número grande por un entero pequeño (k < 10^9) en O(tamaño)
void por_chico(vector<int> &a, int k) {
    long long llevo = 0;
    for (size_t i = 0; i < a.size() || llevo; i++) {
        if (i == a.size()) a.push_back(0);
        long long cur = (long long)a[i] * k + llevo;
        a[i] = cur % BASE;
        llevo = cur / BASE;
    }
}

int main() {
    int n;
    cin >> n;
    vector<int> f = {1};                          // 0! = 1
    for (int i = 2; i <= n; i++) por_chico(f, i);

    printf("%d", f.back());
    for (int i = (int)f.size() - 2; i >= 0; i--) printf("%09d", f[i]);
    printf("\n");
    return 0;
}
```

Para `100` imprime las 158 cifras de $100!$, que empiezan con `93326215443944152681...`.

## Cambio de base

El mismo número se puede escribir en cualquier base $b$. Para pasar de decimal a base $b$ dividimos repetidamente entre $b$: **los restos, leídos al revés**, son los dígitos. Para el camino inverso usamos el **método de Horner**: $d_k d_{k-1} \dots d_0$ en base $b$ vale $((d_k \cdot b + d_{k-1}) \cdot b + \dots) \cdot b + d_0$.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Escribe n >= 0 en base b (2 <= b <= 36)
string a_base(long long n, int b) {
    const string dig = "0123456789abcdefghijklmnopqrstuvwxyz";
    if (n == 0) return "0";
    string s;
    while (n > 0) {
        s += dig[n % b];       // el resto es el dígito menos significativo
        n /= b;
    }
    reverse(s.begin(), s.end());
    return s;
}

// Lee una cadena en base b (Horner)
long long de_base(const string &s, int b) {
    long long n = 0;
    for (char c : s) {
        int d = isdigit(c) ? c - '0' : c - 'a' + 10;
        n = n * b + d;
    }
    return n;
}

int main() {
    long long n;
    int b;
    cin >> n >> b;
    string s = a_base(n, b);
    cout << s << "\n" << de_base(s, b) << "\n";
    return 0;
}
```

Con `255 16` imprime `ff` y `255`. Con `10 2` imprime `1010` y `10`. En C++ también podemos imprimir en hexadecimal con `printf("%x", n)`, pero escribir nuestra propia conversión sirve para cualquier base y para estudiar los dígitos.

!!! tip "Una alternativa corta: `__int128`"
    Con GCC existe `__int128`, que guarda hasta unos $1.7 \times 10^{38}$. Nos sirve como un "`long long` más grande" para productos intermedios (por ejemplo, $a \cdot b \bmod m$ con $m$ cerca de $10^{18}$), pero no se puede leer ni imprimir con `scanf` ni `cout`, y no alcanza para números de cientos de cifras.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Large Addition](https://codeforces.com/problemset/problem/1984/B) | Codeforces 1984B | 1100 | implementación, matemática |
| <input type="checkbox" disabled> | Fácil | [Long Multiplication](https://codeforces.com/problemset/problem/1954/C) | Codeforces 1954C | 1200 | voraz, matemática, teoría de números |
| <input type="checkbox" disabled> | Fácil | [Trailing Zeros](https://cses.fi/problemset/task/1618) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Drazil and Factorial](https://codeforces.com/problemset/problem/515/C) | Codeforces 515C | 1400 | voraz, matemática, ordenamiento |
| <input type="checkbox" disabled> | Medio | [Given Length and Sum of Digits...](https://codeforces.com/problemset/problem/489/C) | Codeforces 489C | 1400 | DP, voraz, implementación |
| <input type="checkbox" disabled> | Medio | [Decrease the Sum of Digits](https://codeforces.com/problemset/problem/1409/D) | Codeforces 1409D | 1500 | voraz, matemática |
| <input type="checkbox" disabled> | Difícil | [Digit Queries](https://cses.fi/problemset/task/2431) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Ranom Numbers](https://codeforces.com/problemset/problem/1841/C) | Codeforces 1841C | 1800 | fuerza bruta, DP, voraz, matemática, strings |
| <input type="checkbox" disabled> | Difícil | [Mixing Water](https://codeforces.com/problemset/problem/1359/C) | Codeforces 1359C | 1700 | búsqueda binaria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Beautiful numbers](https://codeforces.com/problemset/problem/55/D) | Codeforces 55D | 2500 | DP, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Segment Sum](https://codeforces.com/problemset/problem/1073/E) | Codeforces 1073E | 2300 | máscaras de bits, combinatoria, DP, matemática |
| <input type="checkbox" disabled> | Muy difícil | [The Child and Sequence](https://codeforces.com/problemset/problem/438/D) | Codeforces 438D | 2300 | estructuras de datos, matemática <!-- sugerido por etiquetas: revisar --> |

Casi ningún problema de Codeforces o CSES **exige** números enormes: los de esta tabla practican el trabajo dígito a dígito (cadenas, sumas, factoriales, bases). Para practicar la aritmética grande de verdad, programemos nuestra propia `big` y comparémosla contra Python en casos aleatorios (ver [pruebas y depuración](../nivel-0/pruebas-depuracion.md)).


## Errores comunes

- Imprimir los dígitos internos sin rellenar con ceros: $1\,000\,000\,005$ se guarda como `{5, 1}` y tenemos que escribir `1` y luego `000000005`, no `15`.
- Olvidar quitar los ceros a la izquierda tras una resta o un producto (`limpiar`): rompe la comparación y la impresión.
- Usar `int` para el acarreo: el producto de dos dígitos necesita `long long`.
- Restar con $a < b$: la función de resta supone $a \ge b$. Comparemos primero.
- Multiplicar dos números de $10^5$ cifras con el algoritmo de primaria: son $10^{10}$ pasos. Para eso, el sílabo no pide nada más rápido.
