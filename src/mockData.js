// Dados fictícios para simular a resposta do backend
export const MOCK_STUDENTS = [
  "ALUNO_001",
  "ALUNO_002",
  "ALUNO_003",
  "ALUNO_004",
  "ALUNO_005",
  "ALUNO_006",
  "ALUNO_007",
  "ALUNO_008",
  "ALUNO_009",
  "ALUNO_010",
];

export const MOCK_ROOMS = [
  "SALA_01",
  "SALA_02",
  "SALA_03",
  "SALA_04",
  "SALA_05",
];

export const MOCK_STUDENTS_ANALYSIS = {
  summary: {
    total_students: 10,
    total_records: 500,
    average_absence_rate: 15.5,
  },
  students: [
    {
      student_id: "ALUNO_001",
      total_absences: 15,
      total_records: 100,
      absence_rate: 15.0,
      risk_level: "Médio",
      recent_absences_count: 2,
    },
    {
      student_id: "ALUNO_002",
      total_absences: 5,
      total_records: 100,
      absence_rate: 5.0,
      risk_level: "Baixo",
      recent_absences_count: 0,
    },
    {
      student_id: "ALUNO_003",
      total_absences: 30,
      total_records: 100,
      absence_rate: 30.0,
      risk_level: "Alto",
      recent_absences_count: 5,
    },
    {
      student_id: "ALUNO_004",
      total_absences: 10,
      total_records: 100,
      absence_rate: 10.0,
      risk_level: "Baixo",
      recent_absences_count: 0,
    },
    {
      student_id: "ALUNO_005",
      total_absences: 25,
      total_records: 100,
      absence_rate: 25.0,
      risk_level: "Alto",
      recent_absences_count: 3,
    },
    {
      student_id: "ALUNO_006",
      total_absences: 12,
      total_records: 100,
      absence_rate: 12.0,
      risk_level: "Médio",
      recent_absences_count: 1,
    },
    {
      student_id: "ALUNO_007",
      total_absences: 8,
      total_records: 100,
      absence_rate: 8.0,
      risk_level: "Baixo",
      recent_absences_count: 0,
    },
    {
      student_id: "ALUNO_008",
      total_absences: 18,
      total_records: 100,
      absence_rate: 18.0,
      risk_level: "Médio",
      recent_absences_count: 2,
    },
    {
      student_id: "ALUNO_009",
      total_absences: 40,
      total_records: 100,
      absence_rate: 40.0,
      risk_level: "Crítico",
      recent_absences_count: 7,
    },
    {
      student_id: "ALUNO_010",
      total_absences: 3,
      total_records: 100,
      absence_rate: 3.0,
      risk_level: "Baixo",
      recent_absences_count: 0,
    },
  ],
};

export const MOCK_STUDENT_DETAILS = {
  ALUNO_001: {
    total_absences: 15,
    total_records: 100,
    absences_by_room: {
      SALA_01: 5,
      SALA_02: 7,
      SALA_03: 3,
    },
    absences_by_hour: {
      8: 5,
      10: 5,
      14: 5,
    },
    weekly_trend: {
      1: 5,
      2: 4,
      3: 3,
      4: 3,
    },
  },
  ALUNO_003: {
    total_absences: 30,
    total_records: 100,
    absences_by_room: {
      SALA_01: 10,
      SALA_04: 10,
      SALA_05: 10,
    },
    absences_by_hour: {
      8: 10,
      12: 10,
      16: 10,
    },
    weekly_trend: {
      1: 10,
      2: 8,
      3: 6,
      4: 6,
    },
  },
  // Adicionar mais detalhes conforme necessário
};
