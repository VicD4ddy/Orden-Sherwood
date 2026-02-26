---
description: Cómo ejecutar el análisis técnico de las secuencias cinematográficas
---

Este agente analiza la complejidad técnica y el impacto visual de las secuencias de "Vulnerar" y "Liberar".

### Pasos para ejecutar:

1. Abre la terminal en la raíz del proyecto.
2. Ejecuta el script del agente:
   ```bash
   node .agents/scripts/analyze_sequences.js
   ```

### Qué analiza el agente:
* **Duración**: Calcula el tiempo total de las animaciones.
* **Intensidad**: Detecta si se están usando efectos de sacudida (`screen-shake`) y aberración cromática.
* **Fases**: Verifica que todas las fases de la secuencia estén bien definidas en el código.
* **Consistencia**: Comprueba que el tema `signal` y los efectos VHS estén integrados correctamente.

### Notas:
Este agente debe ser ejecutado después de realizar cambios en `HackSequence.tsx` o `SherwoodReveal.tsx` para asegurar que la "espectacularidad" se mantiene dentro de los parámetros esperados.
