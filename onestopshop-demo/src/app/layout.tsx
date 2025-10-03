interface RootLayoutProps {
  children: React.ReactNode
}

export const metadata = {
  title: 'OneStopShop',
  description: 'Your one-stop shop for all your needs',
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    &lt;html lang="en">
      &lt;body>
        &lt;div className="flex flex-col min-h-screen">
          &lt;main id="main" className="flex-1">
            {children}
          &lt;/main>
        &lt;/div>
      &lt;/body>
    &lt;/html>
  )
}

export default RootLayout