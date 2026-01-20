import { Router } from 'express'
import {
	createFormularioCast,
	getFormularioCast,
	deleteFormularioCast
} from '../controllers/formularioCast.controller.js'

const router = Router()

router.post('/', createFormularioCast)
router.get('/', getFormularioCast)
router.delete('/:id', deleteFormularioCast)

export default router
