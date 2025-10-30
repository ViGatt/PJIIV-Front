import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Users, Calendar, Clock, MapPin, TrendingUp, AlertTriangle, UserCheck, Upload } from 'lucide-react'
import StudentAnalysis from './components/StudentAnalysis'
import DataEntry from './components/DataEntry'
import './App.css'

// Dados simulados baseados na análise realizada
const attendanceData = {
  overview: {
    totalStudents: 50,
    totalRecords: 9000,
    presentCount: 8083,
    absentCount: 917,
    attendanceRate: 89.8
  },
  byDay: [
    { day: 'Segunda', dayNum: 0, absences: 131 },
    { day: 'Terça', dayNum: 1, absences: 110 },
    { day: 'Quarta', dayNum: 2, absences: 134 },
    { day: 'Quinta', dayNum: 3, absences: 129 },
    { day: 'Sexta', dayNum: 4, absences: 146 },
    { day: 'Sábado', dayNum: 5, absences: 152 },
    { day: 'Domingo', dayNum: 6, absences: 115 }
  ],
  byHour: [
    { hour: '08:00', absences: 295 },
    { hour: '10:00', absences: 309 },
    { hour: '14:00', absences: 313 }
  ],
  byRoom: [
    { room: 'ROOM_01', absences: 190 },
    { room: 'ROOM_02', absences: 190 },
    { room: 'ROOM_03', absences: 187 },
    { room: 'ROOM_04', absences: 163 },
    { room: 'ROOM_05', absences: 187 }
  ],
  pieData: [
    { name: 'Presente', value: 8083, color: '#22c55e' },
    { name: 'Ausente', value: 917, color: '#ef4444' }
  ]
}

function App() {
  const [selectedTab, setSelectedTab] = useState('overview')

  const StatCard = ({ title, value, description, icon: Icon, trend }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {trend && (
          <div className="flex items-center pt-1">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="text-xs text-green-500 ml-1">{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Dashboard de Monitoramento de Presença Escolar
          </h1>
          <p className="text-lg text-gray-600">
            Sistema de análise de dados IoT com Machine Learning para monitoramento de ausências
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total de Estudantes"
            value={attendanceData.overview.totalStudents}
            description="Estudantes monitorados"
            icon={Users}
          />
          <StatCard
            title="Taxa de Presença"
            value={`${attendanceData.overview.attendanceRate}%`}
            description="Taxa geral de presença"
            icon={TrendingUp}
            trend="+2.1% vs mês anterior"
          />
          <StatCard
            title="Total de Ausências"
            value={attendanceData.overview.absentCount}
            description="Ausências registradas"
            icon={AlertTriangle}
          />
          <StatCard
            title="Registros Processados"
            value={`${(attendanceData.overview.totalRecords / 1000).toFixed(1)}k`}
            description="Dados IoT coletados"
            icon={Calendar}
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="daily">Por Dia</TabsTrigger>
            <TabsTrigger value="hourly">Por Horário</TabsTrigger>
            <TabsTrigger value="rooms">Por Sala</TabsTrigger>
            <TabsTrigger value="students">Análise por Aluno</TabsTrigger>
            <TabsTrigger value="dataentry">Entrada de Dados</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Distribuição de Presença vs Ausência</CardTitle>
                  <CardDescription>
                    Proporção geral de presença e ausência dos estudantes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={attendanceData.pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {attendanceData.pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Insights do Modelo de ML</CardTitle>
                  <CardDescription>
                    Resultados da análise preditiva com Random Forest
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Acurácia do Modelo</span>
                    <Badge variant="secondary">87%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Precisão (Presente)</span>
                    <Badge variant="secondary">90%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Recall (Presente)</span>
                    <Badge variant="secondary">97%</Badge>
                  </div>
                  <div className="pt-4">
                    <p className="text-sm text-gray-600">
                      O modelo consegue prever com alta precisão quando um estudante estará presente,
                      mas tem dificuldade para identificar ausências devido ao desbalanceamento dos dados.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="daily" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Ausências por Dia da Semana
                </CardTitle>
                <CardDescription>
                  Padrão de ausências ao longo da semana
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={attendanceData.byDay}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="absences" fill="#ef4444" name="Ausências" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hourly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Ausências por Horário
                </CardTitle>
                <CardDescription>
                  Distribuição de ausências nos diferentes períodos do dia
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={attendanceData.byHour}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="absences" fill="#f59e0b" name="Ausências" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rooms" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Ausências por Sala
                </CardTitle>
                <CardDescription>
                  Comparação de ausências entre as diferentes salas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={attendanceData.byRoom}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="room" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="absences" fill="#8b5cf6" name="Ausências" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <StudentAnalysis />
          </TabsContent>

          <TabsContent value="dataentry" className="space-y-6">
            <DataEntry />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500">
          <p>Sistema desenvolvido com React, Machine Learning e análise de dados IoT</p>
        </div>
      </div>
    </div>
  )
}

export default App

