# Notebook del equipo

En muchos regionales se permite llevar material impreso (por ejemplo, un cuaderno de código). **Leamos las reglas de nuestro regional (en Perú, las de la PUCP) para saber qué se permite y cuántas páginas.**

## Qué incluir

- Grafos: BFS, DFS, Dijkstra, DSU, orden topológico, flujo.
- Estructuras de datos: Fenwick, *segment tree*, *sparse table*.
- Matemática: potencia modular, criba, inverso modular, combinatoria.
- Strings: hashing, KMP o función Z.
- Geometría: producto cruz, envolvente convexa.
- Un resumen de errores comunes (desbordamiento, índices, inicialización).

!!! warning "Se teclea desde cero"
    El notebook va **impreso**: en el concurso no podemos copiar y pegar de él, así que cada algoritmo lo escribimos de nuevo con el teclado. Por eso conviene que sea corto y que ya lo hayamos tecleado muchas veces en práctica. Esa es también la razón por la que esta guía no recomienda una plantilla de inicio.

## Reglas para un buen notebook

1. **Solo código que probaste.** Un código sin probar en nuestro notebook es una trampa.
2. **Corto y legible.** Si no cabe en la hoja, no sirve.
3. **Mismos nombres de variables en todo el notebook.**
4. **Ordenado por tema** con un índice al inicio.
5. **Actualicémoslo después de cada práctica.**

## Ejemplo: potencia rápida

```cpp
// a^b mod m, en O(log b)
ll power(ll a, ll b, ll m) {
    ll r = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1) r = r * a % m;
        a = a * a % m;
        b >>= 1;
    }
    return r;
}
```

!!! note "Se necesita `ll` en el módulo"
    `r * a` y `a * a` pueden pasar de 32 bits. Con $m$ hasta unos $10^9$ cabe en `long long`.

## Checklist

- [ ] 10 algoritmos de grafos y árboles
- [ ] 5 estructuras de datos
- [ ] Sección de matemática
- [ ] Sección de strings y geometría
- [ ] Probé cada algoritmo en un problema real antes de incluirlo
