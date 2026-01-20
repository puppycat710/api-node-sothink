import { db } from '../db/client.js'
// CREATE
export async function createContato(req, res) {
	const { nome, email, celular, setor, mensagem, arquivo } = req.body

	if (!nome || !email || !celular || !setor || !mensagem || !arquivo) {
		return res.status(400).json({ error: 'Preencha todos os campos!' })
	}

	try {
		const result = await db.execute({
			sql: `
        INSERT INTO contatos
        (nome, email, celular, setor, mensagem, arquivo)
        VALUES (?, ?, ?, ?, ?, ?)
      `,
			args: [nome, email, celular, setor, mensagem, arquivo]
		})

		res.json({
			success: true,
			id: Number(result.lastInsertRowid)
		})
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Erro ao salvar contato' })
	}
}
// GET ALL
export async function getContatos(req, res) {
	try {
		const result = await db.execute('SELECT * FROM contatos ORDER BY data_envio DESC')
		res.json(result.rows)
	} catch (error) {
		res.status(500).json({ error: 'Erro ao buscar contatos' })
	}
}
// DELETE
export async function deleteContato(req, res) {
	const { id } = req.params

	try {
		const result = await db.execute('DELETE FROM contatos WHERE id = ?', [id])

		if (result.rowsAffected === 0) {
			return res.status(404).json({ message: 'Contato não encontrado' })
		}

		res.json({ success: true })
	} catch (error) {
		res.status(500).json({ error: 'Erro ao deletar contato' })
	}
}
