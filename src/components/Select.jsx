import React, {useId} from 'react'

function Select({
    options,
    /* options is by default an array*/ 
    label,
    classname="",
    ...props
}, ref) {
    const id =useId()
    return (
        <div className='w-full'>
           {label && <label htmlFor={id} className=''>
            </label>} 
            <select
            {...props}
            id={id}
            ref={ref}
            className={`px-3 py-2 rounded-lg bg-white text-black
            outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full
            ${classname}`}>
                
                {options ?.map((option) =>(
                    <option key={option} value={option}>
                        {option}
                    </option>
                ) )}
            </select>
        </div>
    )
}

export default React.forwardRef(Select)
// {options ?.map()}, we use optional loop, beacuse if there is no options then th e
//application is going to crash, so we use optional loop.
