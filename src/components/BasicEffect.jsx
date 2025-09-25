import React, { useEffect } from 'react'

const BasicEffect = () => {

    useEffect(() => {
        console.log("Basic Use Effect")
    }, [])
    return (
        <div>

        </div>
    )
}

export default BasicEffect
