import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { fetchStudentById } from '../data/api';

export default function Details({ route }) {
  const { id } = route.params || {};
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
        setError('Erro ao carregar aluno.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text>Carregando...</Text>
      </View>
    );
  }

  if (error || !student) {
    return (
      <View style={styles.center}>
        <Text>{error || 'Aluno não encontrado.'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{student.nome}</Text>
      <Text style={styles.field}>ID: {student.id}</Text>
      {/* Ajuste com os campos reais da API */}
      {/* <Text style={styles.field}>Email: {student.email}</Text> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 32, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  field: { fontSize: 16, marginTop: 4 },
});
