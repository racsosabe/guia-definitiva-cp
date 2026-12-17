---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "Fuera del sílabo"
---

# Ordenamientos simples y *radix sort*

!!! abstract "En una frase"
    Los ordenamientos de $O(n^2)$ (burbuja e inserción) son fáciles de escribir y nos sirven para **contar inversiones** en arreglos chicos; *radix sort*, por su parte, ordena enteros en $O(n)$ sin comparar, a costa de usar memoria extra.

## Qué cubre

- *Insertion sort* y *bubble sort*, y por qué hacen exactamente tantos intercambios como inversiones tiene el arreglo.
- *Radix sort* para enteros, con cubetas de 8 bits.
- Cuándo conviene cada uno frente a `sort`.

## Intuición

El `sort` de C++ resuelve casi todo, entonces, ¿para qué estudiamos estos algoritmos? Porque en algunos problemas **su comportamiento es la respuesta**:

- Un problema que pregunta "¿cuántos intercambios de elementos adyacentes hacen falta para ordenar?" es, literalmente, contar cuántas veces actuaría la burbuja.
- Si los números son enteros de 32 bits y tenemos millones de ellos, *radix sort* le gana a `sort`, ya que hace cuatro pasadas lineales en lugar de $\log n$ comparaciones por elemento.

## Concepto

### Inversiones

Una **inversión** es un par de posiciones $i < j$ con $a_i > a_j$. Notemos que, al intercambiar dos elementos **adyacentes** que están en mal orden, eliminamos **exactamente una** inversión y no creamos ninguna otra. Por lo que:

$$\text{intercambios de burbuja o inserción} = \text{inversiones del arreglo}$$

Para un arreglo ordenado de forma decreciente tenemos $\binom{n}{2}$ inversiones, que es el peor caso: $O(n^2)$ intercambios.

- ***Insertion sort***: mantenemos ordenado el prefijo `a[0..i-1]` y hundimos `a[i]` hacia su lugar. Es rápido si el arreglo está **casi ordenado**, ya que cuesta $O(n + \text{inversiones})$.
- ***Bubble sort***: en cada pasada comparamos vecinos y llevamos el mayor restante al final. Si una pasada no cambia nada, terminamos antes.

### *Radix sort* (LSD)

Ordenamos **por dígitos**, del menos significativo al más significativo, usando en cada pasada un ordenamiento por conteo **estable**. Con enteros de 32 bits y dígitos de 8 bits tenemos 4 pasadas, cada una de $O(n + 256)$.

Notemos que la **estabilidad** es lo que hace que funcione: al ordenar por el segundo dígito, los que empatan conservan el orden que les dio el primero.

## Ejemplo resuelto

### Contar intercambios

**Problema.** Dado un arreglo de $n \le 5000$ enteros, ¿cuántos intercambios de elementos adyacentes necesita la burbuja para ordenarlo?

```cpp
#include <bits/stdc++.h>
using namespace std;

// Ordenamiento por inserción. Devuelve cuántos intercambios hizo,
// que es exactamente el número de inversiones del arreglo original.
long long insertion_sort(vector<int> &a) {
    long long intercambios = 0;
    for (int i = 1; i < (int)a.size(); i++) {
        int j = i;
        while (j > 0 && a[j - 1] > a[j]) {
            swap(a[j - 1], a[j]);
            intercambios++;
            j--;
        }
    }
    return intercambios;
}

// Burbuja: repite pasadas; cada pasada lleva el mayor restante hasta su lugar.
long long bubble_sort(vector<int> &a) {
    long long intercambios = 0;
    int n = a.size();
    bool cambio = true;
    for (int fin = n - 1; fin > 0 && cambio; fin--) {
        cambio = false;
        for (int j = 0; j < fin; j++) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                intercambios++;
                cambio = true;
            }
        }
    }
    return intercambios;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    vector<int> b = a;
    long long s1 = insertion_sort(a);
    long long s2 = bubble_sort(b);
    for (int i = 0; i < n; i++) cout << a[i] << " \n"[i + 1 == n];
    cout << s1 << " " << s2 << "\n";
    return 0;
}
```

