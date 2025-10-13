// src/App.tsx
import AuthGate from "./components/AuthGate";
import AppRouter from "./router"; // ⬅️ import por defecto del componente

export default function App() {
  return (
    <AuthGate>
      <AppRouter />
    </AuthGate>
  );
}

