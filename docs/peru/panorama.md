# Panorama del circuito peruano

!!! info "¿No compites desde Perú?"
    Esta sección es el ejemplo concreto de cómo se conecta el entrenamiento con un circuito nacional. Si estás en otro país, puedes saltártela: los tracks y los temas técnicos sirven igual. Y si quieres aportar la página equivalente de tu país, mira [cómo contribuir](../contribuir.md).

!!! warning "Verifica en la fuente oficial"
    Esta página resume información pública revisada en diciembre de 2026. Fechas, requisitos y cupos cambian cada año. Los enlaces a las fuentes están al final de cada sección.

## El mapa

```mermaid
flowchart TD
    subgraph ESC["Escolares · Track IOI"]
        direction TB
        OPI["<span style='color:#fff'>OPI<br/>UTEC</span>"] --> OII["<span style='color:#fff'>OII<br/>Iberoamericana</span>"]
        OPI --> IOI["<span style='color:#fff'>IOI<br/>Mundial</span>"]
    end
    subgraph UNI["Universitarios · Track ICPC"]
        direction TB
        REG["<span style='color:#fff'>Regional ICPC<br/>sede en Lima: PUCP</span>"] --> LAC["<span style='color:#fff'>ICPC Latin America<br/>Championship</span>"]
        LAC --> WF["<span style='color:#fff'>ICPC World Finals</span>"]
    end
    classDef ioi fill:#A94E2C,stroke:#7d3a20,color:#fff
    classDef icpc fill:#2F4858,stroke:#1f3340,color:#fff
    class OPI,OII,IOI ioi
    class REG,LAC,WF icpc
```

Para leerlo, notemos que la OPI es el filtro de los escolares y de ella salen los clasificados a la OII y a la IOI. El regional de la PUCP es la puerta de entrada de los universitarios. Las fases de la OPI están en [OPI, IOI y OII](opi.md).

## Quién organiza qué

| Entidad | Rol |
|---|---|
| **UTEC** | Organiza la **OPI** (Olimpiada Peruana de Informática), vía de selección de los equipos escolares |
| **PUCP** | Ha sido hasta ahora la única sede del regional de ICPC en Perú |

## Competencias que importan

### Escolares

- **OPI**: el filtro nacional. Es gratuita.
- **OII** (Olimpiada Iberoamericana de Informática, antes llamada CIIC): se rinde de forma virtual y sincronizada en los países participantes. Perú ha ganado medallas, con un récord de oro, plata y bronce en la edición 2021.
- **IOI** (International Olympiad in Informatics): la olimpiada mundial. Según la convocatoria de la OPI, Perú participa desde 2022; ese año logró una medalla en su primera participación.

### Universitarios

- **ICPC**: competencia por equipos de tres. El regional latinoamericano clasifica a equipos al *Latin America Championship*, y de ahí a la final mundial. Perú participa en el campeonato latinoamericano desde 2024.

## Siguientes pasos

- Escolar → [OPI, IOI y OII](opi.md) y luego el [track IOI](../ioi/index.md).
- Universitario → [ICPC desde Perú](icpc-peru.md) y luego el [track ICPC](../icpc/index.md).
- Para ver quiénes ya llegaron a la IOI y a las World Finals, pasemos por el [Salón de la fama](salon-de-la-fama.md).

## Fuentes

- [OPI · UTEC](https://opi.utec.edu.pe/competencias/opi)
- [ICPC Latin America](https://www.icpclatam.org/championships/)
- El Popular: [Perú logra medalla en su primera participación en la Olimpiada Mundial de Informática](https://elpopular.pe/educacion/2022/08/16/peru-logra-medalla-su-primera-participacion-olimpiada-mundial-informatica-es-historia-145691)
