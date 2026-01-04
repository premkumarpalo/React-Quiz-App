import { useLocation, useNavigate } from "react-router-dom"
export default function ResultPage() {
    const { state } = useLocation();
    const { totalquestions,finalScore,finalresult = [] } = state

    const navigate = useNavigate();
    const goback = () => {
        navigate('/quiz-dashboard')
    }
    return (
        <>
            <div className="flex flex-col justify-center items-center h-50 w-full bg-[#66F74C]">
                <img width="100" height="100" src="https://img.icons8.com/color/48/verified-account--v1.png" alt="verified-account--v1" />
                <span className="block mt-4 font-bold text-3xl">Success</span>
            </div>

            <div className="flex flex-col justify-center items-center">
                <span className="block mt-3 underline text-xl font-bold">Performance Analysis</span>
                <h2 className="text-2xl mt-5 font-bold">Your Score is : {finalScore}/{totalquestions}</h2>
            </div>

            <table className="w-full border-gray-300 text-center mt-4 mb-6">
                <thead className="bg-gray-200">
                    <tr>
                        <th className="border border-gray-300 px-4 py-2">Question</th>
                        <th className="border border-gray-300 px-4 py-2">Selected Option</th>
                        <th className="border border-gray-300 px-4 py-2">Correct Option</th>
                        <th className="border border-gray-300 px-4 py-2">Rating</th>
                        <th className="border border-gray-300 px-4 py-2">Confidence</th>
                    </tr>
                </thead>
                <tbody>
                    {finalresult.map((item,index)=>(
                        <tr key={index}>
                            <td className="border px-4 py-2">Q{index+1}</td>
                            <td className="border px-4 py-2">{String.fromCharCode(65+item.selected)}</td>
                            <td className="border px-4 py-2">{String.fromCharCode(65+item.correct)}</td>
                            <td className="border px-4 py-2">{item.rate}</td>
                            <td className="border px-4 py-2">{item.rate === 1 && "Guess"}{item.rate === 2 && "Under-Confident"}{item.rate === 3 && "condident"}{item.rate === 4 && "Very-Confident"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-center">
                <button onClick={goback} className="bg-lime-400 pl-4 pr-4 pt-2 pb-3 mb-5 text-center font-bold rounded-lg cursor-pointer hover:bg-blue-600 hover:text-white ">Go Back To Quiz Dashboard</button>
            </div>
        </>
    )
}