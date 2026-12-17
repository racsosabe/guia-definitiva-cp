---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL7"
---

# Gramáticas (BNF) y análisis de expresiones

!!! abstract "En una frase"
    Una gramática en notación BNF describe con reglas qué cadenas son válidas, y podemos convertirla casi línea por línea en un programa recursivo que las lee y las evalúa.

## Qué cubre

- Leer una gramática simple escrita en la notación de Backus-Naur (BNF).
- El árbol de derivación y por qué la gramática decide las prioridades de los operadores.
- Análisis descendente recursivo: una función por regla.
- Evaluar expresiones con paréntesis, suma, resta, multiplicación y signo menos.

## Intuición

Los enunciados a veces definen un formato con una gramática en vez de con palabras. Por ejemplo, "una expresión es un término, o una expresión seguida de `+` y un término". Esa frase podemos escribirla con símbolos, y eso se llama **BNF**. Entenderla es lo único que el sílabo de la IOI pide de gramáticas.

Pero la utilidad práctica es mayor: si sabemos leer una gramática, sabemos **programar** el análisis de lo que describe, sin parches.

## Concepto

### La notación BNF

Una gramática es un conjunto de **reglas**. Cada regla dice cómo se escribe un símbolo (entre `<` y `>`) a partir de otros símbolos y de texto fijo (entre comillas):

```text
<expr>    ::= <termino> | <expr> "+" <termino> | <expr> "-" <termino>
<termino> ::= <factor>  | <termino> "*" <factor>
<factor>  ::= <numero>  | "(" <expr> ")" | "-" <factor>
```

- `::=` se lee "se define como".
- `|` separa alternativas: o una cosa, o la otra.
- Una regla puede nombrarse a sí misma: es una definición **recursiva**.

Para saber si una cadena es válida, intentamos **derivarla** desde el símbolo inicial. El resultado es un **árbol de derivación**: la raíz es `<expr>` y las hojas son los símbolos de la cadena.

### La gramática fija las prioridades

Fijémonos en que la multiplicación está **más abajo** que la suma. Por eso en `2 + 3 * 4` el producto se agrupa primero: `3 * 4` es un `<termino>`, y recién después se suma. Así, no hace falta una tabla de prioridades, porque la estructura de la gramática ya la contiene.

### Del BNF al código: el análisis recursivo

La técnica se llama **análisis descendente recursivo**:

1. Cada símbolo `<x>` se convierte en una función `x()`.
2. Cada alternativa decide con qué carácter empieza (el siguiente a leer).
3. Un símbolo dentro de otra regla se convierte en una llamada a su función.
4. Una variable global `pos` guarda en qué carácter va la lectura.

Una regla con recursión **por la izquierda** (como `<expr> ::= <expr> "+" <termino>`) no podemos escribirla tal cual, porque `expr()` se llamaría a sí misma sin consumir nada, para siempre. Entonces la reemplazamos por un **bucle**: leemos un `<termino>` y, mientras el siguiente carácter sea `+` o `-`, leemos otro `<termino>` y acumulamos el resultado.

## Ejemplo resuelto

**Problema.** Dada una expresión con enteros no negativos, paréntesis, `+`, `-`, `*` y signo menos unario, imprima su valor. Los espacios se ignoran.

```cpp
#include <bits/stdc++.h>
using namespace std;

/*
  Gramática (BNF) de las expresiones:
      <expr>   ::= <termino> | <expr> "+" <termino> | <expr> "-" <termino>
      <termino>::= <factor>  | <termino> "*" <factor>
      <factor> ::= <numero>  | "(" <expr> ")" | "-" <factor>
*/
string s;       // la expresión, sin espacios
size_t pos;     // posición actual en s

long long expr();

long long factor() {
    if (s[pos] == '-') {                       // "-" <factor>
        pos++;
        return -factor();
    }
    if (s[pos] == '(') {                       // "(" <expr> ")"
        pos++;
        long long v = expr();
        pos++;                                 // se salta el ")"
        return v;
    }
    long long v = 0;                           // <numero>
    while (pos < s.size() && isdigit(s[pos])) v = v * 10 + (s[pos++] - '0');
    return v;
}

long long termino() {
    long long v = factor();
    while (pos < s.size() && s[pos] == '*') {  // la recursión por la izquierda se vuelve un bucle
        pos++;
        v *= factor();
    }
    return v;
}

long long expr() {
    long long v = termino();
    while (pos < s.size() && (s[pos] == '+' || s[pos] == '-')) {
        char op = s[pos++];
        long long w = termino();
        v = (op == '+') ? v + w : v - w;
    }
    return v;
}

int main() {
    string linea;
    getline(cin, linea);
    for (char c : linea)
        if (c != ' ') s += c;                  // se ignoran los espacios
    pos = 0;
    printf("%lld\n", expr());
    return 0;
}
```

