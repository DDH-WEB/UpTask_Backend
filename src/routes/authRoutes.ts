import {Router} from 'express'
import { body, param } from 'express-validator'
import { AuthController } from '../controllers/AuthController'
import { handleInputErrors } from '../middleware/validation'
import { authenticate } from '../middleware/auth'

const router = Router()

router.post('/create-account',
    body('name')
        .notEmpty().withMessage('El Nombre no puede ir Vacío')
        .trim(),
    body('password')
        .isLength({min: 8}).withMessage('La Contraseña debe tener como mínimo 8 caracteres'),
    body('password_confirmation').custom((value, {req}) => {
        if(value !== req.body.password){
            throw new Error('Las Contraseñas no son iguales')
        }
        return true 
    }),
    body('email')
        .isEmail().withMessage('E-mail no Válido')
        .normalizeEmail(),
        // .custom((value) => {
        //     // Validar que sea un dominio Gmail válido
        //     const validGmailDomains = ['@gmail.com', '@googlemail.com'];
        //     const hasValidDomain = validGmailDomains.some(domain => 
        //         value.toLowerCase().endsWith(domain)
        //     );
            
        //     if (!hasValidDomain) {
        //         throw new Error('Solo se permiten correos de Gmail');
        //     }
            
        //     // Validar que no sea un email temporal/sospechoso
        //     const username = value.split('@')[0];
            
        //     // Evitar emails con muchos números consecutivos (patrón común en temporales)
        //     if (/\d{8,}/.test(username)) {
        //         throw new Error('El correo no parece ser válido');
        //     }
            
        //     // Evitar emails muy cortos (menos de 3 caracteres)
        //     if (username.length < 3) {
        //         throw new Error('El correo no parece ser válido');
        //     }
            
        //     return true;
        // }),
    handleInputErrors,
    AuthController.createAccount
)

router.post('/confirm-account',
    body('token')
        .notEmpty().withMessage('El token no puede ir vació'),
    handleInputErrors,
    AuthController.confirmAccount
)

router.post('/login',
    body('email')
        .isEmail().withMessage('E-mail no Válido')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('La Contraseña Es Obligatoria'),
    handleInputErrors,
    AuthController.login
)

router.post('/request-token',
    body('email')
        .isEmail().withMessage('E-mail no Válido')
        .normalizeEmail(),
    handleInputErrors,
    AuthController.RequestToken
)

router.post('/forgot-password',
    body('email')
        .isEmail().withMessage('E-mail no Válido')
        .normalizeEmail(),
    handleInputErrors,
    AuthController.forgotPassword
)

router.post('/validate-token',
    body('token')
        .notEmpty().withMessage('El token no puede ir vació'),
    handleInputErrors,
    AuthController.valideToken
)

router.post('/update-password/:token',
    param('token')
        .isNumeric().withMessage('El Token no valido o Expiro'),
    body('password')
        .isLength({min: 8}).withMessage('La Contraseña debe tener como mínimo 8 caracteres'),
    body('password_confirmation').custom((value, {req}) => {
        if(value !== req.body.password){
            throw new Error('Las Contraseñas no son iguales')
        }
        return true 
    }),
    handleInputErrors,
    AuthController.updatePasswordWithToken
)

router.get('/user',
    authenticate,
    AuthController.user
)
/** Profile */
router.put('/profile',
    authenticate,
    body('name')
        .notEmpty().withMessage('El Nombre no puede ir Vacío')
        .trim(),
    body('email')
        .isEmail().withMessage('E-mail no Válido')
        .normalizeEmail(),
    handleInputErrors,
    AuthController.updateProfile
)

router.post('/update-password',
    authenticate,
    body('current_password')
        .notEmpty().withMessage('El Password actual no puede ir vació'),
    body('password')
        .isLength({min: 8}).withMessage('La Contraseña debe tener como mínimo 8 caracteres'),
    body('password_confirmation').custom((value, {req}) => {
        if(value !== req.body.password){
            throw new Error('Las Contraseñas no son iguales')
        }
        return true 
    }),
    handleInputErrors,
    AuthController.updateCurrentUserPassword
)

router.post('/check-password',
    authenticate,
    body('password')
        .notEmpty().withMessage('La contraseña no puede ir Vació'),
    handleInputErrors,
    AuthController.checkPassword

)
router.patch('/:userId',
    param('userId').isMongoId().withMessage('Usuario no valido'),
    handleInputErrors,
    AuthController.welcome
)
router.get('/:userId',
    param('userId').isMongoId().withMessage('Usuario no valido'),
    handleInputErrors,
    AuthController.getUser
)

export default router