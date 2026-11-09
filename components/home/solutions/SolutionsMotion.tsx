'use client';

// Liga o motor de animação da seção "Soluções integradas" depois que a página monta.
import { useEffect } from 'react';
import { createSolutions } from './solutionsEngine';

export default function SolutionsMotion() {
  useEffect(() => {
    const root = document.getElementById('solucoes');
    return root ? createSolutions(root) : undefined;
  }, []);
  return null;
}
