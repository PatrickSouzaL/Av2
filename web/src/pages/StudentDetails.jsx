import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { fetchStudentById } from '../lib/api';

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await fetchStudentById(id);
        setStudent(data);
      } catch (err) {
        setError('Erro ao carregar detalhes do aluno.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <Container className="mt-4">
        <Spinner animation="border" size="sm" /> Carregando...
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
        <Button as={Link} to="/" className="mt-3">
          Voltar
        </Button>
      </Container>
    );
  }

  if (!student) {
    return (
      <Container className="mt-4">
        <Alert variant="warning">Aluno não encontrado.</Alert>
        <Button as={Link} to="/" className="mt-3">
          Voltar
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card>
        <Card.Body>
          <Card.Title>{student.nome}</Card.Title>
          <Card.Text><strong>ID:</strong> {student.id}</Card.Text>          
          <Card.Text><strong>Nome:</strong> {student.nome}</Card.Text>          
          <Card.Text><strong>Turma:</strong> {student.turma}</Card.Text>  
          <Card.Text><strong>Curso:</strong> {student.curso}</Card.Text>  
          <Card.Text><strong>Matricula:</strong> {student.matricula}</Card.Text>  
          <Button as={Link} to="/" variant="secondary">
            Voltar
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}
