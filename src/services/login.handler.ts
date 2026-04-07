// services/login.handler.ts
interface LoginResponse {
    success: boolean;
    data?: {
        token: string;  
        user: any;
    } | undefined;
    message?: string;
}


export async function handleLogin(
    request: Request, // El objeto Request en Astro
    cookies: any, //objeto que Astro te da para leer y escribir cookies desde el servidor
    redirect: any, //función que Astro provee para devolver una respuesta de redirección HTTP
    loginService: (username: string, password: string) => Promise<LoginResponse>
) {

    // VAlidar que sea una petición POST
    if (request.method !== 'POST') {
        return { errorMessage: '', redirect: null };
    }


    try {
        // Astro no parsea automáticamente el cuerpo de la petición, así que hay que hacerlo manualmente dependiendo del content-type
        // - Obtener el valor de la cabecera 'content-type'
        const headerValue = request.headers.get('content-type');
        // - Si es null o undefined, usar string vacío
        const safeValue = headerValue ?? '';
        // - Convertir a minúsculas
        const contentType = safeValue.toLowerCase();

        // 
        let username = '';
        let password = '';

        // En esta apliccion se espera que el cliente envíe los datos de login en formato: content-type: application/x-www-form-urlencoded 
        // if (contentType.includes('multipart/form-data')) {
        //     const data = await request.formData();
        //     username = String(data.get('username') ?? '');
        //     password = String(data.get('password') ?? '');
        // }
        // else if (contentType.includes('application/json')) {
        //     const body = (rawBody ? JSON.parse(rawBody) : {}) as { username?: string; password?: string };
        //     username = body.username ?? '';
        //     password = body.password ?? '';
        // } 

        // const formData = await request.formData();
        const rawBody = await request.text();
        //console.log('Raw body:', rawBody);
        // Raw body: username=ar&password=ar
        const params = new URLSearchParams(rawBody); //Extraer los valores
        username = params.get('username') ?? '';
        password = params.get('password') ?? '';
        // Validar que se recibieron username y password
        if (!username || !password) {
            throw new Error('Username y password son requeridos');
        }

        // Validacion de autenticación con 'loginService'
        const res: LoginResponse = await loginService(username, password); 
        console.log('Respuesta del loginService:', res);
        
        //Respuesta del loginService:  PARA DESARROLLO
        // let res: LoginResponse = {
        //     success: true,
        //     message: 'Login exitoso',
        //     data: {
        //         token: 'eyJhbGOVCJ9.eyJzdWiJTV.zkWqH_XvMdOt8c0',
        //         user: { id: 3, username: 'ar', role: 'SUPERADMIN' }
        //     }
        // }
        
        
        if (res.success && res.data) {
            cookies.set('sgs_token', res.data.token, { path: '/', httpOnly: true, expires: new Date(Date.now() + (60 * 60 * 1000)) }); // Expira en 1 hora
            cookies.set('sgs_user', JSON.stringify(res.data.user), { path: '/' });
            // El tercer parámetro es un objeto de configuración (options) que define el comportamiento, el alcance y, sobre todo, el nivel de protección de la cookie en el navegador del usuario.
            // Al poner '/', se indica al navegador que la cookie sgs_token estara disponible en todas las peticiones que hagas a tu dominio si es llamada desde cualquier ruta de tu sitio web.
            // httpOnly: true Indica que la cookie solo puede ser accedida por el servidor y no por etiquetas <script> o  React, no puede leerla mediante document.cookie. Esto ayuda a proteger la cookie contra ataques de cross-site scripting (XSS).
           return { errorMessage: '', redirect: '/dashboard' };
        }
        return { errorMessage: res.message || 'Credenciales invalidas', redirect: null };
    } catch (error) {
        //const errorMessage = error instanceof Error ? error.message : 'Error de conexión con el servidor';
         let errorMessage;
        // Es una instancia de la clase Error?
        const esErrorLegitimo = error instanceof Error;
        if (esErrorLegitimo === true) {
            errorMessage = error.message;
        } else {
            errorMessage = 'Error de conexión con el servidor';
        }
        return { errorMessage, redirect: null };
    }
}

/*
Valores reales que se puede recibir en content-type (no es una lista exhaustiva, solo ejemplos comunes, pero siempre un string):
Tipo de petición -> Valor de content-type (string)
Formulario HTML tradicional -> 'application/x-www-form-urlencoded'
Formulario con archivos (multipart) ->	'multipart/form-data; boundary=----WebKitFormBoundary...'
Petición fetch con JSON	-> 'application/json'
Texto plano	-> 'text/plain'
XML	-> 'application/xml'
Sin cabecera -> null

-----------------------------------------
Tipo de formulario HTML /
enctype /
content-type que llega al servidor.

Formulario normal (sin archivos)
No se especifica (por defecto)
application/x-www-form-urlencoded

Formulario con archivos
enctype="multipart/form-data"
multipart/form-data

Formulario con JSON (raro, con JS)
No aplica
application/json

*/