import { transporter } from "../config/nodemailer";
interface IEmail {
    email: string,
    name: string,
    token: string
}
export class AuthEmail {
    static sendConfirmationEmail = async (user: IEmail) => {
        const info = await transporter.sendMail({
            from: 'DDH UpTask <admin@ddh-uptask.com>',
            to: user.email,
            subject: 'DDH UpTask - Confirma tu cuenta',
            text: 'DDH UpTask - Confirma tu cuenta',
            html: `
                <!DOCTYPE html>
                <html lang="es">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            background-color: #f4f4f4;
                        }
                        .container {
                            max-width: 600px;
                            margin: 0 auto;
                            background-color: #ffffff;
                        }
                        .header {
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            padding: 40px 20px;
                            text-align: center;
                        }
                        .logo-img {
                            max-width: 270px;
                            height: auto;
                        }
                        .content {
                            padding: 40px 30px;
                            color: #333333;
                        }
                        .greeting {
                            font-size: 24px;
                            color: #333333;
                            margin-bottom: 20px;
                        }
                        .message {
                            font-size: 16px;
                            line-height: 1.6;
                            color: #666666;
                            margin-bottom: 30px;
                        }
                        .button-container {
                            text-align: center;
                            margin: 40px 0;
                        }
                        .button {
                            display: inline-block;
                            padding: 16px 40px;
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: #ffffff;
                            text-decoration: none;
                            border-radius: 10px;
                            font-size: 16px;
                            font-weight: bold;
                            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
                            transition: transform 0.3s ease;
                        }
                        .token-box {
                            background-color: #f8f9fa;
                            border-left: 4px solid #667eea;
                            padding: 20px;
                            margin: 30px 0;
                            border-radius: 4px;
                        }
                        .token {
                            font-size: 32px;
                            font-weight: bold;
                            color: #667eea;
                            letter-spacing: 4px;
                            text-align: center;
                            font-family: 'Courier New', monospace;
                        }
                        .info-box {
                            background-color: #fff3cd;
                            border: 1px solid #ffc107;
                            padding: 15px;
                            border-radius: 4px;
                            margin: 20px 0;
                        }
                        .info-text {
                            color: #856404;
                            font-size: 14px;
                            margin: 0;
                        }
                        .footer {
                            background-color: #f8f9fa;
                            padding: 30px;
                            text-align: center;
                            border-top: 1px solid #e9ecef;
                        }
                        .footer-text {
                            color: #6c757d;
                            font-size: 14px;
                            line-height: 1.6;
                            margin: 10px 0;
                        }
                        .social-links {
                            margin: 20px 0;
                        }
                        .social-links a {
                            display: inline-block;
                            margin: 0 10px;
                            color: #667eea;
                            text-decoration: none;
                        }
                        .divider {
                            height: 1px;
                            background-color: #e9ecef;
                            margin: 30px 0;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <!-- Header -->
                        <div class="header">
                            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-zbVNfzqUUlN2QjFHVlqjkynLQN1cvB.png" alt="DDH UpTask Logo" class="logo-img">
                        </div>
                        
                        <!-- Content -->
                        <div class="content">
                            <h2 class="greeting">¡Hola, ${user.name}! 👋</h2>
                            
                            <p class="message">
                                Gracias por registrarte en <strong>DDH UpTask</strong>. Estamos emocionados de tenerte con nosotros.
                                Para comenzar a usar tu cuenta, necesitamos verificar tu dirección de correo electrónico.
                            </p>
                            
                            <p class="message">
                                Haz clic en el siguiente botón para confirmar tu cuenta:
                            </p>
                            
                            <!-- Button -->
                            <div class="button-container">
                                <a href="${process.env.FRONTEND_URL}/auth/confirm-account" class="button">
                                    Confirmar mi cuenta
                                </a>
                            </div>
                            
                            <div class="divider"></div>
                            
                            <!-- Token Section -->
                            <p class="message">
                                ingresa el siguiente código de verificación:
                            </p>
                            
                            <div class="token-box">
                                <div class="token">${user.token}</div>
                            </div>
                            
                            <!-- Warning Box -->
                            <div class="info-box">
                                <p class="info-text">
                                    ⏱️ <strong>Importante:</strong> Este código expira en <strong>10 minutos</strong>. 
                                    Si no lo usas dentro de este tiempo, deberás solicitar uno nuevo.
                                </p>
                            </div>
                            
                            <div class="divider"></div>
                            
                            <p class="message" style="font-size: 14px; color: #999;">
                                Si no creaste una cuenta en DDH UpTask, puedes ignorar este correo de forma segura.
                            </p>
                        </div>
                        
                        <!-- Footer -->
                        <div class="footer">
                            <p class="footer-text">
                                <strong>DDH UpTask</strong> - Gestión de proyectos simplificada
                            </p>
                            
                            <div class="social-links">
                                <a href="#">Twitter</a> • 
                                <a href="#">LinkedIn</a> • 
                                <a href="#">Facebook</a>
                            </div>
                            
                            <p class="footer-text">
                                © ${new Date().getFullYear()} DDH UpTask. Todos los derechos reservados.
                            </p>
                            
                            <p class="footer-text" style="font-size: 12px;">
                                Este correo fue enviado a ${user.email}
                            </p>
                        </div>
                    </div>
                </body>
                </html>
            `
        })

        console.log('Mensaje enviado', info.messageId)
    }

