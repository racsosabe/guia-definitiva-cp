---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Lema de Burnside

!!! abstract "En una frase"
    Para contar configuraciones **distintas salvo simetría** (collares que se pueden rotar o voltear, tableros que se pueden girar), el **lema de Burnside** nos dice que el número de órbitas es el promedio, sobre las simetrías, de las configuraciones que cada una deja fijas.

## Qué cubre

- El enunciado del lema y por qué evita contar a mano.
- Collares con rotaciones (y reflexiones) en tiempo logarítmico.
- Cómo adaptarlo a tableros y a otros grupos de simetría.

## Intuición

Supongamos que queremos contar las formas de colorear $n$ cuentas en círculo con $k$ colores, **considerando iguales** dos collares que se obtienen rotando. Si contamos las $k^n$ coloraciones, cada collar se cuenta varias veces (hasta $n$). Pero dividir entre $n$ **no** funciona, porque algunos collares tienen simetría propia (se repiten menos veces). Justo eso es lo que Burnside corrige.

## Concepto

Sea $G$ un grupo de simetrías que actúa sobre un conjunto $X$ de configuraciones. Entonces:

$$\#\text{órbitas} = \frac{1}{|G|} \sum_{g \in G} \bigl|\,\text{Fix}(g)\,\bigr|$$

donde $\text{Fix}(g)$ son las configuraciones que $g$ no cambia.

### Collares con rotaciones

La rotación por $r$ posiciones parte las $n$ cuentas en $\gcd(n, r)$ **ciclos**, y una coloración queda fija si cada ciclo es de un solo color: $|\text{Fix}| = k^{\gcd(n, r)}$.

$$\#\text{collares} = \frac{1}{n} \sum_{r=0}^{n-1} k^{\gcd(n, r)} = \frac{1}{n} \sum_{d \mid n} \varphi(d)\, k^{n/d}$$

(agrupando por $d = n / \gcd(n, r)$, hay $\varphi(d)$ rotaciones con esa propiedad). Con esto, resolvemos $n$ de hasta $10^9$ o más en $O(\sqrt{n}\,\log)$.

### Con reflexiones

Hay $n$ reflexiones más, y el grupo tiene $2n$ elementos.

- Si $n$ es **impar**: cada reflexión tiene $(n+1)/2$ ciclos.
- Si $n$ es **par**: $n/2$ reflexiones tienen $n/2 + 1$ ciclos (pasan por dos cuentas) y $n/2$ tienen $n/2$ ciclos.

### Otros grupos

La receta es siempre la misma: enumeramos los elementos del grupo, contamos los **ciclos** de cada uno sobre las "posiciones" y usamos $k^{\text{ciclos}}$. Para el cubo (24 rotaciones), un tablero $n \times n$ (4 rotaciones) o los *grafos con $n$ vértices salvo isomorfismo* (grupo $S_n$), clasificamos los elementos por su **estructura de ciclos**.

## Ejemplo resuelto

**Problema.** Cuente los collares de $n$ cuentas con $k$ colores, salvo rotaciones (o rotaciones y reflexiones), módulo $10^9 + 7$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Lema de Burnside: el número de órbitas (configuraciones distintas salvo simetría) es el PROMEDIO, sobre las simetrías g,
// de la cantidad de configuraciones que g deja fijas.   #órbitas = (1/|G|) * sum_g fix(g).
// Collares de n cuentas y k colores, salvo rotaciones y (opcionalmente) reflexiones. Módulo un primo.
// Las n rotaciones se agrupan por d = n / gcd(n, r): hay phi(d) rotaciones con gcd(n, r) = n / d, y cada una tiene n / d ciclos.
const ll MOD = 1000000007;
ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

