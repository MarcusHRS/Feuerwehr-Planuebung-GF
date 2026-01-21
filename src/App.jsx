import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MainMenu } from "@/components/MainMenu"
import { Simulation } from "@/components/Simulation"      // WICHTIG: Mit { } wenn es kein default export ist, sonst ohne.
import { ScenarioEditor } from "@/components/ScenarioEditor" // Hier auch checken!

// Da wir oben in Simulation.jsx "export function Simulation" (named export) benutzt haben,
// müssen wir es hier eigentlich mit { Simulation } importieren.
// FALLS du in Simulation.jsx "export default Simulation" stehen hast, lass die Klammern weg.
// Mein Code oben nutzt "export function", also brauchen wir Klammern:

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/sim" element={<Simulation />} />
        <Route path="/editor" element={<ScenarioEditor />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App