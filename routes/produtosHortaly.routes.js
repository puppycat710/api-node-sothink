import { Router } from 'express'
import { createProduto, getProdutos, updateProduto, deleteProduto } from '../controllers/produtosHortaly.controller.js'

const router = Router()

router.post('/', createProduto)
router.get('/', getProdutos)
router.put('/:id', updateProduto)
router.delete('/:id', deleteProduto)

export default router