Notemos que ambas funciones devuelven el mismo número. Si $n$ llegara a $2 \cdot 10^5$, tendríamos que contar las inversiones con *merge sort* o con un Fenwick (ver [Divide y vencerás](divide-y-venceras.md)).

### Ordenar un millón de enteros

```cpp
#include <bits/stdc++.h>
using namespace std;

// LSD radix sort: ordena enteros sin signo de 32 bits en 4 pasadas de 8 bits.
void radix_sort(vector<unsigned> &a) {
    vector<unsigned> tmp(a.size());
    for (int byte = 0; byte < 4; byte++) {
        int shift = 8 * byte;
        array<int, 257> cuenta{};
        for (unsigned x : a) cuenta[((x >> shift) & 255) + 1]++;
        for (int d = 0; d < 256; d++) cuenta[d + 1] += cuenta[d];   // inicio de cada cubeta
        for (unsigned x : a) tmp[cuenta[(x >> shift) & 255]++] = x;  // estable
        a.swap(tmp);
    }
}

int main() {
    int n;
    scanf("%d", &n);
    vector<unsigned> a(n);
    for (auto &x : a) scanf("%u", &x);
    radix_sort(a);
    for (int i = 0; i < n; i++) printf("%u%c", a[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
```

Cada pasada tiene dos recorridos: uno para contar cuántos elementos caen en cada cubeta y otro para colocarlos. Con una suma de prefijos, el arreglo `cuenta` pasa de "cuántos hay" a "dónde empieza cada cubeta". Para enteros **con signo**, sumamos `1 << 31` antes de ordenar (o invertimos el bit de signo) y lo restamos al final.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Increasing Array](https://cses.fi/problemset/task/1094) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Twins](https://codeforces.com/problemset/problem/160/A) | Codeforces 160A | 900 | voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Dragons](https://codeforces.com/problemset/problem/230/A) | Codeforces 230A | 1000 | voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Collecting Numbers](https://cses.fi/problemset/task/2216) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Laptops](https://codeforces.com/problemset/problem/456/A) | Codeforces 456A | 1100 | ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Sort the Array](https://codeforces.com/problemset/problem/451/B) | Codeforces 451B | 1300 | implementación, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Sagheer and Nubian Market](https://codeforces.com/problemset/problem/812/C) | Codeforces 812C | 1500 | búsqueda binaria, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Boxers](https://codeforces.com/problemset/problem/1203/E) | Codeforces 1203E | 1500 | voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Power of Points](https://codeforces.com/problemset/problem/1857/E) | Codeforces 1857E | 1500 | matemática, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Sorting Methods](https://cses.fi/problemset/task/1162) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Sonya and Problem Wihtout a Legend](https://codeforces.com/problemset/problem/713/C) | Codeforces 713C | 2300 | DP, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Array Splitting](https://codeforces.com/problemset/problem/1175/D) | Codeforces 1175D | 1900 | voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Usar burbuja con $n = 10^5$.** Son $10^{10}$ operaciones, así que usa `sort`; y para contar inversiones, *merge sort* o Fenwick.
- **Olvidar que *radix sort* necesita estabilidad.** Si en cada pasada colocas los elementos al revés o sin respetar el orden de llegada, el resultado sale mal.
- **Aplicar *radix sort* a números negativos o a `long long` sin adaptar.** Los `unsigned` de 32 bits no tienen ese problema; con signo tenemos que corregir el bit más alto, y para 64 bits hacen falta 8 pasadas.
- **Creer que *radix sort* siempre gana.** Con pocos elementos o con claves complejas (pares, *strings*), `sort` con un comparador es más simple y suficiente.
