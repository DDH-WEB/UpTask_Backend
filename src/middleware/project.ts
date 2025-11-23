import type { Request, Response, NextFunction} from 'express'
import Project, { type IProject } from '../models/Project'

declare global{
    namespace Express{
        interface Request{
            project: IProject
        }
    }
}

export async function projectExists(req: Request, res: Response, next: NextFunction) {
    try {
            const { projectId } = req.params
            // Simulate a database check
            const projectExists = await Project.findById(projectId)
            if (!projectExists) {
                const error = new Error('Project not found')
                return res.status(404).json({ error: error.message })
            }
            req.project = projectExists
            next()
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' })
    }
}