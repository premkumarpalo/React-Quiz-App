import React from "react";
import { useNavigate } from 'react-router-dom'
export default function Home() {
  const navigate = useNavigate();
  const handleclick = () => {
    navigate('/quiz-dashboard')
  }
  return (
    <>
      <div class="mt-8 flex items-center">
        <div class="h-100 w-260 ml-9">
          <h1 className="font-bold font-[golos_text] text-4xl">Practice with purpose using adaptive quizzes,</h1>
          <h1 className="font-bold font-[golos_text] text-4xl mt-2"> confidence tracking, and performance insights.</h1>
          <h2 class="mt-3">Improve accuracy , speed and confidence with smart quizzes and instant performanece insights</h2>

          <div className="flex items-center mt-5 gap-10">
            <div>
              <button onClick={handleclick} className="bg-lime-400 font-[golos_text] font-bold pr-4 pl-4 pt-2 pb-2 w-40 text-center rounded-lg cursor-pointer">Start Quiz</button>
            </div>

            <div>
              <button className="bg-[#AEE5FF] font-[golos_text] font-bold pr-4 pl-4 pt-2 pb-2 w-40 text-center rounded-lg cursor-pointer">Try Demo</button>
            </div>

          </div>

          <div className="flex items-center mt-8 gap-22">

            <div class="border-3 border-amber-900 w-60 flex items-center gap-5 rounded-lg shadow-gray-500 shadow-lg">
              <div class="h-10 w-10 ml-2">
                <img src="https://img.icons8.com/clouds/100/learning.png" alt="learning logo" />
              </div>
              <div>
                <button>Adhesive Learning</button>
              </div>
            </div>

            <div class="border-3 border-amber-900 w-60 flex items-center gap-5 rounded-lg shadow-gray-500 shadow-lg">
              <div class="h-10 w-10 ml-2">
                <img src="https://img.icons8.com/arcade/64/effort.png" alt="difficulty logo" />
              </div>
              <div>
                <button>Adaptive Difficulty</button>
              </div>
            </div>

          </div>

          <div className="flex items-center mt-8 gap-22">

            <div class="border-3 border-amber-900 w-60 flex items-center gap-5 rounded-lg shadow-gray-500 shadow-lg">
              <div class="h-10 w-10 ml-2">
                <img src="https://img.icons8.com/dotty/80/timer.png" alt="timer logo" />
              </div>
              <div>
                <button>Time Based Scoring</button>
              </div>
            </div>

            <div class="border-3 border-amber-900 w-60 flex items-center gap-5 rounded-lg shadow-gray-500 shadow-lg">
              <div class="h-10 w-10 ml-2">
                <img src="https://img.icons8.com/ios-glyphs/30/combo-chart--v1.png" alt="combo-chart--v1" />
              </div>
              <div>
                <button>Performance Analysis</button>
              </div>
            </div>

          </div>

        </div>
        <div>
          <img src="src/quiz_theme.jpeg" alt="quiz_theme_pic" srcset="" />
        </div>
      </div>
    </>
  )
}