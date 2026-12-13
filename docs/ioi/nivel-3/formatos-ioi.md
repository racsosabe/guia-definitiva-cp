---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "PF5"
---

# Formatos de la IOI: subtareas, interactivos y más

!!! abstract "En una frase"
    La IOI no solo pide resolver un problema: cambia el **formato** de varias maneras, y conocerlas de antemano evita perder puntos por detalles técnicos.

## Qué cubre

- Subtareas y puntaje parcial.
- Problemas interactivos.
- Problemas de solo salida (*output-only*).
- Problemas de comunicación.
- Cómo practicarlos.

## Subtareas y puntaje parcial

Cada problema se divide en **subtareas**: casos con límites más chicos o con condiciones especiales (por ejemplo, "el grafo es un árbol" o "$n \le 20$"). Se obtiene el puntaje de la subtarea solo si **todos** sus casos pasan.

Estrategia:

1. Lee todas las subtareas antes de pensar.
2. Escribe primero la fuerza bruta (suele dar la primera subtarea).
3. Para cada subtarea siguiente, pregúntate qué restricción extra te permite una solución más rápida.
4. Mantén las soluciones parciales funcionando; la versión final debe incluir lo que ya pasaba.

## Problemas interactivos

Tu programa **conversa** con el juez: tú haces una pregunta, el juez responde, y así hasta que adivinas. La regla de oro: después de cada pregunta, **vacía la salida** (`endl` o `cout.flush()`); si no, el juez nunca la recibe y el programa se cuelga.

Ejemplo: el juez piensa un número $s$ entre 1 y $n$. Puedes preguntar `? x`; responde `SI` si $s \le x$ y `NO` en caso contrario. Cuando lo sepas, imprime `! s`. Es una búsqueda binaria con a lo sumo $\log_2 n$ preguntas.

```cpp
#include <bits/stdc++.h>
using namespace std;

#ifdef LOCAL
// Para probar sin juez: compila con -DLOCAL y el programa simula las respuestas.
const int SECRETO = 731;
string preguntar(int x) { return x >= SECRETO ? "SI" : "NO"; }
#else
string preguntar(int x) {
    cout << "? " << x << endl;   // endl vacía la salida
    string r;
    cin >> r;
    return r;
}
#endif

int main() {
    int n;
#ifdef LOCAL
    n = 1000;
#else
    cin >> n;
#endif
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (preguntar(mid) == "SI") hi = mid;
        else lo = mid + 1;
    }
    cout << "! " << lo << endl;
    return 0;
}
```

Compílalo con `-DLOCAL` para probar el algoritmo sin juez, e imprimirá `! 731`.

!!! warning "En un problema interactivo"
    No imprimas nada que no sea parte del protocolo (mensajes de depuración van a `cerr`, no a `cout`), y no leas más de lo que el juez enviará.

## Problemas de solo salida (*output-only*)

Te dan los archivos de entrada y tú envías **los archivos de salida**, sin código. Puedes usar cualquier método para obtenerlos: programas locales, heurísticas, cálculo a mano. Suele haber puntaje según qué tan buena sea la respuesta. Ahí importa tanto escribir pequeños programas auxiliares como razonar.

## Problemas de comunicación

Hay **dos programas** que cooperan con un canal limitado (por ejemplo, el primero ve los datos y envía pocos bits al segundo, que debe reconstruir algo). Son los más difíciles de entender al principio: lee el enunciado dos veces y dibuja el protocolo.

## Cómo practicarlos

- [ ] Resolver al menos un problema interactivo (Codeforces tiene muchos) y comprobar que vacías la salida
- [ ] Resolver una Fase 2 de la OPI marcando para cada problema qué subtareas logras
- [ ] Escribir un `LOCAL` de prueba como el de arriba para cada interactivo que resuelvas
- [ ] Hacer un problema de solo salida con un programa que genere el archivo de respuesta

## Errores comunes

- Olvidar vaciar la salida en un interactivo (el programa se queda esperando).
- Imprimir mensajes de depuración por la salida estándar en un interactivo.
- Entregar una versión que rompe una subtarea que antes pasaba.
- Dedicar toda la competencia a un problema sin sumar los puntos fáciles de los otros.
