import axios from 'axios';

const api = axios.create({
  baseURL: 'https://proweb.leoproti.com.br',
});

export async function fetchStudents() {
  const response = await api.get('/alunos');
  return response.data;
}

export async function fetchStudentById(id) {
  const response = await api.get(`/alunos/${id}`);
  return response.data;
}
