import React from 'react'

const users = [
    { id: 1, name: 'Alice', age: 28 },
    { id: 2, name: 'Bob', age: 34 },
    { id: 3, name: 'Charlie', age: 22 },
];

const UserList = () => {
    return (
        <div>
            {users.map((user) => (
                <ul key={user.id}>
                    <li>
                        {user.name}
                    </li>
                    <li>
                        {user.age}
                    </li>
                </ul>
            ))}
        </div>
    )
}

export default UserList
