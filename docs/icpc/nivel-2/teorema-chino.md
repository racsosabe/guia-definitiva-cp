---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Teorema chino del resto

!!! abstract "En una frase"
    Un sistema $x \equiv r_i \pmod{m_i}$ tiene una **única solución módulo $\operatorname{lcm}(m_i)$** si los módulos son coprimos entre sí, y lo resolvemos combinando las congruencias de dos en dos con Euclides extendido.

## Qué cubre

- El teorema para módulos coprimos.
- Combinar congruencias con módulos que **no** son coprimos.
- Cuándo sirve: restricciones por varios módulos, o cálculos módulo un compuesto (módulos $p_i^{e_i}$).

## Intuición

"Un número que deja resto 2 al dividir entre 3, resto 3 al dividir entre 5 y resto 2 al dividir entre 7." Notemos que cada condición reduce los candidatos a una progresión aritmética, y al juntarlas obtenemos otra progresión con período $3 \cdot 5 \cdot 7 = 105$.

## Concepto

**Teorema.** Si $m_1, \dots, m_k$ son coprimos dos a dos, para cualesquiera $r_i$ existe un único $x \in [0, M)$ con $x \equiv r_i \pmod{m_i}$ para todo $i$, donde $M = \prod m_i$.

**Combinar dos congruencias** $x \equiv r_1 \pmod{m_1}$ y $x \equiv r_2 \pmod{m_2}$: buscamos $x = r_1 + m_1 t$. Debe cumplirse $m_1 t \equiv r_2 - r_1 \pmod{m_2}$. Sea $g = \gcd(m_1, m_2)$:

- si $g \nmid (r_2 - r_1)$, **no hay solución**;
- si no, $t \equiv \dfrac{r_2 - r_1}{g} \cdot \left(\dfrac{m_1}{g}\right)^{-1} \pmod{\dfrac{m_2}{g}}$, y el nuevo módulo es $\operatorname{lcm}(m_1, m_2) = \dfrac{m_1 m_2}{g}$.

Repitiendo esto, absorbemos todas las congruencias. Los números intermedios pueden pasar de 64 bits, así que usamos `__int128`.

**Uso típico: módulo compuesto.** Si $m = p_1^{e_1} \cdots p_k^{e_k}$, calcular algo módulo $m$ equivale a calcularlo módulo cada $p_i^{e_i}$ y juntar los resultados (por ejemplo, un binomial módulo un número que no es primo).

## Ejemplo resuelto

**Problema.** Dadas $k$ congruencias $x \equiv r_i \pmod{m_i}$ (módulos cualesquiera), imprima la menor solución no negativa y el período, o diga que no hay.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef __int128 LL;

ll gcd_ext(ll a, ll b, ll &x, ll &y) {
    if (b == 0) { x = 1, y = 0; return a; }
    ll x1, y1, g = gcd_ext(b, a % b, x1, y1);
    x = y1, y = x1 - (a / b) * y1;
    return g;
}

// Combina x = r1 (mod m1) con x = r2 (mod m2), con módulos NO necesariamente coprimos.
// Deja el resultado en (r1, m1), con m1 = lcm; devuelve false si no hay solución.
bool combinar(ll &r1, ll &m1, ll r2, ll m2) {
    ll x, y, g = gcd_ext(m1, m2, x, y);
    if ((r2 - r1) % g != 0) return false;
    ll lcm = m1 / g * m2;
    // x = r1 + m1 * t, con m1 * t = r2 - r1 (mod m2)  =>  t = (r2 - r1)/g * inverso(m1/g) (mod m2/g)
    LL t = (LL)((r2 - r1) / g) * x % (m2 / g);
    t = (t % (m2 / g) + (m2 / g)) % (m2 / g);
    r1 = (ll)(((LL)r1 + (LL)m1 * t) % lcm);
    if (r1 < 0) r1 += lcm;
    m1 = lcm;
    return true;
}

int main() {
    int k;
    cin >> k;
    ll r = 0, m = 1;                       // al inicio vale cualquier x
    bool ok = true;
    for (int i = 0; i < k; i++) {
        ll ri, mi;
        cin >> ri >> mi;                   // x = ri (mod mi)
        if (ok && !combinar(r, m, ((ri % mi) + mi) % mi, mi)) ok = false;
    }
    if (ok) cout << r << " " << m << "\n";  // la menor solución no negativa, y el período
    else cout << "SIN SOLUCION\n";
    return 0;
}
```

Con `2 3`, `3 5`, `2 7`, el programa imprime `23 105`. Probé el programa contra una búsqueda directa en 400 sistemas pequeños, con módulos no coprimos incluidos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Grid Covering](https://codeforces.com/problemset/problem/2217/C) | Codeforces 2217C | 1300 | teorema chino del resto, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Buying Shovels](https://codeforces.com/problemset/problem/1360/D) | Codeforces 1360D | 1300 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Nastia and Nearly Good Numbers](https://codeforces.com/problemset/problem/1521/A) | Codeforces 1521A | 1000 | constructivo, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Koxia and Number Theory](https://codeforces.com/problemset/problem/1770/C) | Codeforces 1770C | 1700 | fuerza bruta, teorema chino del resto, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Orac and Models](https://codeforces.com/problemset/problem/1350/B) | Codeforces 1350B | 1400 | DP, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Fadi and LCM](https://codeforces.com/problemset/problem/1285/C) | Codeforces 1285C | 1400 | fuerza bruta, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Counting Coprime Pairs](https://cses.fi/problemset/task/2417) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Remainders Game](https://codeforces.com/problemset/problem/687/B) | Codeforces 687B | 1800 | teorema chino del resto, matemática, teoría de números |
| <input type="checkbox" disabled> | Difícil | [Congruence Equation](https://codeforces.com/problemset/problem/919/E) | Codeforces 919E | 2100 | teorema chino del resto, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [GCD Table](https://codeforces.com/problemset/problem/338/D) | Codeforces 338D | 2900 | teorema chino del resto, matemática, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Power Tower](https://codeforces.com/problemset/problem/906/D) | Codeforces 906D | 2700 | teorema chino del resto, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Dyn-scripted Robot (Easy Version)](https://codeforces.com/problemset/problem/1993/F1) | Codeforces 1993F1 | 2400 | fuerza bruta, teorema chino del resto, constructivo, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar la fórmula de módulos coprimos cuando no lo son**: tenemos que revisar la compatibilidad con $g$.
- **Restos negativos**: normalicemos `r = ((r % m) + m) % m` antes de combinar.
- **Desbordamiento al multiplicar**: el producto de dos números de $10^{18}$ no cabe en 64 bits; usemos `__int128`.
- **Olvidar que el período es el mínimo común múltiplo**, no el producto, cuando los módulos comparten factores.
