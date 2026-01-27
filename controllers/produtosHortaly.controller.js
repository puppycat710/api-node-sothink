import { db } from '../db/client.js'
// CREATE
export async function createProduto(req, res) {
	const { nome, categoria, imagem, preco, unidade, descricao, visible = 0 } = req.body

	try {
		await db.execute({
			sql: `
        INSERT INTO produtos_hortaly
        (nome, categoria, imagem, preco, unidade, descricao, visible)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
			args: [nome, categoria, imagem, preco, unidade, descricao, visible]
		})

		res.json({ success: true })
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Erro ao criar produto' })
	}
}
// GET ALL
export async function getProdutos(req, res) {
	try {
		const result = await db.execute('SELECT * FROM produtos_hortaly ORDER BY id DESC')
		res.json(result.rows)
	} catch (error) {
		res.status(500).json({ error: 'Erro ao buscar produtos' })
	}
}
export async function updateProduto(req, res) {
	const { id } = req.params
	const { nome, categoria, imagem, preco, unidade, descricao, visible } = req.body
	// Mapeia campos possíveis
	const fields = {
		nome,
		categoria,
		imagem,
		preco,
		unidade,
		descricao,
		visible
	}
	// Filtra apenas os campos válidos (não null / não undefined)
	const entries = Object.entries(fields).filter(([_, value]) => value !== undefined && value !== null)
	// Nenhum campo enviado
	if (entries.length === 0) {
		return res.status(400).json({
			error: 'Nenhum campo válido para atualizar'
		})
	}
	// Monta SQL dinâmico
	const setClause = entries.map(([key]) => `${key} = ?`).join(', ')
	const values = entries.map(([_, value]) => value)

	try {
		await db.execute({
			sql: `
        UPDATE produtos_hortaly
        SET ${setClause}
        WHERE id = ?
      `,
			args: [...values, id]
		})

		res.json({ success: true })
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Erro ao atualizar produto' })
	}
}
// DELETE
export async function deleteProduto(req, res) {
	const { id } = req.params

	try {
		const result = await db.execute('DELETE FROM produtos_hortaly WHERE id = ?', [id])

		if (result.rowsAffected === 0) {
			return res.status(404).json({ message: 'Produto não encontrado' })
		}

		res.json({ success: true })
	} catch (error) {
		res.status(500).json({ error: 'Erro ao deletar produto' })
	}
}
