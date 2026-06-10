# Next Auth App

Laboratorio de autenticacion y seguridad con Next.js App Router, NextAuth.js, OAuth 2.0, credenciales, bcrypt, Prisma ORM y PostgreSQL en Supabase.

## Tecnologias

- Next.js 16+ con App Router y Turbopack
- TypeScript
- Tailwind CSS
- NextAuth.js
- Google OAuth y GitHub OAuth
- Credentials Provider
- Prisma ORM 7
- PostgreSQL / Supabase
- bcrypt
- zod
- React Icons

## Requisitos

- Node superior a 18.18
- PostgreSQL disponible
- Variables OAuth reales para Google y GitHub si se desean habilitar esos botones

## Instalacion

```bash
pnpm install
pnpm prisma:generate
pnpm prisma:push
pnpm dev
```

## Variables de entorno

Copia `.env.example` a `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```

Genera un secreto seguro:

```bash
openssl rand -base64 32
```

## Google OAuth

En Google Cloud Console crea un OAuth Client para aplicacion web.

Callback local:

```text
http://localhost:3000/api/auth/callback/google
```

Callback produccion:

```text
https://TU-DOMINIO-VERCEL.vercel.app/api/auth/callback/google
```

Variables:

```env
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

## GitHub OAuth

En GitHub Developer Settings crea una OAuth App.

Callback local:

```text
http://localhost:3000/api/auth/callback/github
```

Callback produccion:

```text
https://TU-DOMINIO-VERCEL.vercel.app/api/auth/callback/github
```

Variables:

```env
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
```

## PostgreSQL y Prisma

El esquema incluye `User`, `Account`, `Session`, `VerificationToken` y `LoginAudit`. Para sincronizar:

```bash
pnpm prisma:push
pnpm prisma:generate
```

## Rutas

- `/`: redirige a `/dashboard` o `/signIn`.
- `/signIn`: login con credenciales, Google y GitHub.
- `/register`: registro seguro con bcrypt.
- `/dashboard`: ruta privada.
- `/profile`: ruta privada con informacion de sesion.

## Endpoints

- `/api/auth/[...nextauth]`: NextAuth.
- `/api/register`: registro de usuarios por credenciales.

## Bloqueo por intentos fallidos

El login por credenciales incrementa `failedLoginAttempts` cuando la contrasena es incorrecta. Al quinto intento fallido la cuenta queda bloqueada durante 15 minutos mediante `lockedUntil`. Un login correcto reinicia los intentos y limpia el bloqueo.

## Capturas sugeridas

- Login.
- Registro.
- Login con Google.
- Login con GitHub.
- Dashboard autenticado.
- Perfil.
- Ruta protegida redirigiendo a login.
- Error por credenciales incorrectas.
- Bloqueo por varios intentos.

## Deploy en Vercel

1. Sube el repositorio a GitHub.
2. Importa el proyecto en Vercel.
3. Agrega las variables de entorno.
4. Configura los callback URLs de Google y GitHub con el dominio de Vercel.
5. Usa:

```bash
pnpm build
```

Variables necesarias en Vercel:

- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`

Repositorio: ________________________________

Aplicacion desplegada: ________________________________
