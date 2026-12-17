# ¿Qué es la programación competitiva?

Es un deporte mental: nos dan problemas bien definidos, escribimos un programa que los resuelva y un **juez automático** lo prueba con muchos casos ocultos. Gana quien resuelve más problemas, más rápido o con mejor puntaje.

## Qué se entrena

| Habilidad | Ejemplo |
|---|---|
| Modelar el problema | Reconocer que una cuadrícula con paredes es un grafo |
| Elegir el algoritmo | Saber que con 200 000 elementos un doble bucle es demasiado lento |
| Implementar sin errores | Escribir un Dijkstra en 10 minutos que funcione a la primera |
| Depurar bajo presión | Encontrar por qué da *Wrong Answer* en el caso 17 |

## Un problema, en cuatro partes

1. **Enunciado**: la historia y lo que debemos calcular.
2. **Entrada y salida**: formato exacto.
3. **Límites**: tamaño de los datos, tiempo (típicamente 1–2 s) y memoria.
4. **Ejemplos**: casos pequeños con su respuesta.

!!! tip "Los límites te dicen el algoritmo"
    Si $n \le 10^5$, busquemos algo cercano a $O(n \log n)$. Si $n \le 20$, probablemente sirve probar todas las combinaciones. Aprender a leer esta pista es la mitad del juego, y lo desarrollamos en [Complejidad](../ioi/nivel-0/complejidad.md) y, con una regla para saber a ojo si tu idea cabe en el tiempo, en [Análisis de complejidad](analisis-complejidad.md#8-estimar-con-las-restricciones).

## Veredictos que vas a ver mucho

| Sigla | Significado | Qué hacer |
|---|---|---|
| AC | Aceptado | Celebremos y pasemos al siguiente |
| WA | Respuesta incorrecta | Busquemos un caso pequeño que rompa la solución |
| TLE | Tiempo excedido | El algoritmo es muy lento: cambiémoslo. Veamos cómo [estimar si pasará el límite](analisis-complejidad.md#pasara-el-limite-de-tiempo-una-regla-a-simple-vista) |
| MLE | Memoria excedida | Usemos menos memoria (arreglos más chicos) |
| RE | Error en ejecución | Revisemos índices fuera de rango, división entre cero, recursión muy profunda |
| CE | Error de compilación | Leamos el mensaje del compilador |

## Los dos mundos de esta guía

|  | **IOI** (olimpiadas escolares) | **ICPC** (universitario) |
|---|---|---|
| Participas | Solo | En equipo de 3 |
| Computadoras | Una por persona | **Una por equipo** |
| Puntaje | Por subtareas: se puede ganar puntaje parcial | Un problema está resuelto o no; cuenta el tiempo |
| Quién entra | Estudiantes de colegio | Estudiantes universitarios |
| Duración típica | 5 horas por día | 5 horas |

Los fundamentos (C++, complejidad, grafos, DP) son los mismos. Lo que cambia es el **formato** y, por lo tanto, cómo entrenamos. Por eso hay dos tracks.

!!! question "¿Necesito ser bueno en matemática?"
    No para empezar. Con aritmética, lógica y ganas de practicar llegamos lejos. La matemática (combinatoria, teoría de números) la vamos aprendiendo sobre la marcha y pesa más en los niveles altos.
