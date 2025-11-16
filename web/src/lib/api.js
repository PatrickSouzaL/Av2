import axios from 'axios';

const api = axios.create({
  baseURL: 'https://proweb.leoproti.com.br',
});

// Lista todos os alunos
export async function fetchStudents() {
  const response = await api.get('/alunos');
  return response.data;
}

// Busca detalhes de um aluno por id
export async function fetchStudentById(id) {
  const response = await api.get(`/alunos/${id}`);
  return response.data;
}
