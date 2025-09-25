import React, { useRef } from 'react'

const FocusInput = () => {
    const input = useRef(null);
    const focusInput = () => {
        input.current.focus();
    }
    return (
        <div>
            <input ref={input} type="text" placeholder='' />
            <button onClick={focusInput}>Focus on The input through ref</button>
        </div>
    )
}

export default FocusInput
