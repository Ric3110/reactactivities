import { Link } from "react-router-dom"

function Home() {
  return (
    <section className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-800 sm:text-5xl">
            React Activity Portal
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-7 text-slate-500">
            Five interactive React activities demonstrating state, events,
            conditional logic, validation, and calculations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 font-bold text-orange-600">
              1
            </div>

            <h2 className="mt-6 text-xl font-semibold text-slate-900">
              Login Authentication
            </h2>

            <p className="mt-3 leading-6 text-slate-500">
              Validate a username and password against sample credentials and
              manage login/logout state.
            </p>

            <Link
              to="/activity-1"
              className="mt-6 block rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-600"
            >
              Open Activity
            </Link>
          </div>

          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 font-bold text-orange-600">
              2
            </div>

            <h2 className="mt-6 text-xl font-semibold text-slate-900">
              Student Grade Evaluation
            </h2>

            <p className="mt-3 leading-6 text-slate-500">
              Enter a student's score and get an automatic remark based on
              grade ranges.
            </p>

            <Link
              to="/activity-2"
              className="mt-6 block rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-600"
            >
              Open Activity
            </Link>
          </div>

          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 font-bold text-orange-600">
              3
            </div>

            <h2 className="mt-6 text-xl font-semibold text-slate-900">
              Password Strength Checker
            </h2>

            <p className="mt-3 leading-6 text-slate-500">
              Check password length and receive feedback on how strong it is.
            </p>

            <Link
              to="/activity-3"
              className="mt-6 block rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-600"
            >
              Open Activity
            </Link>
          </div>

          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 font-bold text-orange-600">
              4
            </div>

            <h2 className="mt-6 text-xl font-semibold text-slate-900">
              Electricity Bill Calculator
            </h2>

            <p className="mt-3 leading-6 text-slate-500">
              Calculate a customer's electricity bill based on kWh consumption
              and tiered rates.
            </p>

            <Link
              to="/activity-4"
              className="mt-6 block rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-600"
            >
              Open Activity
            </Link>
          </div>

          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 font-bold text-orange-600">
              5
            </div>

            <h2 className="mt-6 text-xl font-semibold text-slate-900">
              Employee Attendance Checker
            </h2>

            <p className="mt-3 leading-6 text-slate-500">
              Check an employee's time-in and determine whether they are on
              time, late, or very late.
            </p>

            <Link
              to="/activity-5"
              className="mt-6 block rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-orange-600"
            >
              Open Activity
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
