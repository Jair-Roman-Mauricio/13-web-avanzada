# Conclusiones

1. La integracion de OAuth con Google y GitHub permite delegar la autenticacion en proveedores confiables, pero exige configurar correctamente los callback URLs y proteger los secretos con variables de entorno.

2. El uso de bcrypt para credenciales evita almacenar contrasenas en texto plano y aporta una capa esencial de seguridad para usuarios registrados directamente en la aplicacion.

3. El middleware de NextAuth simplifica la proteccion de rutas privadas, ya que centraliza la validacion de sesion antes de mostrar paginas como dashboard y profile.

4. El manejo de sesiones con JWT en NextAuth funciona bien con App Router y permite enriquecer `session.user` con datos como `id` y `provider` sin exponer informacion sensible.

5. Las variables de entorno son criticas en produccion: separar secretos, URLs de OAuth y conexion PostgreSQL evita filtraciones y facilita desplegar la misma aplicacion en local y Vercel.
