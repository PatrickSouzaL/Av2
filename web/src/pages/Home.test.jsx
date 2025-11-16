import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import * as api from '../lib/api';

describe('Home', () => {
  beforeEach(() => {
    vi.spyOn(api, 'fetchStudents').mockResolvedValue([
      { id: 1, nome: 'Aluno 1' },
      { id: 2, nome: 'Aluno 2' },
    ]);
  });

  it('deve renderizar a lista de alunos', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(screen.getByText('Alunos')).toBeInTheDocument();

    // Espera os dados carregarem
    await waitFor(() => {
      expect(screen.getByText('Aluno 1')).toBeInTheDocument();
      expect(screen.getByText('Aluno 2')).toBeInTheDocument();
    });
  });
});
