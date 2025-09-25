import React, { useEffect, useState } from 'react'

const CounterEffect = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Changing the title");
        document.title = count;
    }, [count])

    return (
        <div>
            <button onClick={() => {
                setCount(count + 1)
            }}>Count Increment</button>
            <h2>Count is {count}</h2>
        </div>
    )
}

export default CounterEffect
