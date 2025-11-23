import type {Request, Response} from 'express'
import Project from '../models/Project'

export class ProjectController {

    static createProject = async (req: Request, res: Response) => {
        
        // MANEJO DE ERRORES CON MUTATION TESTING
        // if(true){
            //     const error = new Error('Datos Inválidos')
            //     return res.status(404).json({error: error.message})
            // }
            
            // Asignación de manager
        const projects = new Project(req.body)
        projects.manager = req.user.id

        try {
            await projects.save()
            res.send('Proyecto Creado Correctamente')
        } catch(error) {
            console.log(error)
        }
    }
    
    static getAllProjects = async (req: Request, res: Response) => {
        try {
            const projects = await Project.find({
                $or: [
                    {manager: {$in: req.user.id}},
                    {team: {$in: req.user.id}}
                ]
            })
            res.json(projects)
        } catch (error) {
            console.log(error)
        }
    }
    
    static getProjectsById = async(req: Request, res:Response) => {
        const { id } = req.params
        try {
            const project = await Project.findById(id).populate('tasks')
            if(!project){
                const error = new Error('Proyecto no Encontrado')
                return res.status(404).json({error: error.message})
            }
            if(project.manager.toString() !== req.user.id.toString() && !project.team.includes(req.user.id)){
                const error = new Error('Acción no Valida')
                return res.status(404).json({error: error.message})
            }
            res.json(project)
        } catch (error) {
            console.log(error)
        }
    }

    static updateProjectsById = async(req: Request, res:Response) => {
        try {
            req.project.clientName = req.body.clientName
            req.project.projectName =  req.body.projectName
            req.project.description = req.body.description

            await req.project.save()
            res.send('Proyecto Actualizado')
        } catch (error) {
            console.log(error)
        }
    }

    static deleteProjectsById = async(req: Request, res: Response) => {
        try {
            await req.project.deleteOne()
            res.send('Proyecto Eliminado Correctamente')
        } catch (error) {
            console.log(error)
        }
    }

}