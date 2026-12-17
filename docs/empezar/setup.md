# Setup de C++

Al terminar esta página tendremos **un programa en C++ funcionando en nuestra computadora**. Toma unos 15 minutos y no hace falta saber nada de terminales ni de programación.

!!! abstract "Lo que vas a lograr"
    1. Elegir cómo queremos programar (hay un camino que no pide instalar nada).
    2. Instalar lo necesario, y comprobar que funciona.
    3. Escribir, compilar y ejecutar tu primer programa.
    4. Saber qué hacer si algo sale mal.

## ¿Por qué C++? { #por-que-cpp }

Porque es el lenguaje de la **IOI** y del **ICPC**: es muy rápido y su biblioteca estándar (la STL) trae casi todo lo que necesitamos.

!!! info "En la OPI"
    Según la página oficial de la OPI (edición 2025), la **Fase 1** admite C++ o Python, pero la **Fase 2 es solo C++**. Si tu meta es llegar a la Fase 2, aprende C++ desde el inicio.

Python sirve para aprender la lógica al principio, pero se vuelve lento en problemas grandes. Por eso, si queremos competir en serio, mejor no lo usemos como lenguaje principal.

## Paso 0 · Elige tu camino { #paso-0 }

Los tres caminos llegan al mismo lugar. Elige el que te quede más cómodo; siempre podemos cambiar después.

<div class="grid cards" markdown>

