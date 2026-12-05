import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn-style class joiner: clsx + tailwind-merge. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
