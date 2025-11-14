'use client'

import { useState, useEffect } from 'react'
import { RotateCcw, Check } from 'lucide-react'

export default function ChasingNosTracker() {
  const [checkedBoxes, setCheckedBoxes] = useState<boolean[]>(Array(10).fill(false))
  const [showCongrats, setShowCongrats] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('chasingNosBoxes')
    if (saved) {
      try {
        setCheckedBoxes(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse saved data:', e)
      }
    }
    setMounted(true)
  }, [])

  // Save to localStorage whenever boxes change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('chasingNosBoxes', JSON.stringify(checkedBoxes))
      // Show congratulations if all boxes are checked
      const allChecked = checkedBoxes.every(box => box)
      setShowCongrats(allChecked && checkedBoxes.some(box => box))
    }
  }, [checkedBoxes, mounted])

  const handleToggleBox = (index: number) => {
    const newBoxes = [...checkedBoxes]
    newBoxes[index] = !newBoxes[index]
    setCheckedBoxes(newBoxes)
  }

  const handleReset = () => {
    setCheckedBoxes(Array(10).fill(false))
    setShowCongrats(false)
  }

  const checkedCount = checkedBoxes.filter(box => box).length
  const progress = (checkedCount / 10) * 100

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 tracking-tight mb-2">
            Chasing No's
          </h1>
          <p className="text-lg text-slate-600 font-medium">
            Hit 10 no's… unless a yes resets the score.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10">
          {/* Progress Bar */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-slate-600">Progress</span>
              <span className="text-sm font-bold text-blue-600">{checkedCount}/10</span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Checkboxes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 mb-10">
            {checkedBoxes.map((isChecked, index) => (
              <button
                key={index}
                onClick={() => handleToggleBox(index)}
                className={`
                  relative h-16 sm:h-20 rounded-xl font-bold text-lg sm:text-xl
                  transition-all duration-300 ease-out
                  focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                  ${
                    isChecked
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200 scale-105'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-sm'
                  }
                `}
              >
                <span className="flex items-center justify-center h-full">
                  {isChecked ? (
                    <Check className="w-6 h-6 sm:w-7 sm:h-7" />
                  ) : (
                    index + 1
                  )}
                </span>
              </button>
            ))}
          </div>

          {/* Congratulations Message */}
          {showCongrats && (
            <div className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <p className="text-2xl sm:text-3xl font-bold text-blue-900">
                🎉 Congrats, you survived 10 no's! 🎉
              </p>
              <p className="text-slate-600 mt-2">
                That's the resilience of a champion. Now go get that yes!
              </p>
            </div>
          )}

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className={`
              w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300
              flex items-center justify-center gap-2
              focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
              ${
                checkedCount > 0
                  ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }
            `}
            disabled={checkedCount === 0}
          >
            <RotateCcw className="w-5 h-5" />
            Reset (Got a Yes)
          </button>
        </div>

        {/* Footer Quote */}
        <div className="text-center mt-8 text-slate-600 text-sm">
          <p>Every no brings you closer to yes. Keep pushing. 💪</p>
        </div>
      </div>
    </div>
  )
}
