import { MOCK_CLIENTES, MOCK_DASHBOARD } from '@/lib/mock-data'

/**
 * Resuelve datos mock para una ruta dada en modo desarrollo.
 * Retorna null si no hay mock definido para esa ruta.
 */
export function resolveMock<T>(path: string, method: string, body?: BodyInit | null): T | null {
  const url = path.split('?')[0]
  const params = new URLSearchParams(path.includes('?') ? path.split('?')[1] : '')

  // GET /api/admin/clientes
  if (url === '/api/admin/clientes' && method === 'GET') {
    const search = params.get('search')?.toLowerCase() ?? ''
    const status = params.get('status')
    const category = params.get('category')
    const page = parseInt(params.get('page') ?? '1')
    const limit = parseInt(params.get('limit') ?? '10')

    let filtered = [...MOCK_CLIENTES]
    if (search) {
      filtered = filtered.filter(
        (c) =>
          c.first_name.toLowerCase().includes(search) ||
          c.last_name.toLowerCase().includes(search) ||
          c.email.toLowerCase().includes(search)
      )
    }
    if (status !== null && status !== '') {
      filtered = filtered.filter((c) => String(c.status_cliente) === status)
    }
    if (category) {
      filtered = filtered.filter((c) => c.solicitud?.service_category === category)
    }

    const start = (page - 1) * limit
    return { data: filtered.slice(start, start + limit), total: filtered.length } as T
  }

  // PUT /api/admin/clientes-status
  if (url === '/api/admin/clientes-status' && method === 'PUT') {
    const payload = body ? JSON.parse(body as string) : {}
    const cliente = MOCK_CLIENTES.find((c) => c.client_id === payload.client_id)
    if (cliente) cliente.status_cliente = payload.status_cliente
    return {} as T
  }

  // GET /api/admin/dashboard
  if (url === '/api/admin/dashboard' && method === 'GET') {
    return MOCK_DASHBOARD as T
  }

  return null
}
