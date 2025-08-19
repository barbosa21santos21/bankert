import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  DollarSign, 
  Calendar,
  Download,
  LogOut,
  Clock,
  TrendingUp
} from 'lucide-react'
import InvestorChart from './InvestorChart'
import zyonLogo from '../assets/zyon-logo.jpg'

const Dashboard = ({ user, onLogout }) => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/investor/dashboard', {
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
    } finally {
      setLoading(false)
    }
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
      <header className="dashboard-header">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src={zyonLogo} 
              alt="ZYON Logo" 
              className="h-10 w-auto object-contain"
            />
            <div>
              <h1 className="text-xl font-bold zyon-text-gradient">Portal ZYON</h1>
              <p className="text-sm text-muted-foreground">Área do Investidor</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">{user.full_name}</p>
              <p className="text-sm text-muted-foreground">Investidor</p>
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

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="text-center space-y-2 animate-fade-in">
          <h2 className="text-3xl font-bold">
            Bem-vindo, <span className="zyon-text-gradient">{user.full_name}</span>
          </h2>
          <p className="text-muted-foreground">
            Acompanhe seus investimentos e rendimentos em tempo real
          </p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          <Card className="zyon-card hover-lift">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contratos Ativos</CardTitle>
              <FileText className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                {dashboardData?.active_contracts || 1}
              </div>
              <p className="text-xs text-muted-foreground">
                Investimentos em andamento
              </p>
            </CardContent>
          </Card>

          <Card className="zyon-card hover-lift">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rendimento Mensal</CardTitle>
              <DollarSign className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                {formatCurrency(dashboardData?.monthly_return || 5500)}
              </div>
              <p className="text-xs text-muted-foreground">
                Último rendimento recebido
              </p>
            </CardContent>
          </Card>

          <Card className="zyon-card hover-lift">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investido</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {formatCurrency(dashboardData?.total_invested || 100000)}
              </div>
              <p className="text-xs text-muted-foreground">
                Capital total aplicado
              </p>
            </CardContent>
          </Card>

          <Card className="zyon-card hover-lift">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Meses Restantes</CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">
                {dashboardData?.months_remaining || 24}
              </div>
              <p className="text-xs text-muted-foreground">
                Até o fim do contrato
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Gráfico de Evolução */}
        <div className="animate-slide-right">
          <InvestorChart data={dashboardData?.chart_data} />
        </div>

        {/* Seção de Contratos e Rendimentos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up">
          {/* Meus Contratos */}
          <Card className="zyon-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-accent" />
                    <span>Meus Contratos</span>
                  </CardTitle>
                  <CardDescription>
                    Visualize e baixe seus contratos
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-border hover:bg-accent/10">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-card/30">
                  <div>
                    <h3 className="font-medium">Contrato #001-2024</h3>
                    <p className="text-sm text-muted-foreground">Investimento Principal</p>
                    <p className="text-sm text-accent font-medium">
                      {formatCurrency(100000)} - 36 meses
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant="default" className="mb-2">Ativo</Badge>
                    <p className="text-sm text-muted-foreground">
                      Início: 01/01/2024
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Histórico de Rendimentos */}
          <Card className="zyon-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="h-5 w-5 text-green-500" />
                    <span>Rendimentos Recentes</span>
                  </CardTitle>
                  <CardDescription>
                    Últimos pagamentos recebidos
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-border hover:bg-accent/10">
                  <Download className="h-4 w-4 mr-2" />
                  Extrato
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { month: 'Dezembro 2024', amount: 5700, date: '2024-12-05', status: 'Pago' },
                  { month: 'Novembro 2024', amount: 5450, date: '2024-11-05', status: 'Pago' },
                  { month: 'Outubro 2024', amount: 5600, date: '2024-10-05', status: 'Pago' },
                  { month: 'Setembro 2024', amount: 5350, date: '2024-09-05', status: 'Pago' }
                ].map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg bg-card/20">
                    <div>
                      <p className="font-medium text-sm">{payment.month}</p>
                      <p className="text-xs text-muted-foreground">
                        Pago em {formatDate(payment.date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-500">
                        {formatCurrency(payment.amount)}
                      </p>
                      <Badge variant="secondary" className="text-xs">
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Seção de Ações Rápidas */}
        <Card className="zyon-card animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-accent" />
              <span>Ações Rápidas</span>
            </CardTitle>
            <CardDescription>
              Acesse rapidamente as funcionalidades mais utilizadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="zyon-button h-auto p-4 flex-col space-y-2">
                <FileText className="h-6 w-6" />
                <span>Baixar Contrato</span>
                <span className="text-xs opacity-80">PDF completo</span>
              </Button>
              
              <Button className="zyon-button h-auto p-4 flex-col space-y-2">
                <Download className="h-6 w-6" />
                <span>Extrato Completo</span>
                <span className="text-xs opacity-80">Excel/PDF</span>
              </Button>
              
              <Button className="zyon-button h-auto p-4 flex-col space-y-2">
                <DollarSign className="h-6 w-6" />
                <span>Histórico Detalhado</span>
                <span className="text-xs opacity-80">Todos os pagamentos</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

