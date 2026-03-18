# Practica JWT con Next.js

Aplicacion con:
- Login con formulario (shadcn/ui)
- Endpoint API que valida credenciales y firma JWT
- Persistencia de sesion con cookie `httpOnly`
- Ruta privada `/dashboard`
- Logout eliminando token

## Credenciales de prueba

- Usuario: `admin@tomates.com`
- Contrasena: `1234`

## Paso a paso en local

1. Instala dependencias:
```bash
npm install
```

2. Crea variables de entorno:
```bash
cp .env.example .env.local
```

3. En `.env.local` define:
```env
JWT_SECRET=un_secreto_largo_y_unico
```

4. Arranca la aplicacion:
```bash
npm run dev
```

5. Abre `http://localhost:3000` (redirige a `/login`).

## Estructura principal

- `app/login/page.tsx`: pantalla de login
- `app/dashboard/page.tsx`: pagina privada protegida
- `app/api/login/route.ts`: autenticacion y JWT
- `app/api/logout/route.ts`: cierre de sesion
- `components/login-form.tsx`: formulario con shadcn/ui
- `components/logout-button.tsx`: boton de logout
- `lib/auth.ts`: utilidades JWT y usuario de prueba

## Paso a paso para desplegar en Vercel

1. Sube el proyecto a GitHub/GitLab/Bitbucket.
2. Entra en [Vercel](https://vercel.com) y pulsa `Add New Project`.
3. Importa tu repositorio.
4. En `Environment Variables` agrega:
   - `JWT_SECRET` con el mismo valor (o uno nuevo seguro para produccion).
5. Pulsa `Deploy`.
6. Comprueba:
   - `/login` funciona.
   - Login correcto redirige a `/dashboard`.
   - Sin token, `/dashboard` redirige a `/login`.
   - `Cerrar sesion` vuelve a `/login`.

## Entrega

Entrega la URL publica de Vercel (ejemplo: `https://tu-proyecto.vercel.app`).
