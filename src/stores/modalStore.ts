import { atom } from 'nanostores';

export const $isModalOpen = atom(false); // Estado inicial: cerrado

export function openModal() {
  $isModalOpen.set(true);
}

export function closeModal() {
  $isModalOpen.set(false);
}