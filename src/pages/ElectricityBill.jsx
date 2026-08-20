import { useState } from "react"

function ElectricityBill() {
  const [customerName, setCustomerName] = useState("")
  const [consumption, setConsumption] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")

  function handleCalculate(event) {
    event.preventDefault()

    if (customerName.trim() === "" && consumption === "") {
      setResult(null)
      setError("Please enter the customer name and consumption.")
      return
    }

    if (customerName.trim() === "") {
      setResult(null)
      setError("Please enter the customer name.")
      return
    }

    if (consumption === "") {
      setResult(null)
      setError("Please enter the electricity consumption.")
      return
    }

    const kwh = Number(consumption)

    if (Number.isNaN(kwh) || kwh < 0) {
      setResult(null)
      setError("Please enter a valid non-negative kWh value.")
      return
    }

    let rate

    if (kwh <= 100) {
      rate = 10
    } else if (kwh <= 200) {
      rate = 12
    } else if (kwh <= 300) {
      rate = 15
    } else {
      rate = 18
    }

    const bill = kwh * rate
    let usageStatus

    if (bill >= 5000) {
      usageStatus = "High Electricity Usage"
    } else {
      usageStatus = "Normal Electricity Usage"
    }

    setError("")
    setResult({
      name: customerName.trim(),
      consumption: kwh,
      rate,
      bill,
      usageStatus,
    })
  }

  function handleClear() {
    setCustomerName("")
    setConsumption("")
    setResult(null)
    setError("")
  }

  const peso = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  })

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-16">
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="bg-orange-500 px-8 py-7 text-white">
          <h1 className="text-2xl font-bold">
            Electricity Bill Calculator
          </h1>

          <p className="mt-1 text-base text-orange-100">
            Activity 4
          </p>
        </div>

        <form onSubmit={handleCalculate} className="p-8">
          <div className="mb-5">
            <label
              htmlFor="customerName"
              className="mb-2 block font-semibold text-slate-800"
            >
              Customer Name
            </label>

            <input
              id="customerName"
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Enter customer name"
              className="w-full rounded-xl border border-slate-300 px-5 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="consumption"
              className="mb-2 block font-semibold text-slate-800"
            >
              Electricity Consumption (kWh)
            </label>

            <input
              id="consumption"
              type="number"
              min="0"
              step="any"
              value={consumption}
              onChange={(event) => setConsumption(event.target.value)}
              placeholder="Enter consumption in kWh"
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
                Bill Result
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Customer Name</span>
                  <span className="font-semibold text-slate-800">
                    {result.name}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Consumption</span>
                  <span className="font-semibold text-slate-800">
                    {result.consumption} kWh
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Rate Applied</span>
                  <span className="font-semibold text-slate-800">
                    {peso.format(result.rate)} / kWh
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Total Bill</span>
                  <span className="font-bold text-orange-600">
                    {peso.format(result.bill)}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Usage Status</span>
                  <span
                    className={`text-right font-bold ${
                      result.usageStatus === "High Electricity Usage"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {result.usageStatus}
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
              Calculate Bill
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

export default ElectricityBill