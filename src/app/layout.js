import './globals.css'

export const metadata = {
  title: 'Mutasim Makin — Systems / Commerce / Intelligence',
  description: 'Portfolio of Mutasim Makin, Computer & Control Engineer working across e-commerce, technical SEO, AI, robotics, and embedded systems.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
