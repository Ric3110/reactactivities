import { useState } from "react"

function AttendanceChecker() {
  const [employeeName, setEmployeeName] = useState("")
  const [timeIn, setTimeIn] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")

  function handleCheck(event) {
    event.preventDefault()

    if (employeeName.trim() === "" && timeIn === "") {
      setResult(null)
      setError("Please enter the employee name and time in.")
      return
    }

    if (employeeName.trim() === "") {
      setResult(null)
      setError("Please enter the employee name.")
      return
    }

    if (timeIn === "") {
      setResult(null)
      setError("Please enter the time in.")
      return
    }

    const numericTime = Number(timeIn)

    if (Number.isNaN(numericTime) || numericTime < 0 || numericTime > 24) {
      setResult(null)
      setError("Please enter a valid decimal time from 0 to 24.")
      return
    }

    if (numericTime <= 7) {
      setError("")
      setResult({
        name: employeeName.trim(),
        time: numericTime,
        status: "On Time",
        message: "Status: On Time – Good job!",
      })
    } else if (numericTime <= 8) {
      setError("")
      setResult({
        name: employeeName.trim(),
        time: numericTime,
        status: "Late",
        message: "Status: Late – Please be on time tomorrow.",
      })
    } else {
      setError("")
      setResult({
        name: employeeName.trim(),
        time: numericTime,
        status: "Very Late",
        message: "Status: Very Late – Report to your supervisor.",
      })
    }
  }

  function handleReset() {
    setEmployeeName("")
    setTimeIn("")
    setResult(null)
    setError("")
  }

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-16">
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="bg-orange-500 px-8 py-7 text-white">
          <h1 className="text-2xl font-bold">
            Employee Attendance Checker
          </h1>

          <p className="mt-1 text-base text-orange-100">
            Activity 5
          </p>
        </div>

        <form onSubmit={handleCheck} className="p-8">
          <div className="mb-5">
            <label
              htmlFor="employeeName"
              className="mb-2 block font-semibold text-slate-800"
            >
              Employee Name
            </label>

            <input
              id="employeeName"
              type="text"
              value={employeeName}
              onChange={(event) => setEmployeeName(event.target.value)}
              placeholder="Enter employee name"
              className="w-full rounded-xl border border-slate-300 px-5 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="timeIn"
              className="mb-2 block font-semibold text-slate-800"
            >
              Time In
            </label>

            <input
              id="timeIn"
              type="number"
              min="0"
              max="24"
              step="0.01"
              value={timeIn}
              onChange={(event) => setTimeIn(event.target.value)}
              placeholder="e.g. 8.5 = 8:30 AM"
              className="w-full rounded-xl border border-slate-300 px-5 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {result && (
            <div className="mb-5 rounded-xl border border-orange-200 bg-orange-50 p-5">
              <h2 className="mb-4 font-bold text-slate-800">
                Attendance Result
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Employee Name</span>
                  <span className="font-semibold text-slate-800">{result.name}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Time In</span>
                  <span className="font-semibold text-slate-800">{result.time}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Attendance Status</span>
                  <span
                    className={`font-bold ${
                      result.status === "On Time"
                        ? "text-green-600"
                        : result.status === "Late"
                        ? "text-amber-500"
                        : "text-red-500"
                    }`}
                  >
                    {result.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-white px-4 py-3 text-sm leading-6 text-slate-600">
                {result.message}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              type="submit"
              className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Check Attendance
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-200"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default AttendanceChecker