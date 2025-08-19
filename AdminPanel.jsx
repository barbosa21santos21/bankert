import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { 
  Users, 
  FileText, 
  DollarSign, 
  Settings,
  LogOut,
  Search,
  AlertCircle
} from 'lucide-react'
import InvestorForm from './InvestorForm'
import zyonLogo from '../assets/zyon-logo.jpg'

const AdminPanel = ({ user, onLogout }) => {
  const [dashboardData, setDashboardData] = useState(null)
  const [investors, setInvestors] = useState([])
  const [contracts, setContracts] = useState([])
  const [returns, setReturns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchDashboardData()
    fetchInvestors()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const data = await response.json()
        setDashboardData(data)
      } else {
        setError('Erro ao carregar dados do dashboard')
      }
    } catch (error) {
      setError('Erro de conexão')
    }
  }

  const fetchInvestors = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/investors', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const data = await response.json()
        setInvestors(data.investors || [])
      }
    } catch (error) {
      console.error('Erro ao carregar investidores:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInvestorCreated = (newInvestor) => {
    setInvestors([...investors, newInvestor])
    fetchDashboardData() // Atualizar estatísticas
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  const filteredInvestors = investors.filter(investor =>
    investor.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    investor.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    investor.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="zyon-pulse">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src={zyonLogo} 
              alt="ZYON Logo" 
              className="h-10 w-auto object-contain"
            />
            <div>
              <h1 className="text-xl font-bold zyon-text-gradient">Portal ZYON</h1>
              <p className="text-sm text-muted-foreground">Painel Administrativo</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">{user.full_name}</p>
              <p className="text-sm text-muted-foreground">Administrador</p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onLogout}
              className="border-border hover:bg-accent/10"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="zyon-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Investidores</CardTitle>
              <Users className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                {dashboardData?.total_investors || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="zyon-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contratos Ativos</CardTitle>
              <FileText className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                {dashboardData?.active_contracts || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="zyon-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rendimentos Pendentes</CardTitle>
              <DollarSign className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">
                {formatCurrency(dashboardData?.pending_returns)}
              </div>
            </CardContent>
          </Card>

          <Card className="zyon-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investido</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {formatCurrency(dashboardData?.total_investment)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs de Administração */}
        <Tabs defaultValue="investors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card/50">
            <TabsTrigger value="investors">Investidores</TabsTrigger>
            <TabsTrigger value="contracts">Contratos</TabsTrigger>
            <TabsTrigger value="returns">Rendimentos</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="investors" className="space-y-6">
            <Card className="zyon-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gerenciar Investidores</CardTitle>
                    <CardDescription>
                      Cadastre e gerencie investidores do portal
                    </CardDescription>
                  </div>
                  <InvestorForm onInvestorCreated={handleInvestorCreated} />
                </div>
              </CardHeader>
              <CardContent>
                {/* Barra de pesquisa */}
                <div className="flex items-center space-x-2 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Pesquisar investidores..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-input border-border focus:border-accent"
                    />
                  </div>
                </div>

                {/* Lista de investidores */}
                {filteredInvestors.length > 0 ? (
                  <div className="space-y-4">
                    {filteredInvestors.map((investor) => (
                      <div key={investor.id} className="flex items-center justify-between p-4 border border-border rounded-lg bg-card/30">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium">{investor.full_name}</h3>
                            <p className="text-sm text-muted-foreground">@{investor.username}</p>
                            <p className="text-sm text-muted-foreground">{investor.email}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge variant={investor.is_active ? 'default' : 'secondary'}>
                              {investor.is_active ? 'Ativo' : 'Inativo'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {investor.contracts_count || 0} contratos
                          </p>
                          <p className="text-sm font-medium text-accent">
                            {formatCurrency(investor.total_invested)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>
                      {searchTerm ? 'Nenhum investidor encontrado' : 'Nenhum investidor cadastrado'}
                    </p>
                    <p className="text-sm">
                      {searchTerm ? 'Tente uma pesquisa diferente' : 'Clique em "Novo Investidor" para começar'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contracts" className="space-y-6">
            <Card className="zyon-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gerenciar Contratos</CardTitle>
                    <CardDescription>
                      Cadastre e gerencie contratos de investimento
                    </CardDescription>
                  </div>
                  <Button className="zyon-button" disabled>
                    <FileText className="h-4 w-4 mr-2" />
                    Novo Contrato
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Funcionalidade em desenvolvimento</p>
                  <p className="text-sm">Em breve você poderá gerenciar contratos aqui</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="returns" className="space-y-6">
            <Card className="zyon-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gerenciar Rendimentos</CardTitle>
                    <CardDescription>
                      Cadastre e confirme pagamentos de rendimentos
                    </CardDescription>
                  </div>
                  <Button className="zyon-button" disabled>
                    <DollarSign className="h-4 w-4 mr-2" />
                    Novo Rendimento
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Funcionalidade em desenvolvimento</p>
                  <p className="text-sm">Em breve você poderá gerenciar rendimentos aqui</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="zyon-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-accent" />
                  <span>Configurações do Sistema</span>
                </CardTitle>
                <CardDescription>
                  Configure parâmetros gerais do portal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center py-8 text-muted-foreground">
                    <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Configurações em desenvolvimento</p>
                    <p className="text-sm">Em breve você poderá configurar o sistema aqui</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default AdminPanel

