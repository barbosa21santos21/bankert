import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, DollarSign } from 'lucide-react'

const InvestorChart = ({ data = [] }) => {
  // Dados de exemplo se não houver dados reais
  const defaultData = [
    { month: 'Jan', value: 5000, accumulated: 5000 },
    { month: 'Fev', value: 5200, accumulated: 10200 },
    { month: 'Mar', value: 5100, accumulated: 15300 },
    { month: 'Abr', value: 5300, accumulated: 20600 },
    { month: 'Mai', value: 5150, accumulated: 25750 },
    { month: 'Jun', value: 5400, accumulated: 31150 },
    { month: 'Jul', value: 5250, accumulated: 36400 },
    { month: 'Ago', value: 5500, accumulated: 41900 },
    { month: 'Set', value: 5350, accumulated: 47250 },
    { month: 'Out', value: 5600, accumulated: 52850 },
    { month: 'Nov', value: 5450, accumulated: 58300 },
    { month: 'Dez', value: 5700, accumulated: 64000 }
  ]

  const chartData = data.length > 0 ? data : defaultData

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">{`${label} 2024`}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-muted-foreground">
                {entry.dataKey === 'value' ? 'Rendimento:' : 'Acumulado:'}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {formatCurrency(entry.value)}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  const totalGains = chartData.reduce((sum, item) => sum + item.value, 0)
  const averageGain = totalGains / chartData.length
  const lastValue = chartData[chartData.length - 1]?.accumulated || 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Gráfico de Evolução Mensal */}
      <Card className="zyon-card col-span-1 lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                <span>Evolução de Rendimentos</span>
              </CardTitle>
              <CardDescription>
                Acompanhe o crescimento dos seus investimentos ao longo do tempo
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-accent">
                {formatCurrency(lastValue)}
              </div>
              <div className="text-sm text-muted-foreground">
                Total Acumulado
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAccumulated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis 
                  dataKey="month" 
                  stroke="#9ca3af"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#9ca3af"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="accumulated"
                  stroke="#00d4ff"
                  strokeWidth={3}
                  fill="url(#colorAccumulated)"
                  name="Acumulado"
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#1e3a8a"
                  strokeWidth={2}
                  dot={{ fill: '#1e3a8a', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#1e3a8a', strokeWidth: 2, fill: '#00d4ff' }}
                  name="Rendimento Mensal"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Cards de Estatísticas */}
      <Card className="zyon-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Rendimento Total</CardTitle>
          <DollarSign className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-accent">
            {formatCurrency(totalGains)}
          </div>
          <p className="text-xs text-muted-foreground">
            Soma de todos os rendimentos recebidos
          </p>
        </CardContent>
      </Card>

      <Card className="zyon-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Média Mensal</CardTitle>
          <TrendingUp className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-500">
            {formatCurrency(averageGain)}
          </div>
          <p className="text-xs text-muted-foreground">
            Rendimento médio por mês
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default InvestorChart

