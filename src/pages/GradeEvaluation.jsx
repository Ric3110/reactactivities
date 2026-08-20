import { useState } from "react"

function GradeEvaluation() {
  const [studentName, setStudentName] = useState("")
  const [score, setScore] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")

  function handleEvaluate(event) {
    event.preventDefault()

    if (studentName.trim() === "" && score === "") {
      setResult(null)
      setError("Please enter the student name and score.")
      return
    }

    if (studentName.trim() === "") {
      setResult(null)
      setError("Please enter the student name.")
      return
    }

    if (score === "") {
      setResult(null)
      setError("Please enter the score.")
      return
    }

    const numericScore = Number(score)

    if (Number.isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      setResult(null)
      setError("Invalid score")
      return
    }

    let remarks = ""

    if (numericScore >= 90) {
      remarks = "Excellent"
    } else if (numericScore >= 85) {
      remarks = "Very Good"
    } else if (numericScore >= 80) {
      remarks = "Good"
    } else if (numericScore >= 75) {
      remarks = "Passed"
    } else {
      remarks = "Failed"
    }

    setError("")
    setResult({
      name: studentName.trim(),
      score: numericScore,
      remarks: remarks,
    })
  }

  function handleClear() {
    setStudentName("")
    setScore("")
    setResult(null)
    setError("")
  }

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-16">
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="bg-orange-500 px-7 py-6 text-white">
          <h1 className="text-2xl font-bold">
            Student Grade Evaluation
          </h1>

          <p className="mt-1 text-base text-orange-100">
            Activity 2
          </p>
        </div>

        <form onSubmit={handleEvaluate} className="p-7">
          <div className="mb-5">
            <label
              htmlFor="studentName"
              className="mb-2 block font-semibold text-slate-800"
            >
              Student Name
            </label>

            <input
              id="studentName"
              type="text"
              value={studentName}
              onChange={(event) => setStudentName(event.target.value)}
              placeholder="Enter student name"
              className="w-full rounded-xl border border-slate-300 px-5 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="score"
              className="mb-2 block font-semibold text-slate-800"
            >
              Score
            </label>

            <input
              id="score"
              type="number"
              value={score}
              onChange={(event) => setScore(event.target.value)}
              placeholder="Enter score (0-100)"
              step="any"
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
                Evaluation Result
              </h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Student Name</span>
                  <span className="font-semibold text-slate-800">
                    {result.name}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Score</span>
                  <span className="font-semibold text-slate-800">
                    {result.score}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Remarks</span>
                  <span className="font-bold text-orange-600">
                    {result.remarks}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              type="submit"
              className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Evaluate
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

export default GradeEvaluation