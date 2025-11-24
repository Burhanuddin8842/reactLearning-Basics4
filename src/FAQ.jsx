import { AiOutlineDownCircle } from "react-icons/ai"; 
import React, { useState } from 'react'

const FAQ = (props) => {
    const [state, setState] = useState(false)
    // const statefunc = ()=>{

    // }
    console.log(state)
  return (
    <div className="w-full p-2 grid grid-cols-10 shadow-rose-300 shdow shadow-md border border-2 border-rose-300 transition duration-750">
        <div className="col-span-9">
            <h3 className="text-xl font-bold w-full transition">
                {props.question}
            </h3>
            <p className={`text-lg text-gray-500 font-medium my-3 ${state ? "": "hidden"}`}>
                {props.answer}
            </p>
        </div>
        <div className="col-span-1 flex justify-center">
            <AiOutlineDownCircle className="text-3xl cursor-pointer hover:text-gray-400 active:scale-75" onClick={()=>setState(!state)}/>
        </div>
    </div>
)
}

export default FAQ