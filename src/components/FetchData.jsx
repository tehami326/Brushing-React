import React, { useEffect, useState } from 'react'

const FetchData = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data1 = await response.json();
            setData(data1)

        }
        fetchData()
    }, [])
    return (
        <div>
            <h1>Post is rendering</h1>
            {data.length > 0 ? <h2>{data[0].title}</h2> : <p>No Data Found</p>}
        </div>
    )
}

export default FetchData
