# Proyecto 12 — Contador de caracteres con límite

Implementación simple de un textarea que muestra un contador en tiempo real y evita que el usuario ingrese más de 250 caracteres. Al alcanzar el límite, el borde del textarea se vuelve rojo.

Archivos:
- `index.html` — página principal
- `styles.css` — estilos
- `script.js` — lógica del contador y manejo de límite

Cómo usar:
1. Abrir `index.html` en tu navegador.
2. Escribe en la caja; verás el contador en la esquina inferior derecha.
3. Si pegas texto muy largo, se recortará para no sobrepasar 250 caracteres.

Notas técnicas:
- Se usa `maxlength="250"` como defensa adicional, pero el JavaScript controla el comportamiento para gestionar pegado y selección correctamente.
- El borde cambia a rojo cuando se alcanza el máximo.
