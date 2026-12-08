# 03-socket-maps

Cliente React de mapa colaborativo en tiempo real.

## Stack

- Bun
- React 19.2.4
- Vite 8.0.1
- TypeScript 5.9.3
- Mapbox GL 3.21.0

## Arquitectura

- El hook gestiona marcadores Mapbox a partir de los eventos del servidor.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/context/` | WebSocketContext |
| `src/hooks/` | useSocketMap |
| `src/components/ · src/pages/` | ConnectForm, MapPage |
| `src/types/` | Mensajes |

## Puesta en marcha

```bash
bun install
bun run dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `bun run dev` | `vite` |
| `bun run build` | `tsc -b && vite build` |
| `bun run lint` | `eslint .` |
| `bun run preview` | `vite preview` |

## Notas

- Requiere `Bun-Servers/03-socket-maps` (`ws://localhost:3200`).
