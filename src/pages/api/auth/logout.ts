//opion 

import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ cookies }) => {

  //APIRoute es un TIPO que define la forma de las funciones que manejan las rutas API en Astro. Es una función asíncrona que recibe un objeto con propiedades como request, cookies, redirect, etc., y devuelve una respuesta HTTP. Al usar APIRoute, Astro puede validar que tu función cumple con el formato esperado para manejar solicitudes API y te proporciona autocompletado y tipos para esas propiedades.
  
  const token = cookies.get('sgs_token')?.value;
  let apiResponse = { message: 'No session token found' };
  let apiStatus = 200;

  if (token) {
    try {
      // 1. Intentar invalidar en la API Real (Puerto 3000)
      const res = await fetch('http://localhost:3000/api/v1/auth/logout', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      apiStatus = res.status;
      apiResponse = await res.json();

      // Log para el desarrollador en el servidor (Setup Node.js App)
      console.log(`[LOGOUT_DEBUG] API Status: ${apiStatus} - Response:`, apiResponse);

    } catch (error) {
      // Caso: La API no responde o está caída
      console.error('[LOGOUT_ERROR] Remote API unreachable:', error);
      apiResponse = { message: 'Remote API unreachable, forcing local logout' };
      apiStatus = 503; // Service Unavailable
    }
  }

  // 2. Borrado de cookies (Se ejecuta siempre para asegurar que el cliente quede limpio)
  const cookieOptions = { path: '/' };
  cookies.delete('sgs_token', cookieOptions);
  cookies.delete('sgs_user', cookieOptions);

  // 3. Respuesta final
  return new Response(
    JSON.stringify({
    success: apiStatus === 200,
    message: apiResponse.message,
    debugInfo: apiStatus !== 200 ? 'Check server logs for API connection details' : null
    }),
    { 
      status: 200, // Retornamos status, valor 200, para que el JS del cliente pueda redirigir sin errores
      headers: { 'Content-Type': 'application/json' }
    }
  );
};
// Response es un objeto nativo de JavaScript que representa la respuesta HTTP que se enviará al cliente.
//  Al intanciar recibe 2 argumentos:
// 1. El cuerpo de la respuesta (en este caso, un JSON con información sobre el resultado del logout).
// 2. Un objeto de opciones donde puedes definir el código de estado HTTP (status) y los encabezados (headers) de la respuesta. En este caso, se establece el código de estado en 200 (OK) y se especifica que el contenido de la respuesta es JSON mediante el encabezado 'Content-Type'.