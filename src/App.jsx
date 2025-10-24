import './App.css'
import Pages from "@/pages/index.jsx"
import { Toaster } from "@/components/ui/toaster"
import { AuthProvider } from "@/contexts/AuthContext"
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt"

function App() {
  return (
    <AuthProvider>
      <Pages />
      <Toaster />
      <PWAInstallPrompt />
    </AuthProvider>
  )
}

export default App
