import { db } from '../db/client.js'
// CREATE
export async function createFormularioCast(req, res) {
	const {
		nome,
		email,
		telefone,
		como_conheceu,
		local_obra,
		tipo_imovel,
		tamanho_imovel,
		ambientes,
		faixa_investimento,
		tem_arquiteto,
		tem_experiencia,
		preferencias,
		previsao_fechamento,
		outras_lojas,
		estilo_decoracao,
		receber_ofertas,
		informacoes_adicionais,
		ambiente_favorito,
		forma_pagamento,
		eletros_existentes,
		granitos_instalados,
		planta_imovel,
		referencias
	} = req.body

	try {
		await db.execute({
			sql: `
        INSERT INTO formulario_cast (
          nome, email, telefone, como_conheceu, local_obra, tipo_imovel,
          tamanho_imovel, ambientes, faixa_investimento, tem_arquiteto,
          tem_experiencia, preferencias, previsao_fechamento, outras_lojas,
          estilo_decoracao, receber_ofertas, informacoes_adicionais,
          ambiente_favorito, forma_pagamento, eletros_existentes,
          granitos_instalados, planta_imovel, referencias
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
			args: [
				nome || '',
				email || '',
				telefone || '',
				como_conheceu || '',
				local_obra || '',
				tipo_imovel || '',
				tamanho_imovel || '',
				JSON.stringify(ambientes || []),
				faixa_investimento || '',
				tem_arquiteto || '',
				tem_experiencia || '',
				preferencias || '',
				previsao_fechamento || '',
				outras_lojas || '',
				estilo_decoracao || '',
				receber_ofertas || '',
				informacoes_adicionais || '',
				ambiente_favorito || '',
				forma_pagamento || '',
				eletros_existentes || '',
				granitos_instalados || '',
				JSON.stringify(planta_imovel || []),
				JSON.stringify(referencias || [])
			]
		})

		res.json({ success: true })
	} catch (error) {
		console.error(error)
		res.status(500).json({ error: 'Erro ao salvar formulário' })
	}
}
// GET ALL
export async function getFormularioCast(req, res) {
	try {
		const result = await db.execute('SELECT * FROM formulario_cast ORDER BY data_envio DESC')

		const rows = result.rows.map((row) => ({
			...row,
			ambientes: JSON.parse(row.ambientes || '[]'),
			planta_imovel: JSON.parse(row.planta_imovel || '[]'),
			referencias: JSON.parse(row.referencias || '[]')
		}))

		res.json(rows)
	} catch (error) {
		res.status(500).json({ error: 'Erro ao buscar formulários' })
	}
}
// DELETE
export async function deleteFormularioCast(req, res) {
	const { id } = req.params

	try {
		const result = await db.execute('DELETE FROM formulario_cast WHERE id = ?', [id])

		if (result.rowsAffected === 0) {
			return res.status(404).json({ message: 'Registro não encontrado' })
		}

		res.json({ success: true })
	} catch (error) {
		res.status(500).json({ error: 'Erro ao deletar formulário' })
	}
}
