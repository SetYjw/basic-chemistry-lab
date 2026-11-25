import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ProblemAttempt, UserProgressState } from '../types/chemistry';

const STORAGE_KEY = 'basic-chem-lab-v1';

const DEFAULT_PROGRESS: UserProgressState = {
  completedSectionIds: [],
  bookmarkedFormulaIds: [],
  attempts: {},
  wrongProblemIds: [],
  formulaMistakeCounts: {}
};

interface ProgressContextValue {
  progress: UserProgressState;
  toggleSectionComplete: (sectionId: string) => void;
  toggleBookmarkFormula: (formulaId: string) => void;
  recordAttempt: (attempt: Omit<ProblemAttempt, 'timestamp'>) => void;
  recordFormulaMistake: (formulaId: string) => void;
  removeWrongProblem: (problemId: string) => void;
  clearProgress: () => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadInitialProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      completedSectionIds: Array.isArray(parsed.completedSectionIds) ? parsed.completedSectionIds : [],
      bookmarkedFormulaIds: Array.isArray(parsed.bookmarkedFormulaIds) ? parsed.bookmarkedFormulaIds : [],
      attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
      wrongProblemIds: Array.isArray(parsed.wrongProblemIds) ? parsed.wrongProblemIds : [],
      formulaMistakeCounts:
        parsed.formulaMistakeCounts && typeof parsed.formulaMistakeCounts === 'object'
          ? parsed.formulaMistakeCounts
          : {}
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgressState>(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleSectionComplete = useCallback((sectionId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSectionIds.includes(sectionId);
      return {
        ...prev,
        completedSectionIds: exists
          ? prev.completedSectionIds.filter((id) => id !== sectionId)
          : [...prev.completedSectionIds, sectionId]
      };
    });
  }, []);

  const toggleBookmarkFormula = useCallback((formulaId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedFormulaIds.includes(formulaId);
      return {
        ...prev,
        bookmarkedFormulaIds: exists
          ? prev.bookmarkedFormulaIds.filter((id) => id !== formulaId)
          : [...prev.bookmarkedFormulaIds, formulaId]
      };
    });
  }, []);

  const recordFormulaMistake = useCallback((formulaId: string) => {
    setProgress((prev) => ({
      ...prev,
      formulaMistakeCounts: {
        ...prev.formulaMistakeCounts,
        [formulaId]: (prev.formulaMistakeCounts[formulaId] || 0) + 1
      }
    }));
  }, []);

  const recordAttempt = useCallback((attempt: Omit<ProblemAttempt, 'timestamp'>) => {
    setProgress((prev) => {
      const nextWrong = attempt.correct
        ? prev.wrongProblemIds.filter((id) => id !== attempt.problemId)
        : Array.from(new Set([...prev.wrongProblemIds, attempt.problemId]));

      const nextCounts = { ...prev.formulaMistakeCounts };
      for (const fid of attempt.wrongFormulaIds) {
        nextCounts[fid] = (nextCounts[fid] || 0) + 1;
      }

      return {
        ...prev,
        attempts: {
          ...prev.attempts,
          [attempt.problemId]: {
            ...attempt,
            timestamp: Date.now()
          }
        },
        wrongProblemIds: nextWrong,
        formulaMistakeCounts: nextCounts
      };
    });
  }, []);

  const removeWrongProblem = useCallback((problemId: string) => {
    setProgress((prev) => ({
      ...prev,
      wrongProblemIds: prev.wrongProblemIds.filter((id) => id !== problemId)
    }));
  }, []);

  const clearProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJson = useCallback((raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'JSON 格式无效' };
      }
      setProgress({
        completedSectionIds: Array.isArray(parsed.completedSectionIds) ? parsed.completedSectionIds : [],
        bookmarkedFormulaIds: Array.isArray(parsed.bookmarkedFormulaIds) ? parsed.bookmarkedFormulaIds : [],
        attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
        wrongProblemIds: Array.isArray(parsed.wrongProblemIds) ? parsed.wrongProblemIds : [],
        formulaMistakeCounts:
          parsed.formulaMistakeCounts && typeof parsed.formulaMistakeCounts === 'object'
            ? parsed.formulaMistakeCounts
            : {}
      });
      return { ok: true };
    } catch {
      return { ok: false, error: '无法解析 JSON 文件' };
    }
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleSectionComplete,
        toggleBookmarkFormula,
        recordAttempt,
        recordFormulaMistake,
        removeWrongProblem,
        clearProgress,
        exportProgressJson,
        importProgressJson
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