Con `2 + 3 * 4` imprime `14`. Con `(2 + 3) * 4` imprime `20`. Con `-(1 - 5) * 2` imprime `8`.

!!! note "Orden de las llamadas"
    Veamos cómo se evalúa `2 + 3 * 4`: `expr` llama a `termino`, que llama a `factor` y lee el `2`. Como el siguiente carácter es `+`, `termino` termina y `expr` lee otro `termino`: este lee el `3`, ve el `*` y lee el `4`. El producto `12` se calcula **antes** de que `expr` lo sume al `2`.

## Otros usos de las gramáticas

- **Comprobar si una cadena pertenece al lenguaje.** La gramática `<S> ::= "" | "(" <S> ")" <S>` describe los paréntesis bien balanceados. La función correspondiente devuelve `true` si leyó la cadena completa sin error.
- **Contar cuántas cadenas genera una gramática**, con programación dinámica sobre el largo.
- **Leer formatos de entrada** que traen una estructura anidada, como listas dentro de listas.

!!! info "Lo que el sílabo deja fuera"
    Las máquinas de estados finitos, las expresiones regulares y las gramáticas libres de contexto como teoría formal están fuera de foco. Lo que se espera es leer y usar una gramática sencilla, que es lo de esta página.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Borze](https://codeforces.com/problemset/problem/32/B) | Codeforces 32B | 800 | análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Fácil | [Text Document Analysis](https://codeforces.com/problemset/problem/723/B) | Codeforces 723B | 1100 | análisis de expresiones, implementación, strings |
| <input type="checkbox" disabled> | Fácil | [Email address](https://codeforces.com/problemset/problem/41/C) | Codeforces 41C | 1300 | análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Medio | [Replace To Make Regular Bracket Sequence](https://codeforces.com/problemset/problem/612/C) | Codeforces 612C | 1400 | estructuras de datos, análisis de expresiones, matemática |
| <input type="checkbox" disabled> | Medio | [Catch Overflow!](https://codeforces.com/problemset/problem/1175/B) | Codeforces 1175B | 1600 | estructuras de datos, análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Medio | [Bracket Sequence](https://codeforces.com/problemset/problem/223/A) | Codeforces 223A | 1700 | estructuras de datos, análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Difícil | [Longest Regular Bracket Sequence](https://codeforces.com/problemset/problem/5/C) | Codeforces 5C | 1900 | constructivo, estructuras de datos, DP, voraz, ordenamiento, strings |
| <input type="checkbox" disabled> | Difícil | [Bitwise Formula](https://codeforces.com/problemset/problem/778/B) | Codeforces 778B | 1800 | máscaras de bits, fuerza bruta, DFS, análisis de expresiones, implementación |
| <input type="checkbox" disabled> | Difícil | [Vanya and Brackets](https://codeforces.com/problemset/problem/552/E) | Codeforces 552E | 2100 | fuerza bruta, DP, análisis de expresiones, voraz, implementación, strings |
| <input type="checkbox" disabled> | Muy difícil | [Bracket Sequences II](https://cses.fi/problemset/task/2187) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Try and Catch](https://codeforces.com/problemset/problem/195/C) | Codeforces 195C | 1800 | análisis de expresiones, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Corporation Mail](https://codeforces.com/problemset/problem/56/C) | Codeforces 56C | 1700 | estructuras de datos, análisis de expresiones, implementación <!-- sugerido por etiquetas: revisar --> |


## Errores comunes

- Escribir `expr` con recursión por la izquierda: la función se llama a sí misma sin avanzar y la pila se desborda. Usemos un bucle.
- No avanzar `pos` al leer un carácter, y quedarse en un bucle infinito.
- Evaluar de derecha a izquierda: `10 - 3 - 2` debe dar $5$, no $9$. El bucle acumula de izquierda a derecha.
- Olvidar el signo menos unario (`-(3 + 1)`) o los espacios que el enunciado permite.
- Entradas con anidación muy profunda: cada paréntesis es una llamada recursiva, así que $10^6$ paréntesis desbordan la pila.
