# Restaurante – CRUD con Next.js + Prisma + PostgreSQL (PWA)

Adaptación de [nxprisma-crud-protectoras](https://github.com/jamj2000/nxprisma-crud-protectoras) a la gestión de un restaurante.

## Requisitos cubiertos

| Requisito | Implementación |
|---|---|
| Contenido estático, imágenes e iconos | `public/` (logo, iconos PWA, imagen 404), iconos `lucide-react` |
| Contenido dinámico de BD y Storage de imágenes | PostgreSQL + fotos de mesas subidas a **Cloudinary** |
| CRUD sobre PostgreSQL remota | Server Actions en `src/lib/actions/*` |
| Consultas mediante ORM | **Prisma** (`src/lib/data/*`, `prisma/schema.prisma`) |
| PWA | `public/manifest.json` + iconos 192–512 px (incl. maskable) |

## Modelo de datos

```
Camarero 1 ──── N Mesa N ──── M Producto
```

- **Camarero**: nombre, turno, teléfono
- **Mesa**: nombre, descripción, fecha_alta, foto, camarero (opcional)
- **Producto**: nombre, categoría, precio, descripción, mesas (productos pedidos en cada mesa)

## Puesta en marcha

```bash
cp .env.example .env      # rellena DATABASE_URL (Neon, Supabase…) y CLOUDINARY_URL
npm install
npx prisma db push        # crea las tablas camareros, mesas, productos
npm run seed              # datos de ejemplo
npm run dev
```

Despliegue: Vercel (añadir las mismas variables de entorno).
