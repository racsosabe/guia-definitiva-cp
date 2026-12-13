# Proyecto de práctica para CLion: cada archivo de src/*.cpp es su propio programa.
# Para un problema nuevo: crea src/mi_problema.cpp y
# usa  File > Reload CMake Project  (o espera a que CLion lo detecte).
cmake_minimum_required(VERSION 3.16)
project(practica_cpp LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Optimización parecida a la del juez, también en el perfil Debug.
set(CMAKE_CXX_FLAGS "${CMAKE_CXX_FLAGS} -O2 -Wall -Wextra")

file(GLOB SOURCES CONFIGURE_DEPENDS ${CMAKE_SOURCE_DIR}/src/*.cpp)
foreach(source ${SOURCES})
    get_filename_component(name ${source} NAME_WE)
    add_executable(${name} ${source})
endforeach()
