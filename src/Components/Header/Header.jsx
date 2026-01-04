import React from "react";
import { useState } from "react";
import { Link, NavLink } from 'react-router-dom'
import { useNavigate, useLocation } from "react-router-dom";
export default function Header() {
    const navigate = useNavigate()
    const location = useLocation()
    const [showToast,setshowToast] = useState(false)
    const handleclick = () => {
        if (location.pathname === '/quiz-dashboard') {
            setshowToast(true);
            setTimeout(()=>{
                setshowToast(false);
            },3000)
        }
        else {
            navigate('/quiz-dashboard')
        }
    }
    return (
        <>
            {showToast && (
                <div className="fixed top-5 right-5 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold shadow z-50">
                    You’re already on the quiz dashboard
                </div>
            )}
            <nav className="bg-gray-300 h-15 mr-7 ml-7 mt-7 sticky top-7 border-blue-700 border-2 shadow-gray-400 shadow-lg rounded-lg flex justify-between items-center">
                <div className="logo text-blue-600 font-[jockey_one] ml-14 text-xl">
                    <h2>SmartQuiz</h2>
                </div>

                <div>
                    <ul className="flex items-center gap-7">
                        <li className="font-extrabold bg-red-300 pr-4 pl-4 pt-1 pb-1 rounded-lg"><NavLink to="/" className={({ isActive }) => `text-black ${isActive ? "text-blue-700" : "text-black"}`}>Home</NavLink></li>
                        <li className="font-extrabold bg-red-300 pr-4 pl-4 pt-1 pb-1 rounded-lg"><NavLink to="/features" className={({ isActive }) => `text-black ${isActive ? "text-blue-700" : "text-black"}`}>Features</NavLink></li>
                        <li className="font-extrabold bg-red-300 pr-4 pl-4 pt-1 pb-1 rounded-lg"><NavLink to="/categories" className={({ isActive }) => `text-black ${isActive ? "text-blue-700" : "text-black"}`}>Categories</NavLink></li>
                    </ul>
                </div>

                <div>
                    <button onClick={handleclick} className="bg-blue-300 p-2 rounded-lg font-[Golos_Text] font-bold mr-14 cursor-pointer">Start Quiz</button>
                </div>
            </nav>
        </>
    )
}