    static sendPasswordResetToken = async (user: IEmail) => {
        const info = await transporter.sendMail({
            from: 'DDH UpTask <admin@ddh-uptask.com>',
            to: user.email,
            subject: 'DDH UpTask - Restablece tu Contraseña',
            text: 'DDH UpTask - Restablece tu Contraseña',
            html: `
                <!DOCTYPE html>
                <html lang="es">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        body {
                            margin: 0;
                            padding: 0;
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            background-color: #f4f4f4;
                        }
                        .container {
                            max-width: 600px;
                            margin: 0 auto;
                            background-color: #ffffff;
                        }
                        .header {
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            padding: 40px 20px;
                            text-align: center;
                        }
                        .logo-img {
                            max-width: 270px;
                            height: auto;
                        }
                        .content {
                            padding: 40px 30px;
                            color: #333333;
                        }
                        .greeting {
                            font-size: 24px;
                            color: #333333;
                            margin-bottom: 20px;
                        }
                        .message {
                            font-size: 16px;
                            line-height: 1.6;
                            color: #666666;
                            margin-bottom: 30px;
                        }
                        .button-container {
                            text-align: center;
                            margin: 40px 0;
                        }
                        .button {
                            display: inline-block;
                            padding: 16px 40px;
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: #ffffff;
                            text-decoration: none;
                            border-radius: 10px;
                            font-size: 16px;
                            font-weight: bold;
                            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
                            transition: transform 0.3s ease;
                        }
                        .token-box {
                            background-color: #f8f9fa;
                            border-left: 4px solid #667eea;
                            padding: 20px;
                            margin: 30px 0;
                            border-radius: 4px;
                        }
                        .token {
                            font-size: 32px;
                            font-weight: bold;
                            color: #667eea;
                            letter-spacing: 4px;
                            text-align: center;
                            font-family: 'Courier New', monospace;
                        }
                        .info-box {
                            background-color: #fff3cd;
                            border: 1px solid #ffc107;
                            padding: 15px;
                            border-radius: 4px;
                            margin: 20px 0;
                        }
                        .info-text {
                            color: #856404;
                            font-size: 14px;
                            margin: 0;
                        }
                        .footer {
                            background-color: #f8f9fa;
                            padding: 30px;
                            text-align: center;
                            border-top: 1px solid #e9ecef;
                        }
                        .footer-text {
                            color: #6c757d;
                            font-size: 14px;
                            line-height: 1.6;
                            margin: 10px 0;
                        }
                        .social-links {
                            margin: 20px 0;
                        }
                        .social-links a {
                            display: inline-block;
                            margin: 0 10px;
                            color: #667eea;
                            text-decoration: none;
                        }
                        .divider {
                            height: 1px;
                            background-color: #e9ecef;
                            margin: 30px 0;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <!-- Header -->
                        <div class="header">
                            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-zbVNfzqUUlN2QjFHVlqjkynLQN1cvB.png" alt="DDH UpTask Logo" class="logo-img">
                        </div>
                        
                        <!-- Content -->
                        <div class="content">
                            <h2 class="greeting">¡Hola, ${user.name}! 👋</h2>
                            
                            <p class="message">
                                Recibimos una solicitud para restablecer la contraseña de tu cuenta en <strong>DDH UpTask</strong>. Estamos a un paso de completar el proceso.
                                Antes de continuar, necesitamos que ingrese el token.
                            </p>
                            
                            <p class="message">
                                Haz clic en el siguiente botón para Verificar tu token:
                            </p>
                            
                            <!-- Button -->
                            <div class="button-container">
                                <a href="${process.env.FRONTEND_URL}/auth/new-password" class="button">
                                    Restablecer Contraseña
                                </a>
                            </div>
                            
                            <div class="divider"></div>
                            
                            <!-- Token Section -->
                            <p class="message">
                                ingresa el siguiente código de verificación:
                            </p>
                            
                            <div class="token-box">
                                <div class="token">${user.token}</div>
                            </div>
                            
                            <!-- Warning Box -->
                            <div class="info-box">
                                <p class="info-text">
                                    ⏱️ <strong>Importante:</strong> Este código expira en <strong>10 minutos</strong>. 
                                    Si no lo usas dentro de este tiempo, deberás solicitar uno nuevo.
                                </p>
                            </div>
                            
                            <div class="divider"></div>
                            
                            <p class="message" style="font-size: 14px; color: #999;">
                                En caso de que usted no haya solicitado el restablecimiento de su contraseña en DDH UpTask, le sugerimos actualizarla cuanto antes y utilizar una contraseña más segura.
                            </p>
                        </div>
                        
                        <!-- Footer -->
                        <div class="footer">
                            <p class="footer-text">
                                <strong>DDH UpTask</strong> - Gestión de proyectos simplificada
                            </p>
                            
                            <div class="social-links">
                                <a href="#">Twitter</a> • 
                                <a href="#">LinkedIn</a> • 
                                <a href="#">Facebook</a>
                            </div>
                            
                            <p class="footer-text">
                                © ${new Date().getFullYear()} DDH UpTask. Todos los derechos reservados.
                            </p>
                            
                            <p class="footer-text" style="font-size: 12px;">
                                Este correo fue enviado a ${user.email}
                            </p>
                        </div>
                    </div>
                </body>
                </html>
            `
        })

        console.log('Mensaje enviado', info.messageId)
    }
}