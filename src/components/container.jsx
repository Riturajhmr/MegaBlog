import React from 'react'

function Container({children}) {
    return (
        <div className='w-full max-w-7xl mx-auto px-4'>
            {children}
            
        </div>
    )
    //you can also remove parenthesis from return if you want.
}

export default Container
