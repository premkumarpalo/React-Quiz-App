import { useNavigate } from "react-router-dom"
export default function Card({TopicKey,Logo,content,Sub,Topic}){
    const navigate = useNavigate()
    const handlestartquiz = () => {
        navigate(`/quiz/${TopicKey}`)
    }
    return(
        <>
        <div className="h-70 w-70 bg-gray-200 border-2 border-blue-600 rounded-lg shadow-xl shadow-gray-400">
            <div className="flex items-center gap-5 mt-2 px-4">
                <div>
                    <img src={Logo} alt={content}/>
                </div>
                <div className="font-bold text-2xl font-[Inria Sans]">
                    {Sub}
                </div>
            </div>
            <h2 className="mt-3 ml-4">{Topic}</h2>
            <div className="flex items-center gap-3 bg-[#DAF5FF] pl-2 pr-2 pt-1 pb-1 font-Inter font-bold w-60 ml-5 mt-4">
                <div className="h-7 w-7">
                    <img src="https://img.icons8.com/parakeet/48/idea.png" alt="idea logo"/>
                </div>
                <div>
                    Test Your Knowledge
                </div>
            </div>

            <button onClick={handlestartquiz} className="bg-lime-400 font-[golos_text] font-bold pr-5 pl-5 pt-1 pb-1 text-center rounded-lg cursor-pointer ml-19 mt-4">Start Quiz</button>
        </div>
        </>
    )
}