int main() {
    ll n, k;
    int con_reflexiones;
    scanf("%lld %lld %d", &n, &k, &con_reflexiones);
    vector<ll> divisores;
    for (ll d = 1; d * d <= n; d++)
        if (n % d == 0) {
            divisores.push_back(d);
            if (d != n / d) divisores.push_back(n / d);
        }
    ll suma = 0;
    for (ll e : divisores) {
        ll fi = e, x = e;                                  // phi(e) por factorización
        for (ll p = 2; p * p <= x; p++)
            if (x % p == 0) {
                while (x % p == 0) x /= p;
                fi -= fi / p;
            }
        if (x > 1) fi -= fi / x;
        suma = (suma + fi % MOD * pot(k, n / e)) % MOD;    // phi(e) rotaciones, cada una con n/e ciclos
    }
    ll orden = n;
    if (con_reflexiones) {
        // n reflexiones. Si n es impar: cada una tiene (n+1)/2 ciclos. Si n es par: n/2 con n/2+1 ciclos y n/2 con n/2 ciclos.
        if (n % 2) suma = (suma + n % MOD * pot(k, (n + 1) / 2)) % MOD;
        else suma = (suma + n / 2 % MOD * pot(k, n / 2 + 1) + n / 2 % MOD * pot(k, n / 2)) % MOD;
        orden = 2 * n;
    }
    printf("%lld\n", suma * pot(orden, MOD - 2) % MOD);
    return 0;
}
```

Comprobé el programa contra una enumeración de todas las coloraciones con su forma canónica en 200 casos pequeños ($n \le 7$, $k \le 3$, con y sin reflexiones); con $n = k = 10^9$ responde instantáneamente.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Pashmak and Flowers](https://codeforces.com/problemset/problem/459/B) | Codeforces 459B | 1300 | combinatoria, implementación, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [AND 0, Sum Big](https://codeforces.com/problemset/problem/1514/B) | Codeforces 1514B | 1200 | máscaras de bits, combinatoria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Divisible Pairs](https://codeforces.com/problemset/problem/1931/D) | Codeforces 1931D | 1300 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Advertising Agency](https://codeforces.com/problemset/problem/1475/E) | Codeforces 1475E | 1600 | combinatoria, matemática, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Good Triples](https://codeforces.com/problemset/problem/1907/E) | Codeforces 1907E | 1600 | fuerza bruta, combinatoria, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Two Arrays](https://codeforces.com/problemset/problem/1288/C) | Codeforces 1288C | 1600 | combinatoria, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Modular Stability](https://codeforces.com/problemset/problem/1359/E) | Codeforces 1359E | 2000 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D) | Codeforces 449D | 2400 | máscaras de bits, combinatoria, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Number of Subsequences](https://codeforces.com/problemset/problem/1426/F) | Codeforces 1426F | 2000 | combinatoria, DP, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Vowels](https://codeforces.com/problemset/problem/383/E) | Codeforces 383E | 2700 | combinatoria, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Sky Full of Stars](https://codeforces.com/problemset/problem/997/C) | Codeforces 997C | 2500 | combinatoria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [On the Bench](https://codeforces.com/problemset/problem/840/C) | Codeforces 840C | 2500 | combinatoria, DP <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

!!! note "Sobre estas filas"
    En CSES y Codeforces casi no hay problemas que exijan Burnside de forma explícita. Estas filas son de **conteo combinatorio** de dificultad creciente (la base para aplicar el lema), y no he comprobado que alguna requiera el lema. Los problemas de collares y de tableros salvo simetría aparecen sobre todo en regionales y en el *gym*.

## Errores comunes

- **Dividir entre el módulo $|G|$ sin inverso modular**: usemos el inverso de $|G|$ (el módulo debe ser primo y no dividir a $|G|$).
- **Contar ciclos mal** en las reflexiones: depende de la paridad de $n$.
- **Sumar sobre $r$ hasta $n$** cuando $n$ es enorme: agrupemos por divisores con $\varphi$.
- **Confundir "iguales salvo rotación" con "iguales salvo rotación y reflexión"**: el grupo cambia.
- **Olvidar la identidad**: contribuye $k^n$.
