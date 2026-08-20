import { BrowserRouter, Route, Link, Routes, useLocation } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Login from "./pages/Login.jsx"
import GradeEvaluation from "./pages/GradeEvaluation.jsx"
import PasswordChecker from "./pages/PasswordChecker.jsx"
import ElectricityBill from "./pages/ElectricityBill.jsx"
import AttendanceChecker from "./pages/AttendanceChecker.jsx"

function Navigation() {
  const location = useLocation()

  function navClass(path) {
    const isActive = location.pathname === path

    return `rounded-lg px-4 py-2 text-base font-semibold transition ${
      isActive
        ? "bg-orange-500 text-white shadow-sm"
        : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
    }`
  }

  return (
    <nav className="border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-lg font-bold text-white">
            R
          </div>

          <span className="text-xl font-bold text-slate-800">
            React Activity Portal
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link className={navClass("/")} to="/">Home</Link>
          <Link className={navClass("/activity-1")} to="/activity-1">Activity 1</Link>
          <Link className={navClass("/activity-2")} to="/activity-2">Activity 2</Link>
          <Link className={navClass("/activity-3")} to="/activity-3">Activity 3</Link>
          <Link className={navClass("/activity-4")} to="/activity-4">Activity 4</Link>
          <Link className={navClass("/activity-5")} to="/activity-5">Activity 5</Link>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <main className="min-h-screen bg-slate-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/activity-1" element={<Login />} />
          <Route path="/activity-2" element={<GradeEvaluation />} />
          <Route path="/activity-3" element={<PasswordChecker />} />
          <Route path="/activity-4" element={<ElectricityBill />} />
          <Route path="/activity-5" element={<AttendanceChecker />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App