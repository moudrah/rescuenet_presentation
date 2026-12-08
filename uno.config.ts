import { defineConfig } from 'unocss'

export default defineConfig({
  shortcuts: {
    'bg-main': 'bg-purple-50 text-purple-900 dark:bg-[#121212] dark:text-purple-100',
    'border-image': 'border border-[#121212] border-opacity-10 shadow-md shadow-[#121212] dark:border-purple-100 dark:border-opacity-10 dark:shadow-purple-100',
    'bg-barBottom': 'bg-purple-900 text-purple-50 dark:bg-purple-900 dark:text-purple-50',
  },
  theme: {
    fontFamily: {
      sans: '"Rubik", ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji"',
      mono: '"Fira Code", monospace',
    },
  },
})
