import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  if (price >= 10000000) {
    const crores = price / 10000000;
    return `₹${crores.toFixed(1).replace(/\.0$/, '')} Crore`;
  } else if (price >= 100000) {
    const lakhs = price / 100000;
    return `₹${lakhs.toFixed(1).replace(/\.0$/, '')} Lakh`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}
