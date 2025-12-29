import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import Table from '../components/Table'
import EditModal from '../components/EditModal'
import CreateModal from '../components/CreateModal'
import ConfirmModal from '../components/ConfirmModal'
import { Users, RefreshCw, UserPlus } from 'lucide-react'

export default function Dashboard() {
  const [inscritos, setInscritos] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingInscrito, setEditingInscrito] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [deletingInscrito, setDeletingInscrito] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const fetchInscritos = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get('/api/inscritos')
      setInscritos(response.data)
    } catch (err) {
      setError('Erro ao carregar dados. Verifique a conexao.')
      console.error('Erro ao buscar inscritos:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInscritos()
  }, [])

  const filteredInscritos = useMemo(() => {
    if (!search.trim()) return inscritos

    const searchLower = search.toLowerCase()
    return inscritos.filter(inscrito => {
      const nome = (inscrito.nome || '').toLowerCase()
      const cpf = (inscrito.cpf || '').replace(/\D/g, '')
      const searchClean = search.replace(/\D/g, '')

      return nome.includes(searchLower) || cpf.includes(searchClean)
    })
  }, [inscritos, search])

  const handleEdit = (inscrito) => {
    setEditingInscrito(inscrito)
  }

  const handleSave = async (id, data) => {
    await axios.put(`/api/inscritos/${id}`, data)
    await fetchInscritos()
  }

  const handleCreate = async (data) => {
    await axios.post('/api/inscritos', data)
    await fetchInscritos()
  }

  const handleDelete = (inscrito) => {
    setDeletingInscrito(inscrito)
  }

  const confirmDelete = async () => {
    if (!deletingInscrito) return

    setDeleteLoading(true)
    try {
      await axios.delete(`/api/inscritos/${deletingInscrito.idinscritos}`)
      await fetchInscritos()
      setDeletingInscrito(null)
    } catch (err) {
      console.error('Erro ao excluir:', err)
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-2 rounded-lg">
                <Users className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Associados</h2>
                <p className="text-sm text-gray-500">
                  {filteredInscritos.length} registro(s) encontrado(s)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 sm:w-80">
                <SearchBar value={search} onChange={setSearch} />
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Novo</span>
              </button>
              <button
                onClick={fetchInscritos}
                disabled={loading}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
                title="Atualizar"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-md">
            {error}
          </div>
        )}

        {loading && inscritos.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <RefreshCw className="w-8 h-8 text-gray-400 animate-spin mx-auto mb-3" />
            <p className="text-gray-500">Carregando dados...</p>
          </div>
        ) : (
          <Table data={filteredInscritos} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </main>

      {editingInscrito && (
        <EditModal
          inscrito={editingInscrito}
          onClose={() => setEditingInscrito(null)}
          onSave={handleSave}
        />
      )}

      {showCreateModal && (
        <CreateModal
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreate}
        />
      )}

      {deletingInscrito && (
        <ConfirmModal
          title="Excluir Associado"
          message={`Tem certeza que deseja excluir "${deletingInscrito.nome}"? Esta acao nao pode ser desfeita.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeletingInscrito(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}
