import React from 'react'

const UserStatus = ({ loggedIn, isAdmin }) => {

    let message;
    if (loggedIn && isAdmin) {
        message = "Welcome Admin !"
    } else if (loggedIn) {
        message = "Welcome User"
    }

    return (
        <div>
            <p>{message}</p>
        </div>
    )
}

export default UserStatus
