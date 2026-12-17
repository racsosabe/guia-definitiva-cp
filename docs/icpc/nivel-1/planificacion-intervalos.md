---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "Fuera del sílabo"
---

# Planificación de intervalos y de tareas con plazo

!!! abstract "En una frase"
    Veremos dos problemas voraces clásicos: repartir actividades en el **mínimo de salas** (*interval partitioning*) y ordenar tareas con fecha límite para minimizar el **mayor atraso** (*minimizing lateness*).

## Qué cubre

- *Interval partitioning*: cuántas salas hacen falta.
- *Minimizing lateness*: en qué orden hacer tareas con plazo.
- Cómo se justifica cada regla voraz.

## Intuición

En [Voraz](voraz.md) vimos el problema de **elegir el máximo de actividades compatibles** (ordenar por hora de término). Ahora veamos dos variantes con otra pregunta:

- *Interval partitioning*: **todas** las actividades se deben hacer; ¿cuántas salas necesitamos?
- *Minimizing lateness*: todas las tareas se hacen, una tras otra; cada una tiene un plazo. ¿En qué orden las hacemos para que el **peor atraso** sea lo menor posible?

## Concepto

### *Interval partitioning*

Procesamos las actividades **por hora de inicio**. Cada sala recuerda cuándo termina su actividad actual. Cuando llega una actividad:

- si alguna sala ya terminó, **reutilizamos** la que se libera primero;
- si no, **abrimos** una sala nueva.

Con una cola de prioridad con las horas de término, el costo es $O(n \log n)$.

**Por qué es óptimo.** Sea $k$ el número de salas abiertas al final. La sala $k$ se abrió porque, en ese instante, las otras $k - 1$ estaban ocupadas, por lo que hay $k$ actividades que se solapan en un mismo momento. Lo que significa que ninguna asignación puede usar menos de $k$ salas, y la respuesta es la **profundidad máxima** (el mayor solapamiento).

### *Minimizing lateness*

Una tarea $i$ dura $d_i$ y tiene plazo $p_i$. Si termina en el tiempo $f_i$, su atraso es $\max(0, f_i - p_i)$. La regla es **Earliest Deadline First**: hacemos las tareas **por plazo creciente**, sin pausas.

**Por qué es óptimo (argumento de intercambio).** Supongamos que en un orden hay dos tareas **consecutivas** $x$ e $y$ con $p_x > p_y$ (la de plazo mayor va antes). Si las intercambiamos, el mayor atraso **no empeora**: $y$ termina antes de lo que terminaba, y $x$ termina cuando antes terminaba $y$; como su plazo es mayor que el de $y$, su atraso nuevo no supera el atraso anterior de $y$. Repitiendo esto, llegamos al orden por plazo sin empeorar nada.

## Ejemplo resuelto

### Salas

**Problema.** $n$ actividades $[ini, fin)$. Imprima el mínimo de salas para hacerlas todas (una sala puede empezar una actividad en el mismo instante en que termina otra).

```cpp
#include <bits/stdc++.h>
using namespace std;

// Interval partitioning: mínimo de salas para atender todas las actividades [ini, fin).
int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> act(n);
    for (auto &[ini, fin] : act) cin >> ini >> fin;
    sort(act.begin(), act.end());                          // por inicio

    priority_queue<int, vector<int>, greater<int>> fin_sala;   // fin de la actividad actual de cada sala
    for (auto [ini, fin] : act) {
        if (!fin_sala.empty() && fin_sala.top() <= ini) fin_sala.pop();   // reutilizar la sala que primero se libera
        fin_sala.push(fin);                                // si no había sala libre, esto abre una nueva
    }
    cout << fin_sala.size() << "\n";
    return 0;
}
```

### Atraso mínimo

**Problema.** $n$ tareas, cada una con duración y plazo, que se hacen en secuencia desde el tiempo 0. Imprima el menor valor posible del mayor atraso.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Minimizing lateness: n tareas con duración y fecha límite; se hacen una tras otra
// sin pausas desde el tiempo 0. Se minimiza el mayor atraso.
int main() {
    int n;
    cin >> n;
    vector<pair<long long, long long>> t(n);               // (fecha límite, duración)
    for (auto &[limite, dur] : t) cin >> dur >> limite;
    sort(t.begin(), t.end());                              // Earliest Deadline First

    long long reloj = 0, peor = 0;
    for (auto [limite, dur] : t) {
        reloj += dur;
        peor = max(peor, reloj - limite);                  // atraso = lo que se pasó de la fecha límite
    }
    cout << peor << "\n";
    return 0;
}
```

Ordenamos por plazo y vamos acumulando el reloj. Si todas las tareas terminan a tiempo, la respuesta es $0$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Room Allocation](https://cses.fi/problemset/task/1164) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Reading Books](https://cses.fi/problemset/task/1631) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Matryoshkas](https://codeforces.com/problemset/problem/1790/D) | Codeforces 1790D | 1200 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Tasks and Deadlines](https://cses.fi/problemset/task/1630) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Movie Festival II](https://cses.fi/problemset/task/1632) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Digital Logarithm](https://codeforces.com/problemset/problem/1728/C) | Codeforces 1728C | 1400 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Buying gifts](https://codeforces.com/problemset/problem/1801/B) | Codeforces 1801B | 1800 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Money Buys Less Happiness Now ](https://codeforces.com/problemset/problem/1974/G) | Codeforces 1974G | 2000 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Too Many Segments (hard version)](https://codeforces.com/problemset/problem/1249/D2) | Codeforces 1249D2 | 1800 | estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Money Transfers](https://codeforces.com/problemset/problem/675/C) | Codeforces 675C | 2100 | constructivo, estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Predicting Popularity](https://codeforces.com/problemset/problem/2145/E) | Codeforces 2145E | 2100 | búsqueda binaria, estructuras de datos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Antenna Coverage](https://codeforces.com/problemset/problem/1253/E) | Codeforces 1253E | 2200 | estructuras de datos, DP, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Usar el criterio equivocado**: ordenar por duración o por holgura (`plazo - duración`) en *minimizing lateness* no es correcto; es **solo el plazo**.
- **Comparar con `<` en lugar de `<=` al reutilizar una sala**: si una actividad puede empezar justo cuando otra termina, la sala se libera con `fin <= ini`.
- **Olvidar que `priority_queue` es un máximo**: para sacar la menor hora de término tenemos que usar `greater<int>`.
- **Mezclar problemas**: "máximo de actividades compatibles" (ordenar por fin) no es lo mismo que "mínimo de salas" (ordenar por inicio).
