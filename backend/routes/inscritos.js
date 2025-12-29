const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    let query = 'SELECT idinscritos, nome, cpf, rua, numero, telefone, email, profissao FROM inscritos';
    let params = [];

    if (search) {
      query += ' WHERE nome LIKE ? OR cpf LIKE ?';
      params = [`%${search}%`, `%${search}%`];
    }

    query += ' ORDER BY nome ASC';

    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar inscritos:', error);
    res.status(500).json({ error: 'Erro ao buscar inscritos' });
  }
});

// Criar novo inscrito
router.post('/', async (req, res) => {
  try {
    const { nome, cpf, rg, profissao, rua, numero, telefone, email } = req.body;

    if (!nome) {
      return res.status(400).json({ error: 'Nome e obrigatorio' });
    }

    const [result] = await pool.execute(
      `INSERT INTO inscritos (nome, cpf, rg, profissao, rua, numero, telefone, email, data_cadastro, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURDATE(), NOW())`,
      [nome, cpf || null, rg || null, profissao || null, rua || null, numero || null, telefone || null, email || null]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM inscritos WHERE idinscritos = ?',
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Erro ao criar inscrito:', error);
    res.status(500).json({ error: 'Erro ao criar inscrito' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      'SELECT * FROM inscritos WHERE idinscritos = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Inscrito não encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Erro ao buscar inscrito:', error);
    res.status(500).json({ error: 'Erro ao buscar inscrito' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rua, numero, telefone, email, profissao } = req.body;

    const [result] = await pool.execute(
      `UPDATE inscritos
       SET rua = ?, numero = ?, telefone = ?, email = ?, profissao = ?, updated_at = NOW()
       WHERE idinscritos = ?`,
      [rua, numero, telefone, email, profissao, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Inscrito não encontrado' });
    }

    const [rows] = await pool.execute(
      'SELECT * FROM inscritos WHERE idinscritos = ?',
      [id]
    );

    res.json(rows[0]);
  } catch (error) {
    console.error('Erro ao atualizar inscrito:', error);
    res.status(500).json({ error: 'Erro ao atualizar inscrito' });
  }
});

// Excluir inscrito
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM inscritos WHERE idinscritos = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Inscrito nao encontrado' });
    }

    res.json({ message: 'Inscrito excluido com sucesso' });
  } catch (error) {
    console.error('Erro ao excluir inscrito:', error);
    res.status(500).json({ error: 'Erro ao excluir inscrito' });
  }
});

module.exports = router;
