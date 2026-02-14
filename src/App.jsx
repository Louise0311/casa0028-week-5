import React, { useState, useMemo } from 'react' // 必须显式添加这一行
import './styles.css'
import SimpleChart from './SimpleChart.jsx'
import { plaqueData } from './data/open-plaques-london-2023-11-10-filtered.js'

function App() {

  const [yearRange, setYearRange] = useState({ min: 1870, max: 2020 }) // Hard coded year range for bins based on data inspection

  const binnedData = useMemo(() => {
    // Create bins for each year in the range
    if (!yearRange) return []

    // Calculate the number of bins based on the year range
    const binCount = yearRange.max - yearRange.min + 1

    // Create an empty array of bins initialized to zero to hold plaque counts
    const binsArray = new Array(binCount).fill(0)

    // Iterate over plaques and count them into the appropriate bins
    plaqueData.forEach(plaque => {
      // The year the plaque was erected is a string; convert to number
      const year = Number(plaque.erected)
      // Only count years within the specified range
      if (year >= yearRange.min && year <= yearRange.max) {
        // Increment the appropriate bin by 1, selecting the correct index by offsetting with min year
        binsArray[year - yearRange.min] += 1
      }
    })

    return binsArray

  }, [plaqueData, yearRange])

  const labels = useMemo(() => {
    if (!yearRange) return []
    const labelsArray = []
    for (let year = yearRange.min; year <= yearRange.max; year++) {
      labelsArray.push(year)
    }
    return labelsArray
  }, [yearRange])

  const chartData = useMemo(() => {
    return {
      labels: labels,
      datasets: [
        {
          label: 'Number of Plaques Erected',
          data: binnedData,
          backgroundColor: 'rgba(75, 192, 192, 0.5)',
        },
      ],
    }
  }, [labels, binnedData])


  return (
    <>
      <div className="@container w-full h-screen bg-blue-50">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Charts</h1>
          <SimpleChart data={chartData} />
        </div>
      </div>
    </>
  )


return (
    <>
      <div className="@container w-full h-screen bg-blue-50">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Charts</h1>
          <SimpleChart data={chartData} />
+          <YearRangeSelect yearRange={yearRange} setYearRange={setYearRange} />
        </div>
      </div>
    </>
  )
}

export default App