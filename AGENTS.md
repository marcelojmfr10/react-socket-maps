# AGENTS.md — 03-socket-maps

Cliente React de mapa colaborativo en tiempo real.

## Stack

- Bun
- React 19.2.4
- Vite 8.0.1
- TypeScript 5.9.3
- Mapbox GL 3.21.0

## Comandos

Gestor de paquetes: `bun`.

| Comando | Ejecuta |
|---|---|
| `bun run dev` | `vite` |
| `bun run build` | `tsc -b && vite build` |
| `bun run lint` | `eslint .` |
| `bun run preview` | `vite preview` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/context/` | WebSocketContext |
| `src/hooks/` | useSocketMap |
| `src/components/ · src/pages/` | ConnectForm, MapPage |
| `src/types/` | Mensajes |

## Arquitectura

- El hook gestiona marcadores Mapbox a partir de los eventos del servidor.

## Convenciones

- Tipos de mensaje alineados con el servidor.

## Precauciones

- Requiere `Bun-Servers/03-socket-maps` (`ws://localhost:3200`).

Más detalle en [README.md](./README.md).
