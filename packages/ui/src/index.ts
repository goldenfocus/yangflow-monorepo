import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export { Button } from './button'
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from './card'
export { Input } from './input'
export { Avatar, AvatarFallback, AvatarImage } from './avatar'
export { Loading } from './loading'
export { ThemeProvider, useTheme } from './theme-provider'