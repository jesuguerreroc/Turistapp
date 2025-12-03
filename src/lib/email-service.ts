/**
 * Servicio de notificaciones por correo
 * 
 * NOTA: Esta es una implementación simulada. Para producción, integra con:
 * - Supabase Edge Functions + Resend/SendGrid
 * - Nodemailer
 * - AWS SES
 * - O cualquier otro servicio de email
 */

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Simula el envío de un email
 * En producción, esto debería llamar a un servicio real de email
 */
export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    // TODO: Integrar con servicio real de email
    // Ejemplo con Supabase Edge Function:
    // const { data, error } = await supabase.functions.invoke('send-email', {
    //   body: options
    // });
    
    // Por ahora, solo logueamos el email (simulación)
    console.log("📧 Email enviado:", {
      to: options.to,
      subject: options.subject,
      // En producción, no loguear el contenido completo por seguridad
    });

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    return true;
  } catch (error) {
    console.error("Error enviando email:", error);
    return false;
  }
}

/**
 * Genera el HTML para confirmación de reserva
 */
export function generateBookingConfirmationEmail(data: {
  userName: string;
  bookingId: string;
  destinationName: string;
  startDate: string;
  endDate: string;
  numTravelers: number;
  totalPrice: number;
  accommodation?: string;
  transport?: string;
  activities?: string[];
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .info-box { background: white; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #667eea; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>¡Reserva Confirmada!</h1>
          <p>TuristApp</p>
        </div>
        <div class="content">
          <p>Hola <strong>${data.userName}</strong>,</p>
          <p>Tu reserva ha sido confirmada exitosamente. Aquí están los detalles:</p>
          
          <div class="info-box">
            <h3>Detalles de la Reserva</h3>
            <p><strong>ID de Reserva:</strong> ${data.bookingId}</p>
            <p><strong>Destino:</strong> ${data.destinationName}</p>
            <p><strong>Fechas:</strong> ${data.startDate} - ${data.endDate}</p>
            <p><strong>Viajeros:</strong> ${data.numTravelers}</p>
            <p><strong>Total Pagado:</strong> $${data.totalPrice.toFixed(2)}</p>
          </div>

          ${data.accommodation ? `<div class="info-box"><strong>Hospedaje:</strong> ${data.accommodation}</div>` : ''}
          ${data.transport ? `<div class="info-box"><strong>Transporte:</strong> ${data.transport}</div>` : ''}
          ${data.activities && data.activities.length > 0 ? `<div class="info-box"><strong>Actividades:</strong> ${data.activities.join(', ')}</div>` : ''}

          <p>Gracias por confiar en TuristApp. ¡Que disfrutes tu viaje!</p>
          
          <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
        </div>
        <div class="footer">
          <p>© 2024 TuristApp. Todos los derechos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Envía confirmación de reserva por email
 */
export async function sendBookingConfirmation(
  userEmail: string,
  bookingData: {
    userName: string;
    bookingId: string;
    destinationName: string;
    startDate: string;
    endDate: string;
    numTravelers: number;
    totalPrice: number;
    accommodation?: string;
    transport?: string;
    activities?: string[];
  }
): Promise<boolean> {
  const html = generateBookingConfirmationEmail(bookingData);
  const text = `
    Reserva Confirmada - TuristApp
    
    Hola ${bookingData.userName},
    
    Tu reserva ha sido confirmada exitosamente.
    
    ID de Reserva: ${bookingData.bookingId}
    Destino: ${bookingData.destinationName}
    Fechas: ${bookingData.startDate} - ${bookingData.endDate}
    Viajeros: ${bookingData.numTravelers}
    Total Pagado: $${bookingData.totalPrice.toFixed(2)}
    
    Gracias por confiar en TuristApp.
  `;

  return sendEmail({
    to: userEmail,
    subject: `Confirmación de Reserva - ${bookingData.destinationName}`,
    html,
    text,
  });
}



