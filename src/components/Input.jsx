import { useId } from "react"
import React  from 'react'


//Same Input field for both username and password

//inside ForwardRef we get props and ref

const Input = React.forwardRef(
    function Input(
{
label,
type='text',
className='',
...props
},ref
    ){
///useIds
const id = useId()

  return (
    <div className="w-full">
   {label && (
    <label htmlFor="{id}" 
    className="inline-block mb-1 pl-1">
        {label}
    </label>
   )}
    <input  type={type} 
    className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className} `}
    ref={ref}
    {...props}
    id={id}
    />
    </div>
  )

    }
)

export default Input