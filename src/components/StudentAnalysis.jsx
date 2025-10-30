import React, { useState, useEffect } from 'react'
import { MOCK_STUDENTS_ANALYSIS, MOCK_STUDENT_DETAILS } from '../mockData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Users, AlertTriangle, TrendingUp, Search, User } from 'lucide-react'

const StudentAnalysis = () => {
  const [studentsData, setStudentsData] = useState([])
  const [summary, setSummary] = useState({})
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [studentDetails, setStudentDetails] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStudentsAnalysis()
  }, [])

  // Função mock para simular a chamada de API
  const fetchStudentsAnalysis = async () => {
    // Simula um atraso de rede
    await new Promise(resolve => setTimeout(resolve, 500)) 
    
    // Calcula high_risk_count e medium_risk_count para o summary mockado
    const high_risk_count = MOCK_STUDENTS_ANALYSIS.students.filter(s => s.absence_rate >= 20).length
    const medium_risk_count = MOCK_STUDENTS_ANALYSIS.students.filter(s => s.absence_rate >= 10 && s.absence_rate < 20).length

    setStudentsData(MOCK_STUDENTS_ANALYSIS.students || [])
    setSummary({
      ...MOCK_STUDENTS_ANALYSIS.summary,
      high_risk_count,
      medium_risk_count,
    })
    setLoading(false)
  }

  // Função mock para simular a chamada de API de detalhes do aluno
  const fetchStudentDetails = async (studentId) => {
    // Simula um atraso de rede
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const details = MOCK_STUDENT_DETAILS[studentId] || {
      total_absences: 0,
      total_records: 0,
      absences_by_room: {},
      absences_by_hour: {},
      weekly_trend: {},
    }

    setStudentDetails(details)
    setSelectedStudent(studentId)
  }

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Alto': return 'bg-red-500'
      case 'Médio': return 'bg-yellow-500'
      case 'Baixo': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getRiskTextColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Alto': return 'text-red-700'
      case 'Médio': return 'text-yellow-700'
      case 'Baixo': return 'text-green-700'
      default: return 'text-gray-700'
    }
  }

  const filteredStudents = studentsData.filter(student =>
    student.student_id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Carregando análise de alunos...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Resumo Geral */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.total_students}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risco Alto</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{summary.high_risk_count}</div>
            <p className="text-xs text-muted-foreground">≥20% de ausências</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risco Médio</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.medium_risk_count}</div>
            <p className="text-xs text-muted-foreground">10-19% de ausências</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa Média de Ausência</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.average_absence_rate}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lista de Alunos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Análise por Aluno
            </CardTitle>
            <CardDescription>
              Clique em um aluno para ver detalhes específicos
            </CardDescription>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar aluno..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredStudents.map((student) => (
                <div
                  key={student.student_id}
                  className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedStudent === student.student_id ? 'border-blue-500 bg-blue-50' : ''
                  }`}
                  onClick={() => fetchStudentDetails(student.student_id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{student.student_id}</div>
                      <div className="text-sm text-gray-500">
                        {student.total_absences} ausências de {student.total_records} registros
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getRiskColor(student.risk_level)}>
                        {student.risk_level}
                      </Badge>
                      <div className={`text-lg font-bold ${getRiskTextColor(student.risk_level)}`}>
                        {student.absence_rate}%
                      </div>
                    </div>
                  </div>
                  {student.recent_absences_count > 0 && (
                    <div className="text-xs text-red-600 mt-1">
                      {student.recent_absences_count} ausências na última semana
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detalhes do Aluno Selecionado */}
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedStudent ? `Detalhes - ${selectedStudent}` : 'Selecione um Aluno'}
            </CardTitle>
            <CardDescription>
              {selectedStudent ? 'Análise detalhada do padrão de ausências' : 'Clique em um aluno na lista para ver os detalhes'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {studentDetails ? (
              <div className="space-y-4">
                {/* Estatísticas Básicas */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{studentDetails.total_absences}</div>
                    <div className="text-sm text-gray-600">Total de Ausências</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{studentDetails.total_records}</div>
                    <div className="text-sm text-gray-600">Total de Registros</div>
                  </div>
                </div>

                {/* Ausências por Sala */}
                {Object.keys(studentDetails.absences_by_room).length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Ausências por Sala</h4>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={Object.entries(studentDetails.absences_by_room).map(([room, count]) => ({ room, count }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="room" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#ef4444" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* Ausências por Horário */}
                {Object.keys(studentDetails.absences_by_hour).length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Ausências por Horário</h4>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={Object.entries(studentDetails.absences_by_hour).map(([hour, count]) => ({ hour: `${hour}:00`, count }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#f59e0b" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* Tendência Semanal */}
                {Object.keys(studentDetails.weekly_trend).length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Tendência de Ausências (Últimas Semanas)</h4>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={Object.entries(studentDetails.weekly_trend).map(([week, count]) => ({ week: `Sem ${week}`, count }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <User className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Selecione um aluno na lista para ver os detalhes</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default StudentAnalysis

