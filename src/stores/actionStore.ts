import { atom } from 'nanostores';

// Almacena el ID de la acción actual o un objeto con datos
export const $currentAction = atom<string | null>(null);