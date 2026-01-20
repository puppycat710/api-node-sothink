import express from 'express'
import cors from 'cors'

import contatosRoutes from './routes/contatosSoal.routes.js'
import formularioCastRoutes from './routes/formularioCast.routes.js'
import produtosHortalyRoutes from './routes/produtosHortaly.routes.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
	res.send('Hello World!')
})
app.use('/contatos', contatosRoutes)
app.use('/formulario-cast', formularioCastRoutes)
app.use('/hortaly', produtosHortalyRoutes)

export default app
