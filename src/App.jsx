import React from 'react'
import './global.css'
import { Faqs } from './Faqs'
import FAQ from './FAQ'

const App = () => {
  return (
    <div className="shadow shadow-yellow-300 shadow-lg p-6 w-[80%] mx-auto my-5 border outline">
      <h1 className="text-7xl font-serif underline text-center text-blue-900">"Frequently Asked Questions:"</h1>


      <ul className="flex flex-col gap-3 p-3 items-center">
        {Faqs.map((items, index)=>{
          return(
            <li className='w-full' key={index}>
                <FAQ  {...items}></FAQ>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default App