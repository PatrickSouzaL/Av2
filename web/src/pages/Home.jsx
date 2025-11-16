import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Table, Button, Spinner, Alert } from 'react-bootstrap';
import { fetchStudents } from '../lib/api';

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await fetchStudents();
        setStudents(data);
      } catch (err) {
        setError('Erro ao carregar alunos.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <Container className="mt-4">
      <h1>Alunos</h1>

      {loading && (
        <div className="mt-3">
          <Spinner animation="border" size="sm" /> Carregando...
        </div>
      )}

      {error && (
        <Alert variant="danger" className="mt-3">
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <Table striped bordered hover size="sm" className="mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.nome}</td>
                <td>
                  <Button
                    as={Link}
                    to={`/alunos/${student.id}`}
                    variant="primary"
                    size="sm"
                  >
                    Ver detalhes
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
