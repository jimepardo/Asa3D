# Asa3D Impresiones

Tienda y catálogo de productos impresos en 3D. El proyecto permite explorar productos, filtrar por categoría, agregarlos al carrito y preparar un pedido para confirmar por WhatsApp. También incluye un panel administrativo para mantener el catálogo de demostración y un formulario para solicitar impresiones personalizadas.

## Ventas

- Los pedidos del carrito se envían a WhatsApp para confirmar disponibilidad y el total final.
- El pago se coordina por transferencia bancaria.
- Se puede elegir envío por Correo Argentino o retiro coordinado en Tolosa.
- El costo de envío no se calcula en el sitio; se acuerda por WhatsApp.
- Los pedidos personalizados se cotizan por WhatsApp desde el formulario de contacto.
- El sitio no procesa pagos ni registra pedidos en un servidor. El stock se confirma manualmente antes de cerrar cada venta.
- El número de WhatsApp configurado es `5492214550481`; se puede cambiar en `src/services/sales.js`.

## Catálogo de demostración

El catálogo inicial está en `public/data/data.json`. La primera carga lo guarda en el almacenamiento local del navegador. Los cambios hechos desde el panel administrativo también se guardan en ese navegador, no se comparten con otros dispositivos ni visitantes.

Antes de publicar para ventas reales, reemplazá los productos de ejemplo por los productos, fotos, precios y stock vigentes. Para administrar el catálogo y el inventario de forma compartida entre clientes, conectá el proyecto a un backend con autenticación y persistencia. No cargues datos bancarios ni información sensible en el frontend.

El inicio de sesión también es una demostración local: las cuentas se leen desde `public/data/users.json`. No es una autenticación segura para producción; reemplazala por un servicio de autenticación antes de usar el panel administrativo en un sitio público.

## Requisitos

- Node.js y npm

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Vite muestra en la terminal la dirección local, normalmente <http://localhost:5173/>.

## Validaciones

```bash
npm run lint
npm run build
```

## Tecnologías

- React 19
- Vite
- React Router
- Bootstrap
- React Toastify y SweetAlert2