-   :material-cloud-outline: **Sin instalar nada**

    ---

    Escribes el código en la página de un juez en línea, como [Codeforces](https://codeforces.com/) o [CSES](https://cses.fi/), y lo envías. Ideal para **probar hoy mismo**.

    [:octicons-arrow-right-24: Ver cómo](#sin-instalar)

-   :material-laptop: **Con CLion**

    ---

    Un programa con botones: escribes, pulsas ▶ y ves el resultado. **Ya trae el compilador**. Es lo más fácil si empiezas.

    [:octicons-arrow-right-24: Empezar con CLion](#paso-1)

-   :material-console: **Con la terminal**

    ---

    Instalas el compilador `g++` y escribes comandos. Es lo más parecido a un concurso, y funciona con cualquier editor.

    [:octicons-arrow-right-24: Empezar con la terminal](#paso-1)

</div>

!!! tip "No sabes cuál elegir"
    Empieza con **CLion**. Más adelante, prueba también la terminal: en concursos es útil saber compilar a mano.

### Sin instalar nada { #sin-instalar }

Puedes resolver problemas directo en el editor de un juez en línea, como [Codeforces](https://codeforces.com/) o [CSES](https://cses.fi/), sin instalar el compilador. Funciona bien para empezar. Instala algo local cuando quieras **probar con tus propias entradas** o depurar, que es en el momento en que más lo vas a necesitar.

## Paso 1 · Instala lo que necesitas { #paso-1 }

=== "CLion"

    CLion ya trae un compilador (MinGW en Windows), así que **no tienes que instalar nada más**.

    1. Descarga CLion desde [jetbrains.com/clion](https://www.jetbrains.com/clion/) e instálalo. JetBrains ofrece una licencia gratuita para uso no comercial y para estudiantes; mira las condiciones vigentes en su página.
    2. Descarga esta guía (en GitHub: botón **Code → Download ZIP**) o clónala con `git clone https://github.com/racsosabe/guia-definitiva-cp.git`.
    3. En CLion: **File → Open** y elige la carpeta `practica-cpp`.
    4. Si CLion te pregunta si confías en el proyecto, elige **Trust Project**.

    !!! success "¿Cómo sé que funcionó?"
        Abajo aparece una pestaña **CMake** sin mensajes en rojo, y arriba a la derecha una lista desplegable con el nombre `suma`. Si ves eso, ya puedes pasar al [Paso 2](#paso-2).

=== "Windows (terminal)"

    1. Descarga e instala [MSYS2](https://www.msys2.org/) (el instalador te lleva paso a paso).
    2. Abre **MSYS2 UCRT64** desde el menú Inicio y ejecuta:

        ```bash
        pacman -S mingw-w64-ucrt-x86_64-gcc
        ```

        Cuando pregunte `Proceed with installation? [Y/n]`, escribe `Y` y pulsa Enter.
    3. Agrega `C:\msys64\ucrt64\bin` al **PATH** (la lista de carpetas donde Windows busca programas):
        - Pulsa la tecla Windows y escribe **variables de entorno**; elige *Editar las variables de entorno del sistema*.
        - Botón **Variables de entorno…** → en *Variables de usuario* selecciona **Path** → **Editar** → **Nuevo**.
        - Escribe `C:\msys64\ucrt64\bin` y acepta todas las ventanas.
    4. **Cierra y vuelve a abrir** la terminal (PowerShell). Los cambios solo se ven en terminales nuevas.

    !!! success "¿Cómo sé que funcionó?"
        En PowerShell, escribe `g++ --version`. Debe responder con una línea que empieza con `g++.exe (...)` y termina con el número de versión.

=== "Linux"

    Abre una terminal e instala el compilador con el gestor de tu distribución:

    ```bash
    sudo apt install g++          # Ubuntu, Debian y derivadas
    sudo dnf install gcc-c++      # Fedora
    sudo pacman -S gcc            # Arch
    ```

    !!! success "¿Cómo sé que funcionó?"
        Escribe `g++ --version`. Debe mostrar una línea que empieza con `g++` y termina con el número de versión.

=== "macOS"

    1. Abre la app **Terminal** y ejecuta `xcode-select --install`. Sigue la ventana que aparece.
    2. Instala [Homebrew](https://brew.sh/) y luego, en la terminal, `brew install gcc`.

    !!! warning "En macOS, `g++` es en realidad Clang"
        El `g++` que viene con el sistema no trae `<bits/stdc++.h>`, que se usa mucho en esta guía. Por eso instalamos GCC con Homebrew y compilamos con `g++-14` (el número cambia según la versión instalada: mira cuál tienes con `ls $(brew --prefix)/bin | grep g++`).

    !!! success "¿Cómo sé que funcionó?"
        Escribe `g++-14 --version`. Debe responder con una línea que dice `Homebrew GCC`.

## Paso 2 · Escribe tu primer programa { #paso-2 }

Este programa lee dos números y escribe su suma. **No te preocupes por entender cada línea todavía**: [la introducción rápida a C++](cpp-intro.md) las explica una por una.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << "\n";
    return 0;
}
```

=== "En CLion"

    Ya está hecho: el proyecto `practica-cpp` trae este programa en `src/suma.cpp`. Ábrelo desde el panel izquierdo (**Project**).

    Para un problema nuevo, haz clic derecho sobre la carpeta `src` → **New → C/C++ Source File**, escríbele un nombre y luego usa **File → Reload CMake Project**.

=== "En la terminal"

    1. Crea una carpeta para practicar, por ejemplo `cp`, dentro de Documentos.
    2. Con tu editor (VS Code, el Bloc de notas, `nano`, el que prefieras), guarda el programa como **`suma.cpp`** dentro de esa carpeta.
    3. Crea otro archivo llamado **`entrada.txt`** en la misma carpeta, que contenga solo esto:

        ```text
        3 4
        ```

    4. **Abre una terminal dentro de esa carpeta** (siguiente sección).

### ¿Cómo abro una terminal en mi carpeta? { #abrir-terminal }

=== "Windows"

    Abre la carpeta en el Explorador de archivos, haz clic en la barra de direcciones (donde dice la ruta), escribe `powershell` y pulsa Enter. Se abre una terminal ya ubicada en esa carpeta.

    En Windows 11 también puedes hacer clic derecho dentro de la carpeta y elegir **Abrir en Terminal**.

=== "Linux"

    En el explorador de archivos, haz clic derecho dentro de la carpeta y elige **Abrir en terminal** (el nombre cambia según el entorno). O, desde cualquier terminal:

    ```bash
    cd ~/Documentos/cp
    ```

=== "macOS"

    Haz clic derecho sobre la carpeta en el Finder y elige **Nueva terminal en la carpeta** (si no aparece, actívala en *Ajustes del Sistema → Teclado → Atajos de teclado → Servicios*). O, desde la Terminal:

    ```bash
    cd ~/Documents/cp
    ```

!!! success "¿Cómo sé que estoy en la carpeta correcta?"
    Escribe `dir` en Windows, o `ls` en Linux y macOS. Debes ver `suma.cpp` y `entrada.txt` en la lista.

## Paso 3 · Compila y ejecuta { #paso-3 }

**Compilar** es convertir tu código en un programa que la computadora pueda ejecutar. Después se **ejecuta** ese programa.

=== "En CLion"

    1. Arriba a la derecha, elige **`suma`** en la lista desplegable.
    2. Pulsa el triángulo verde ▶ (*Run*), o el atajo `Shift+F10`.
    3. Mira los dos paneles de abajo: **Build** (la compilación) y **Run** (la ejecución).

    En la pestaña **Build** verás la compilación con CMake y Ninja, más o menos así (el texto exacto cambia un poco con la versión de CLion):

    ```text title="Pestaña Build"
    [0/2] Re-checking globbed directories...
    [1/3] Building CXX object CMakeFiles/suma.dir/src/suma.cpp.obj
    [2/3] Linking CXX executable suma.exe
    ```

    En la pestaña **Run**, el programa se queda **esperando** los dos números. Haz clic dentro del panel, escribe `3 4` y pulsa Enter:

    ```text title="Pestaña Run"
    "C:\Users\tu-usuario\practica-cpp\cmake-build-debug\suma.exe"
    3 4
    7

    Process finished with exit code 0
    ```

    La primera línea es el programa que se ejecutó, el `3 4` lo escribiste tú, el `7` es la respuesta, y `Process finished with exit code 0` lo agrega CLion (**no es parte de tu salida**).

    !!! tip "Para no escribir la entrada cada vez"
        *Run → Edit Configurations → Redirect input from* y elige tu `entrada.txt`. Así el programa lee el archivo y aparece directo el resultado.

=== "En la terminal (Windows)"

    Escribe estas dos líneas, una a la vez:

    ```powershell
    g++ -std=c++17 -O2 -Wall -Wextra -o suma suma.cpp
    cmd /c ".\suma.exe < entrada.txt"
    ```

    Así debe verse (la carpeta es de ejemplo):

    ```text title="PowerShell"
    PS C:\Users\tu-usuario\Documents\cp> g++ -std=c++17 -O2 -Wall -Wextra -o suma suma.cpp
    PS C:\Users\tu-usuario\Documents\cp> cmd /c ".\suma.exe < entrada.txt"
    7
    PS C:\Users\tu-usuario\Documents\cp>
    ```

    PowerShell no admite `<`, por eso la entrada se redirige a través de `cmd`.

=== "En la terminal (Linux y macOS)"

    ```bash
    g++ -std=c++17 -O2 -Wall -Wextra -o suma suma.cpp
    ./suma < entrada.txt
    ```

    Así debe verse:

    ```text title="Terminal"
    usuario@pc:~/Documents/cp$ g++ -std=c++17 -O2 -Wall -Wextra -o suma suma.cpp
    usuario@pc:~/Documents/cp$ ./suma < entrada.txt
    7
    usuario@pc:~/Documents/cp$
    ```

    En macOS, escribe `g++-14` en vez de `g++`.

!!! success "¡Lo lograste!"
    Si ves un **7**, tienes todo funcionando. Ya puedes escribir, compilar y probar programas.

!!! note "Si compila bien, `g++` no escribe nada"
    Tras el comando de `g++` vuelves al prompt sin ver nada: **el silencio significa que salió bien**. Solo habla cuando hay un aviso o un error.

### ¿Qué significa cada parte del comando?

| Parte | Qué hace |
|---|---|
| `g++` | El compilador. |
| `-std=c++17` | Usa la versión C++17 del lenguaje. Verifica cuál admite tu juez. |
| `-O2` | Optimiza el programa, como hace el juez. |
| `-Wall -Wextra` | Te avisa de errores probables (ver abajo). |
| `-o suma` | El nombre del programa que se crea: `suma` (`suma.exe` en Windows). |
| `suma.cpp` | Tu archivo de código. |
| `< entrada.txt` | En vez de escribir los datos a mano, el programa los lee del archivo. |

Para detectar errores de memoria mientras depuras, agrega `-fsanitize=address,undefined -g`. Suele no estar disponible con MinGW en Windows; en Linux y macOS sí.

### Escribir la entrada a mano

También puedes ejecutar el programa sin archivo. Se queda esperando; escribes los datos, pulsas Enter y ves la respuesta:

```text title="Terminal"
$ ./suma
3 4
7
```

El `3 4` lo escribes tú (en Windows, ejecútalo con `.\suma.exe`). Si tu programa lee **hasta que se acabe la entrada** (por ejemplo, con `while (cin >> x)`), le avisas que ya no hay más datos con **Ctrl+D** en Linux y macOS, o **Ctrl+Z** y Enter en la terminal de Windows.

## Cuando algo sale mal { #cuando-algo-sale-mal }

Equivocarse es normal: a todos nos pasa. Veamos los problemas más frecuentes y cómo resolverlos.

| Lo que ves | Qué pasó | Qué hacer |
|---|---|---|
| `g++ : El término 'g++' no se reconoce…` (Windows) o `command not found` (Linux, macOS) | El compilador no está instalado, o la terminal no sabe dónde está | Repite el [Paso 1](#paso-1). En Windows, revisa el `PATH` y **abre una terminal nueva** |
| `"suma.exe" no se reconoce como un comando…` | El sistema no ejecuta programas de la carpeta actual si no le indicas la ruta | Escribe `.\suma.exe`, con el `.\` al inicio |
| `no such file or directory` o `no se encuentra el archivo` | La terminal está en otra carpeta, o el nombre del archivo está mal escrito | Escribe `dir` o `ls` y comprueba que ves `suma.cpp` |
| El programa no muestra nada y "no termina" | Está **esperando** que escribas la entrada | Escribe `3 4` y pulsa Enter, o usa `< entrada.txt` |
| `fatal error: bits/stdc++.h: No such file or directory` (macOS) | Estás usando el `g++` de Apple (Clang) | Usa `g++-14` (ver el [Paso 1](#paso-1)) |
| En CLion no aparece `suma` en la lista | CMake no cargó el proyecto | **File → Reload CMake Project**; asegúrate de haber abierto la carpeta `practica-cpp`, no solo un archivo |
| Un mensaje que empieza con `error:` | Tu código tiene un error de escritura | Mira la sección siguiente |

### Cómo leer un error del compilador

`g++` escribe sus mensajes en inglés, con este formato:

```text
archivo:línea:columna: tipo: mensaje
```

**Un error** impide que se genere el programa. Aquí se olvidó el `;` después de `int a, b`:

```text title="Error de compilación"
error.cpp: In function 'int main()':
error.cpp:6:5: error: expected initializer before 'cin'
    6 |     cin >> a >> b;
      |     ^~~
error.cpp:7:17: error: 'b' was not declared in this scope
    7 |     cout << a + b << "\n";
      |                 ^
```

Dice `error.cpp`, línea 6, columna 5. Fijémonos en que el error real está en la línea **anterior** (el `;` que falta), pero el compilador solo se da cuenta al llegar a `cin`. Dos consejos:

- **Corrige siempre el primer error** y vuelve a compilar: los demás suelen ser consecuencia de él (aquí, `b` "no existe" porque la declaración falló).
- Si el error apunta a una línea que se ve bien, revisa la línea de arriba.

En CLion, estos mensajes aparecen en la pestaña **Build**, y puedes **hacer clic** en el archivo y la línea para saltar al código.

**Un aviso** (*warning*) no impide compilar, pero casi siempre señala un error en tu código. Por eso se usa `-Wall -Wextra`:

```text title="Variable sin usar"
aviso.cpp: In function 'int main()':
aviso.cpp:5:15: warning: unused variable 'c' [-Wunused-variable]
    5 |     int a, b, c;
      |               ^
```

```text title="Variable sin inicializar (el aviso más importante)"
sinretorno.cpp: In function 'int main()':
sinretorno.cpp:8:29: warning: 'suma' is used uninitialized [-Wuninitialized]
    8 |     cout << a + b + suma << "\n";
      |                             ^~~~
sinretorno.cpp:7:9: note: 'suma' was declared here
    7 |     int suma;
      |         ^~~~
```

!!! warning "No ignores los avisos"
    Un programa con un aviso de variable sin inicializar compila y puede dar la respuesta correcta en tu computadora, y fallar en el juez. Trata cada aviso como un error y arréglalo.

### El código de salida: cómo terminó tu programa

Al final de una ejecución, CLion muestra `Process finished with exit code …`. Ese número dice **cómo terminó**:

| Código | Qué significa |
|---|---|
| `0` | Terminó bien |
| Distinto de `0` | Terminó mal: o devolviste ese valor con `return`, o el programa se cayó |
| `-1073741819 (0xC0000005)` (Windows) | Acceso inválido a memoria: casi siempre un **índice fuera de rango** |
| `-1073741571 (0xC00000FD)` (Windows) | Desbordamiento de la pila: casi siempre una **recursión sin fin** o demasiado profunda |
| `139 (interrupted by signal 11: SIGSEGV)` (Linux, macOS) | El equivalente del acceso inválido a memoria |

En el juez esto aparece como *Runtime Error* (RE). Si lo ves en local, tu programa ya tiene el mismo problema.

## Sobre el editor { #editor }

Cualquiera sirve: CLion, VS Code, Code::Blocks o incluso un editor simple. Lo importante es **compilar y ejecutar con un atajo o un comando corto**. Con VS Code, abre su terminal integrada (`` Ctrl+` ``) y usa los mismos comandos del Paso 3.

!!! note "Por qué esta guía no recomienda plantillas"
    En competencia no puedes copiar y pegar código:

    - **IOI:** no se permite llevar código preparado. Todo lo que uses lo debes **saber de memoria**.
    - **ICPC:** puedes llevar material impreso (ver [Notebook](../icpc/notebook.md)), pero lo tienes que **teclear desde cero**; no se pega.

    Entrenar con una plantilla que copiamos y pegamos nos acostumbra a algo que no podremos hacer el día del concurso. Por eso aquí practicamos escribiendo todo cada vez, hasta que nos salga solo.

## Antes de seguir: los tres errores más comunes { #errores-comunes }

1. **Desbordamiento de `int`**: la suma de dos números de $10^9$ ya no cabe. Usemos `long long`.
2. **Índices fuera de rango**: arreglos de tamaño $n$ tienen índices `0..n-1`.
3. **Variables sin inicializar**: en C++ no valen cero por defecto (las locales).

??? info "Glosario: palabras que vas a ver"
    - **Compilador:** el programa que traduce tu código a un programa ejecutable (`g++`).
    - **Compilar:** hacer esa traducción.
    - **Ejecutable:** el programa resultante (`suma` o `suma.exe`).
    - **Terminal:** la ventana donde escribes comandos.
    - **PATH:** la lista de carpetas donde el sistema busca programas.
    - **Entrada estándar (`stdin`):** de donde el programa lee los datos (el teclado, o un archivo con `<`).
    - **Salida estándar (`stdout`):** donde el programa escribe la respuesta (la pantalla).
    - **IDE:** un editor con botones para compilar y ejecutar (como CLion).

## Checklist

- [ ] Tengo `g++` funcionando
- [ ] Compilé y ejecuté mi primer programa con una entrada de prueba
- [ ] Leí la [introducción rápida a C++](cpp-intro.md)
- [ ] Creé mi cuenta en [Codeforces](https://codeforces.com/) y en [CSES](https://cses.fi/)
- [ ] Envié mi primera solución aceptada (AC)

Siguiente paso: [Introducción rápida a C++](cpp-intro.md).
