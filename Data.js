import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'gpa-calculator.modules';

const defaultModules = [
  { code: 'C346', grade: 'A', credits: 4 },
  { code: 'C216', grade: 'B', credits: 2 },
];

export const gradePoints = {
  A: 4, DIST: 4, 'B+': 3.5, B: 3, 'C+': 2.5, C: 2, 'D+': 1.5, D: 1, F: 0,
};

export async function loadModules() {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return defaultModules;
  }

  return JSON.parse(saved);
}

export function saveModules(modules) {
  const modulesText = JSON.stringify(modules);
  return AsyncStorage.setItem(STORAGE_KEY, modulesText);
}

export function getModuleErrors(modules, code, credits, editingIndex) {
  let codeError = '';
  if (!code) {
    codeError = 'Enter a module code.';
  } else if (modules.some((item, index) => index !== editingIndex && item.code === code)) {
    codeError = 'This module is already in the list.';
  }
  const creditsError = Number.isFinite(credits) && credits > 0 ? '' : 'Enter a number greater than zero.';
  return { codeError, creditsError };
}

export function calculateGPA(modules) {
  let totalPoints = 0;
  let totalCredits = 0;

  for (const item of modules) {
    totalPoints += gradePoints[item.grade] * item.credits;
    totalCredits += item.credits;
  }

  if (totalCredits === 0) return { gpa: null, totalCredits: 0 };
  return { gpa: (totalPoints / totalCredits).toFixed(2), totalCredits };
}
