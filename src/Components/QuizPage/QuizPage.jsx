import { useNavigate, useParams } from "react-router-dom"
import { quizData } from "./QuizData"
import { useEffect, useState } from "react"

export default function QuizPage() {
    const { TopicKey } = useParams()
    const subquestions = quizData[TopicKey]
    const [currentIndex, setcurrentindex] = useState(0);
    const currentquestion = subquestions[currentIndex]
    const [score, setscore] = useState(0);
    const [selectedoption, setselectedoption] = useState(null) // in selectedoption we will get a numeric value and then we need to check it with the index value then if it matches it will lock that option

    const [userAnswers, setUserAnswers] = useState([]);

    const totalquestions = subquestions.length
    const handleoptionclick = (index) => {
        // if(selectedoption !== null) return; // if selected option will not be null that means something has been selected because initially we initialized the selectedoption as null
        setselectedoption(index)

        setUserAnswers(prev => {
            const updated = [...prev];
            updated[currentIndex] = index;
            return updated;
        });
    }

    const navigate = useNavigate();
    // const nextpage = () => {
    //     navigate(`/quiz/${TopicKey}/result-page`)
    // }
    const gotonext = () => {
        if (selectedoption === currentquestion.correctAns) {
            setscore(prev => prev + 1)
        }
        if (selectedoption === null) {
            setcurrentindex(prev)
        }
        if (currentIndex === subquestions.length - 1) {
            let finalScore = score;
            if (selectedoption === currentquestion.correctAns) {
                finalScore += 1;
            }
            const finalresult = subquestions.map((q, index) => ({
                question: q.question,
                selected: userAnswers[index],
                correct: q.correctAns,
                rate: questionrating[index] || 0,
            }));

            navigate(`/quiz/${TopicKey}/result-page`, {
                state: {
                    totalquestions,
                    finalScore,
                    finalresult
                }
            });
            // alert(`Quiz submitted successfully and your score is ${finalScore}`);
        }
        else {
            setcurrentindex(prev => prev + 1);
            setselectedoption(null);
            setrating(0);
            setisclicked(false);
        }
    }

    const [timer, settimer] = useState(30);
    useEffect(() => {
        if (timer === 0) {
            setcurrentindex(prev => prev + 1)
        }
        const lastquestion = subquestions.length - 1;
        if (timer === 0 && currentIndex === lastquestion) {
            nextpage();
        }

        const timeout = setTimeout(() => {
            settimer(prev => prev - 1);
        }, 1000);

        return () => clearTimeout(timeout)
    }, [timer]);

    // this effect renders when we move on to the next question and the timer sets down to its initial value

    useEffect(() => {
        settimer(30);
        setselectedoption(null);
    }, [currentIndex])

    const [rating, setrating] = useState(0)

    const [questionrating, setquestionrating] = useState({})

    const [isclicked, setisclicked] = useState(false);

    const handlerating = () => {
        // setquestionrating(prev=>({...prev,[currentIndex]:rating}));
        const finalquestionrating = {
            ...questionrating,
            [currentIndex]: rating
        }
        setquestionrating(finalquestionrating)
        setisclicked(true);
        console.log(finalquestionrating);
    }
    return (
        <>
            <div className="flex justify-center mt-5">
                <img src="https://img.icons8.com/arcade/64/timer.png" alt="timer" />
            </div>
            <h2 className={`flex justify-center mt-3 ${timer <= 10 ? "text-red-500" : ""} font-bold`}>{timer} S</h2>

            <div className="ml-120 mt-5 w-165 text-2xl font-bold font-[Golos-text]">
                <h2>Q{currentIndex + 1}. {currentquestion.question}</h2>
            </div>
            {/* <div className="ml-120">

            <div className="flex items-center h-12 w-165 pl-3 pr-3 pt-1 pb-1 rounded-lg border-2 border-blue-600 mt-5 bg-gray-100">
                <img height="70" width="35" src="https://img.icons8.com/ios/50/circled-a.png" alt="circled-a"/>
                <div id="op1" className="ml-2 font-bold">{currentquestion.options[0]}</div>
            </div>

            <div className="flex items-center h-12 w-165 pl-3 pr-3 pt-1 pb-1 rounded-lg border-2 border-blue-600 mt-5 bg-gray-100">
                <img height="70" width="35" src="https://img.icons8.com/ios/50/xbox-b.png" alt="xbox-b"/>
                <div id="op2" className="ml-2 font-bold">{currentquestion.options[1]}</div>
            </div>

            <div className="flex items-center h-12 w-165 pl-3 pr-3 pt-1 pb-1 rounded-lg border-2 border-blue-600 mt-5 bg-gray-100">
                <img height="70" width="35" src="https://img.icons8.com/ios/50/circled-c.png" alt="circled-c"/>
                <div id="op3" className="ml-2 font-bold">{currentquestion.options[2]}</div>
            </div>

            <div className="flex items-center h-12 w-165 pl-3 pr-3 pt-1 pb-1 rounded-lg border-2 border-blue-600 mt-5 bg-gray-100">
                <img height="70" width="35" src="https://img.icons8.com/ios/50/circled-d.png" alt="circled-d"/>
                <div id="op4" className="ml-2 font-bold">{currentquestion.options[3]}</div>
            </div>

        </div> */}

            <div className="mt-6 space-y-4 ml-120">
                {currentquestion.options.map((option, index) => (
                    <div
                        onClick={() => handleoptionclick(index)}
                        key={index}
                        className={`flex items-center w-165 p-4 rounded-lg border-2 border-blue-600 cursor-pointer ${selectedoption === index ? "bg-green-400" : "bg-gray-100"} ${selectedoption !== index ? "hover:bg-green-200" : ""}`}
                    >
                        <span className="font-bold mr-3">
                            {String.fromCharCode(65 + index)}.
                        </span>
                        <span className="font-bold">{option}</span>
                    </div>
                ))}
            </div>

            <span className="block ml-120 mt-4 font-['Inria-Sans'] text-xl">How much confident you are for this question ?</span>
            <div className="flex items-center gap-2 ml-120 mt-3">
                <img className="cursor-pointer" width="25" height="25" src={rating >= 1 ? "https://img.icons8.com/parakeet/48/star.png" : "https://img.icons8.com/ios/50/star--v1.png"} alt="star--v1" onClick={() => setrating(1)} />
                <img className="cursor-pointer" width="25" height="25" src={rating >= 2 ? "https://img.icons8.com/parakeet/48/star.png" : "https://img.icons8.com/ios/50/star--v1.png"} alt="star--v2" onClick={() => setrating(2)} />
                <img className="cursor-pointer" width="25" height="25" src={rating >= 3 ? "https://img.icons8.com/parakeet/48/star.png" : "https://img.icons8.com/ios/50/star--v1.png"} alt="star--v3" onClick={() => setrating(3)} />
                <img className="cursor-pointer" width="25" height="25" src={rating >= 4 ? "https://img.icons8.com/parakeet/48/star.png" : "https://img.icons8.com/ios/50/star--v1.png"} alt="star--v4" onClick={() => setrating(4)} />
                <button onClick={handlerating} className="bg-[#AEE5FF] border-2 border-blue-600 font-bold pl-4 pr-4 pt-1 pb-1 rounded-lg ml-10 cursor-pointer">{isclicked === true ? "Saved" : "Save"}</button>
            </div>
            <button onClick={gotonext} className="rounded-lg ml-180 bg-[#AEE5FF] border-2 border-blue-600 text-xl font-bold pl-9 pr-9 pt-2 pb-2 mt-10 hover:bg-blue-700 hover:text-amber-50 cursor-pointer">{currentIndex === subquestions.length - 1 ? "Submit" : "Next"}</button>

        </>
    )
}