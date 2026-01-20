import { Router } from 'express'
import { createContato, getContatos, deleteContato } from '../controllers/contatosSoal.controller.js'

const router = Router()

router.post('/', createContato)
router.get('/', getContatos)
router.delete('/:id', deleteContato)

export default router
