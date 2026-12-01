GymControl
Sistema web para administrar miembros, membresías, pagos e ingresos de un gimnasio. Desarrollado como proyecto práctico de arquitectura serverless en AWS.

Aplicación: https://gymcontrol.amplify.app
Repositorio: https://github.com/alejandrothz/GymControl
La aplicación requiere una cuenta autorizada de Amazon Cognito. No se incluyen credenciales de demostración en el repositorio.

Descripción
GymControl centraliza operaciones habituales de un gimnasio en una interfaz web con dos perfiles: Recepcionista y Gerente. Permite registrar miembros, consultar el estado de sus membresías, registrar cobros e inspeccionar el historial de pagos. Los importes se calculan en el backend para evitar depender de valores enviados por el navegador.

El alcance actual es un único gimnasio; no es una plataforma multiempresa ni un producto SaaS comercial.
Funcionalidades
- Autenticación de usuarios mediante Amazon Cognito.
- Roles de Recepcionista y Gerente.
- Registro, búsqueda por nombre o teléfono y actualización de información de miembros.
- Cuatro estados de membresía calculados a partir de la fecha de vencimiento:
  - Sin membresía: sin fecha de vencimiento registrada.
  - Vigente: membresía que aún no vence.
  - Vencida: entre 1 y 90 días después del vencimiento.
  - Inactivo: más de 90 días después del vencimiento.
- Primer pago con inscripción y mensualidad; renovaciones sin volver a cobrar la inscripción.
- Precios de inscripción y mensualidad configurables por el gerente.
- Cotización previa al cobro y registro del historial de pagos.
- Consulta de ingresos mensuales y anuales para el gerente.
- Interfaz React con tema oscuro Black & Gold.
Permisos por perfil
Función	Recepcionista	Gerente
Consultar y registrar miembros	Sí	Sí
Actualizar información de miembros	Sí	Sí
Registrar y consultar pagos	Sí	Sí
Consultar ingresos	No	Sí
Consultar y modificar precios generales	No	Sí


Las rutas de API Gateway requieren un token JWT válido. Las operaciones de ingresos y configuración de precios también validan el rol en las funciones Lambda correspondientes.
Arquitectura
Navegador web
    |
    v
AWS Amplify Hosting (React + Vite)
    |
    | Autenticación: Amazon Cognito
    v
Amazon API Gateway (HTTP API, JWT)
    |
    v
AWS Lambda (Python)
    |
    v
Amazon DynamoDB
    ├── Members
    ├── Payments
    └── GymSettings
Servicios utilizados
Tecnología	Uso
React + Vite	Interfaz web
Tailwind CSS + shadcn/ui	Componentes y estilos
Amazon Cognito	Autenticación y grupos de usuarios
Amazon API Gateway	Exposición de endpoints HTTP con JWT
AWS Lambda + Python	Reglas de negocio y acceso a datos
Amazon DynamoDB	Persistencia de miembros, pagos y configuración
AWS Amplify Hosting	Alojamiento HTTPS y despliegue continuo del frontend
Amazon CloudWatch	Registros de ejecución de Lambda
Git + GitHub	Control de versiones y repositorio


Decisiones técnicas
- Serverless: no se administran servidores de aplicación directamente.
- Validación en backend: la cotización y el registro consultan los precios oficiales almacenados en DynamoDB.
- Pagos consistentes: el registro utiliza TransactWriteItems para guardar el pago y actualizar la membresía de forma atómica.
- Protección de solicitudes repetidas: cada intento de pago utiliza un identificador requestId para evitar registrar dos veces el mismo pago.
- Inscripción única: se consideran los pagos anteriores y las membresías preexistentes.
- Estados calculados: los estados de membresía se determinan desde las fechas, sin ejecutar un proceso programado cada día.
- Despliegue continuo: los cambios enviados a la rama main desencadenan la compilación y publicación del frontend en Amplify.
Ejecución local
Requisitos
- Node.js y npm.
- Acceso autorizado al backend AWS del proyecto.
- Configuración de Cognito y del endpoint de API Gateway en los archivos locales del frontend.
# Clonar el repositorio
 git clone https://github.com/alejandrothz/GymControl.git

# Acceder al frontend
 cd GymControl/frontend

# Instalar dependencias
 npm ci

# Iniciar servidor de desarrollo
 npm run dev
Abrir la URL local indicada por Vite, normalmente http://localhost:5173.
Las funciones Lambda y tablas DynamoDB se administran como recursos AWS separados. Clonar el repositorio y ejecutar Vite no crea automáticamente esa infraestructura.

Despliegue
El frontend está conectado a GitHub mediante AWS Amplify Hosting. El proceso configurado ejecuta:
Push a main → Amplify → npm ci → npm run build → publicación de dist/
La aplicación utiliza la carpeta frontend como directorio raíz de compilación. El backend se despliega y configura de forma separada en Lambda, API Gateway, Cognito y DynamoDB.
Estado del proyecto
MVP funcional desplegado. Se han realizado pruebas manuales de inicio de sesión, permisos por perfil, registro de miembros, pagos, cotizaciones, historial e ingresos. No se dispone todavía de una suite de pruebas automatizadas ni de un pipeline de despliegue automático del backend.
Limitaciones y mejoras futuras
- Completar y validar la experiencia de navegación móvil; el cierre del menú lateral presenta un problema conocido.
- Incorporar pruebas automatizadas y validaciones en CI.
- Documentar y probar una estrategia de respaldo y recuperación de DynamoDB.
- Mejorar monitoreo, alertas y manejo de errores.
- Migrar la infraestructura a IaC (por ejemplo, Terraform o AWS CloudFormation).
- Separar formalmente los entornos de desarrollo y producción.
Autor
Proyecto desarrollado por Erick Alejandro Torres Hernández como práctica de desarrollo web y servicios AWS.
Aviso
GymControl es un proyecto de aprendizaje y portafolio. Su funcionamiento no implica que esté certificado para producción comercial o que cuente con garantías de respaldo, disponibilidad o cumplimiento normativo.