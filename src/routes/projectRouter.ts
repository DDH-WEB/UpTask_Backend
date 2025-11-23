import { Router } from "express";
import { body, param } from 'express-validator'
import { ProjectController } from "../controllers/ProjectController";
import { handleInputErrors } from "../middleware/validation";
import { TaskContoller } from "../controllers/TaskController";
import { projectExists } from "../middleware/project";
import { hasAuthorization, taskBelongsToProject, taskExists } from "../middleware/task";
import { authenticate } from "../middleware/auth";
import { TeamMemberController } from "../controllers/TeamController";
import { NoteController } from "../controllers/NoteControlle";

const router = Router()

router.use(authenticate)

router.post('/',
    authenticate,
    body('projectName')
        .notEmpty().withMessage('El Nombre del Proyecto es Obligatorio'),
    body('clientName')
        .notEmpty().withMessage('El Nombre del Cliente es Obligatorio'),
    body('description')
        .notEmpty().withMessage('La Descripción es Obligatorio'),
    handleInputErrors,
    ProjectController.createProject
)

router.get('/', authenticate,ProjectController.getAllProjects)

router.get('/:id', 
    param('id').isMongoId().withMessage('ID no Valido'),
    handleInputErrors,
    ProjectController.getProjectsById
)

/** ROUTES FOR TASKS */
router.param('projectId', projectExists)

router.put('/:projectId', 
    param('projectId').isMongoId().withMessage('ID no Valido'),
    body('projectName')
        .notEmpty().withMessage('El Nombre del Proyecto es Obligatorio'),
    body('clientName')
        .notEmpty().withMessage('El Nombre del Cliente es Obligatorio'),
    body('description')
        .notEmpty().withMessage('La Descripción es Obligatorio'),
    handleInputErrors,
    hasAuthorization,
    ProjectController.updateProjectsById
)

router.delete('/:projectId', 
    param('projectId').isMongoId().withMessage('ID no Valido'),
    handleInputErrors,
    hasAuthorization,
    ProjectController.deleteProjectsById
)

router.get('/:projectId/tasks',
    TaskContoller.getProjecTasks
)

router.param('taskId', taskExists)
router.param('taskId', taskBelongsToProject)

router.post('/:projectId/tasks',
    authenticate,
    body('name')
        .notEmpty().withMessage('El Nombre de la Tarea es Obligatorio'),
    body('description')
        .notEmpty().withMessage('La Descripción de la Tarea es Obligatorio'),
    handleInputErrors,
    TaskContoller.createTask
)

router.get('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('ID de Tarea no Valido'),
    handleInputErrors,
    TaskContoller.getTasksById
)

router.put('/:projectId/tasks/:taskId',
    hasAuthorization,
    param('taskId').isMongoId().withMessage('ID de Tarea no Valido'),
    body('name')
        .notEmpty().withMessage('El Nombre de la Tarea es Obligatorio'),
    body('description')
        .notEmpty().withMessage('La Descripcion de la Tarea es Obligatorio'),
    handleInputErrors,
    TaskContoller.updateTaskById
)

router.delete('/:projectId/tasks/:taskId',
    hasAuthorization,
    param('taskId').isMongoId().withMessage('ID de Tarea no Valido'),
    handleInputErrors,
    TaskContoller.deleteTaskById
)

router.post('/:projectId/tasks/:taskId/status',
    param('taskId').isMongoId().withMessage('ID de Tarea no Valido'),
    body('status')
        .notEmpty().withMessage('El Estado de la Tarea es Obligatorio'),
    handleInputErrors,
    TaskContoller.updateStatus
)

//** ROUTER FOR TEAM */
router.post('/:projectId/team/find',
    body('email')
        .isEmail().toLowerCase().withMessage('El E-mail no Valido'),
    handleInputErrors,
    TeamMemberController.findMemberByEmail
)

router.get('/:projectId/team',
    handleInputErrors,
    TeamMemberController.getProjectTeam
)

router.post('/:projectId/team',
    body('id')
        .isMongoId().withMessage('El ID no es Valido'),
    handleInputErrors,
    TeamMemberController.addMemberById
)

router.delete('/:projectId/team/:userId',
    param('userId')
        .isMongoId().withMessage('El ID no es Valido'),
    handleInputErrors,
    TeamMemberController.removeMemberById
)
/** Routes for Notes */
router.post('/:projectId/tasks/:taskId/notes',
    body('content').notEmpty().withMessage('El Contenido de la nota es Obligatoria'),
    handleInputErrors,
    NoteController.createNote
)

router.get('/:projectId/tasks/:taskId/notes',
    NoteController.getTaskNote
)

router.delete('/:projectId/tasks/:taskId/notes/:noteId',
    param('noteId').isMongoId().withMessage('ID no validado'),
    handleInputErrors,
    NoteController.deleteNote
)

export default router
