import React, { createContext, useCallback, useContext, useState } from 'react';
import { FORMULAS_BY_ID } from '../data';

interface FormulaDrawerContextValue {
  stack: string[];
  activeFormulaId: string | null;
  isOpen: boolean;
  openFormula: (formulaId: string) => void;
  pushFormula: (formulaId: string) => void;
  popFormula: () => void;
  goToStackIndex: (index: number) => void;
  closeDrawer: () => void;
  jumpToSource: (formulaId: string) => void;
}

const FormulaDrawerContext = createContext<FormulaDrawerContextValue | null>(null);

export const FormulaDrawerProvider: React.FC<{
  onNavigateToFormula: (formulaId: string) => void;
  children: React.ReactNode;
}> = ({ onNavigateToFormula, children }) => {
  const [stack, setStack] = useState<string[]>([]);

  const openFormula = useCallback((formulaId: string) => {
    if (!FORMULAS_BY_ID[formulaId]) return;
    setStack([formulaId]);
  }, []);

  const pushFormula = useCallback((formulaId: string) => {
    if (!FORMULAS_BY_ID[formulaId]) return;
    setStack((prev) => {
      const existingIdx = prev.indexOf(formulaId);
      if (existingIdx !== -1) {
        return prev.slice(0, existingIdx + 1);
      }
      return [...prev, formulaId];
    });
  }, []);

  const popFormula = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : []));
  }, []);

  const goToStackIndex = useCallback((index: number) => {
    setStack((prev) => prev.slice(0, index + 1));
  }, []);

  const closeDrawer = useCallback(() => {
    setStack([]);
  }, []);

  const jumpToSource = useCallback(
    (formulaId: string) => {
      setStack([]);
      onNavigateToFormula(formulaId);
    },
    [onNavigateToFormula]
  );

  const activeFormulaId = stack.length > 0 ? stack[stack.length - 1] : null;

  return (
    <FormulaDrawerContext.Provider
      value={{
        stack,
        activeFormulaId,
        isOpen: stack.length > 0,
        openFormula,
        pushFormula,
        popFormula,
        goToStackIndex,
        closeDrawer,
        jumpToSource
      }}
    >
      {children}
    </FormulaDrawerContext.Provider>
  );
};

export function useFormulaDrawer(): FormulaDrawerContextValue {
  const ctx = useContext(FormulaDrawerContext);
  if (!ctx) throw new Error('useFormulaDrawer must be used within FormulaDrawerProvider');
  return ctx;
}
