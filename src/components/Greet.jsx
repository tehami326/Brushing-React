import React from 'react'

const Greet = ({ timeOfDay }) => {
    let message;

    if (timeOfDay == "morning") {
        message = "Good morning!"
    }
    else if (timeOfDay == "afternoon") {
        message = "Good Afternoon"
    }
    return (
        <div>
            <p>{message}</p>
        </div>
    )
}

export default Greet

