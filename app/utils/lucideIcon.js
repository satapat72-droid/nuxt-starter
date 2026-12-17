import { markRaw } from 'vue'
import * as icons from '@lucide/vue'

function toPascalCase(kebab) {
  return kebab
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

export function lucideIcon(name, fallback = 'help-circle') {
  const icon = icons[toPascalCase(name ?? '')] ?? icons[toPascalCase(fallback)] ?? icons.HelpCircle
  return markRaw(icon)
}
