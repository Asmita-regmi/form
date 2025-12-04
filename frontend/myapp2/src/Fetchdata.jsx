import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Fetchdata = () => {

    let [posts, setPost] = useState([])
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts'
            ,
            {
                method: "GET",
                headers: {
                    accept: "application/json",
                    "Content-type": "application/json"
                },
                // body: JSON.stringify(data)
            }

        )
            .then((Response) => { return Response.json() })
            .then(data => setPost(data))
            .catch(error => console.log(error));
    }, [])




    return (
        <div>
            {
                posts.map((post) => {
                    return <div style={{
                        border: '3px solid gray',
                        padding: '20PX',
                        frontSize: '20px'
                    }}>
                        <Link to={`/data/${post.id}`}>
                         <li>{post.title}</li>
                         </Link>
                        
                    </div>
                }
            )}

        </div>
    )

}
export default Fetchdata