import { useState } from "react"

function PasswordChecker() {
  const [password, setPassword] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")

  function handleCheck(event) {
    event.preventDefault()

    if (password === "") {
      setResult(null)
      setError("Please enter a password.")
      return
    }

    if (password.length < 6) {
      setError("")
      setResult({
        strength: "Weak Password",
        message: "Status: Weak – Create a stronger password.",
      })
    } else if (password.length <= 9) {
      setError("")
      setResult({
        strength: "Medium Password",
        message: "Status: Medium – Consider a stronger password.",
      })
    } else {
      setError("")
      setResult({
        strength: "Strong Password",
        message: "Status: Strong – You can use this password.",
      })
    }
  }

  function handleClear() {
    setPassword("")
    setResult(null)
    setError("")
  }

  function strengthColor() {
    if (!result) {
      return ""
    }

    if (result.strength === "Weak Password") {
      return "text-red-500"
    } else if (result.strength === "Medium Password") {
      return "text-amber-500"
    } else {
      return "text-green-600"
    }
  }

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-16">
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="bg-orange-500 px-8 py-7 text-white">
          <h1 className="text-2xl font-bold">
            Password Strength Checker
          </h1>

          <p className="mt-1 text-base text-orange-100">
            Activity 3
          </p>
        </div>

        <form onSubmit={handleCheck} className="p-8">
          <div className="mb-5">
            <label
              htmlFor="checkPassword"
              className="mb-2 block font-semibold text-slate-800"
            >
              Password
            </label>

            <input
              id="checkPassword"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError("")
                setResult(null)
              }}
              placeholder="Enter password"
              className="w-full rounded-xl border border-slate-300 px-5 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />

            <p className="mt-2 text-sm text-slate-400">
              Character count: {password.length}
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {result && (
            <div className="mb-5 rounded-xl border border-orange-200 bg-orange-50 p-5">
              <p className="text-sm text-slate-500">
                Password Status
              </p>

              <h2 className={`mt-1 text-xl font-bold ${strengthColor()}`}>
                {result.strength}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {result.message}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              type="submit"
              className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Check Password
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-200"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default PasswordChecker