import React, { useState, useEffect } from 'react'
import { MOCK_STUDENTS, MOCK_ROOMS } from '../mockData'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Upload, Plus, RefreshCw, CheckCircle, AlertCircle, Download } from 'lucide-react'

const DataEntry = () => {
  const [students, setStudents] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  // Estado para registro individual
  const [singleRecord, setSingleRecord] = useState({
    student_id: '',
    room_id: '',
    presence_status: '',
    date: '',
    hour: ''
  })

  // Estado para upload em lote
  const [bulkData, setBulkData] = useState('')
  const [retrainLoading, setRetrainLoading] = useState(false)

  useEffect(() => {
    fetchStudentsAndRooms()
  }, [])

  // Função mock para simular a chamada de API e carregar dados fictícios
  const fetchStudentsAndRooms = async () => {
    // Simula um atraso de rede
    await new Promise(resolve => setTimeout(resolve, 500)) 
    
    setStudents(MOCK_STUDENTS)
    setRooms(MOCK_ROOMS)
  }

  const showMessage = (text, type = 'info') => {
    setMessage(text)
    setMessageType(type)
    setTimeout(() => {
      setMessage('')
      setMessageType('')
    }, 5000)
  }

  const handleSingleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simula a chamada de API
      await new Promise(resolve => setTimeout(resolve, 500))
      const response = { ok: true, json: async () => ({ message: 'Registro simulado adicionado com sucesso!' }) }
      /*
      const response = await fetch('/api/attendance/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(singleRecord),
      })
*/

      const data = await response.json()

      if (response.ok) {
        showMessage('Registro adicionado com sucesso!', 'success')
        setSingleRecord({
          student_id: '',
          room_id: '',
          presence_status: '',
          date: '',
          hour: ''
        })
      } else {
        showMessage(data.error || 'Erro ao adicionar registro', 'error')
      }
    } catch (error) {
      showMessage('Erro de conexão', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleBulkSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const parsedData = JSON.parse(bulkData)
      
      // Simula a chamada de API
      await new Promise(resolve => setTimeout(resolve, 500))
      const response = { ok: true, json: async () => ({ added_count: parsedData.records.length, message: 'Registros simulados adicionados com sucesso!' }) }
      /*
      const response = await fetch('/api/attendance/bulk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsedData),
      })
*/

      const data = await response.json()

      if (response.ok) {
        showMessage(`${data.added_count} registros adicionados com sucesso!`, 'success')
        if (data.errors && data.errors.length > 0) {
          console.log('Erros encontrados:', data.errors)
        }
        setBulkData('')
      } else {
        showMessage(data.error || 'Erro ao adicionar registros', 'error')
      }
    } catch (error) {
      if (error instanceof SyntaxError) {
        showMessage('Formato JSON inválido', 'error')
      } else {
        showMessage('Erro de conexão', 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRetrain = async () => {
    setRetrainLoading(true)

    try {
      // Simula a chamada de API
      await new Promise(resolve => setTimeout(resolve, 500))
      const response = { ok: true, json: async () => ({ accuracy: 0.95, message: 'Modelo simulado retreinado!' }) }
      /*
      const response = await fetch('/api/attendance/retrain', {
        method: 'POST',
      })
*/

      const data = await response.json()

      if (response.ok) {
        showMessage(`Modelo retreinado! Nova acurácia: ${(data.accuracy * 100).toFixed(2)}%`, 'success')
      } else {
        showMessage(data.error || 'Erro ao retreinar modelo', 'error')
      }
    } catch (error) {
      showMessage('Erro de conexão', 'error')
    } finally {
      setRetrainLoading(false)
    }
  }

  const downloadTemplate = async () => {
    try {
      // Simula a chamada de API
      const templateData = {
        example: {
          records: [
            { "student_id": "ALUNO_001", "room_id": "SALA_01", "presence_status": "presente", "date": "2025-09-18", "hour": 8 },
            { "student_id": "ALUNO_002", "room_id": "SALA_02", "presence_status": "ausente", "date": "2025-09-18", "hour": 10 }
          ]
        }
      }
      const response = { ok: true, json: async () => templateData }
      /*
      const response = await fetch('/api/attendance/template')
*/
      const template = await response.json()
      
      const blob = new Blob([JSON.stringify(template.example, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'template_presenca.json'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      showMessage('Template baixado com sucesso!', 'success')
    } catch (error) {
      showMessage('Erro ao baixar template', 'error')
    }
  }

  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  return (
    <div className="space-y-6">
      {/* Mensagem de Status */}
      {message && (
        <div className={`p-4 rounded-lg flex items-center gap-2 ${
          messageType === 'success' ? 'bg-green-50 text-green-700 border border-green-200' :
          messageType === 'error' ? 'bg-red-50 text-red-700 border border-red-200' :
          'bg-blue-50 text-blue-700 border border-blue-200'
        }`}>
          {messageType === 'success' ? <CheckCircle className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
          {message}
        </div>
      )}

      <Tabs defaultValue="single" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="single">Registro Individual</TabsTrigger>
          <TabsTrigger value="bulk">Upload em Lote</TabsTrigger>
          <TabsTrigger value="retrain">Retreinar Modelo</TabsTrigger>
        </TabsList>

        {/* Registro Individual */}
        <TabsContent value="single">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Adicionar Registro de Presença
              </CardTitle>
              <CardDescription>
                Adicione um registro individual de presença ou ausência
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSingleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="student">Aluno</Label>
                    <Select value={singleRecord.student_id} onValueChange={(value) => setSingleRecord({...singleRecord, student_id: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o aluno" />
                      </SelectTrigger>
                      <SelectContent>
                        {students.map((student) => (
                          <SelectItem key={student} value={student}>
                            {student}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="room">Sala</Label>
                    <Select value={singleRecord.room_id} onValueChange={(value) => setSingleRecord({...singleRecord, room_id: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a sala" />
                      </SelectTrigger>
                      <SelectContent>
                        {rooms.map((room) => (
                          <SelectItem key={room} value={room}>
                            {room}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select value={singleRecord.presence_status} onValueChange={(value) => setSingleRecord({...singleRecord, presence_status: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Presente ou Ausente" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="presente">Presente</SelectItem>
                        <SelectItem value="ausente">Ausente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hour">Horário</Label>
                    <Select value={singleRecord.hour} onValueChange={(value) => setSingleRecord({...singleRecord, hour: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o horário" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="8">08:00</SelectItem>
                        <SelectItem value="10">10:00</SelectItem>
                        <SelectItem value="14">14:00</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="date">Data</Label>
                    <Input
                      id="date"
                      type="date"
                      value={singleRecord.date}
                      onChange={(e) => setSingleRecord({...singleRecord, date: e.target.value})}
                      max={getTodayDate()}
                    />
                  </div>
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Adicionando...' : 'Adicionar Registro'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Upload em Lote */}
        <TabsContent value="bulk">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload de Múltiplos Registros
              </CardTitle>
              <CardDescription>
                Adicione múltiplos registros de uma vez usando formato JSON
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button onClick={downloadTemplate} variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Baixar Template
                </Button>
              </div>

              <form onSubmit={handleBulkSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bulkData">Dados JSON</Label>
                  <Textarea
                    id="bulkData"
                    placeholder='{"records": [{"student_id": "STUDENT_001", "room_id": "ROOM_01", "presence_status": "presente", "date": "2025-09-18", "hour": 8}]}'
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                    rows={10}
                    className="font-mono text-sm"
                  />
                </div>

                <Button type="submit" disabled={loading || !bulkData.trim()} className="w-full">
                  {loading ? 'Processando...' : 'Adicionar Registros'}
                </Button>
              </form>

              <div className="text-sm text-gray-600 space-y-2">
                <p><strong>Formato esperado:</strong></p>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
{`{
  "records": [
    {
      "student_id": "STUDENT_001",
      "room_id": "ROOM_01", 
      "presence_status": "presente",
      "date": "2025-09-18",
      "hour": 8
    }
  ]
}`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Retreinar Modelo */}
        <TabsContent value="retrain">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Retreinar Modelo de Machine Learning
              </CardTitle>
              <CardDescription>
                Retreine o modelo com os novos dados adicionados para melhorar a precisão
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Como funciona o retreinamento:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• O modelo será retreinado com todos os dados disponíveis</li>
                  <li>• Novos padrões de ausência serão aprendidos</li>
                  <li>• A precisão das previsões pode melhorar</li>
                  <li>• O processo pode levar alguns segundos</li>
                </ul>
              </div>

              <Button 
                onClick={handleRetrain} 
                disabled={retrainLoading}
                className="w-full"
                size="lg"
              >
                {retrainLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Retreinando Modelo...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retreinar Modelo
                  </>
                )}
              </Button>

              <div className="text-sm text-gray-600">
                <p><strong>Dica:</strong> Execute o retreinamento após adicionar uma quantidade significativa de novos dados para obter melhores resultados.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default DataEntry

