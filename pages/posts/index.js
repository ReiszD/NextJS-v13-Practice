import { useEffect, useState } from "react";

//Fetch Data using Server Side Rendering Through NextJS
export async function getServerSideProps() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();

    return { //return an object with props property
        props: {
            posts : data
        }
    }
}

export default function Posts({posts}) { //passing props through component
    //Fetch Data using Client Side Rendering (JS & React):
    // const [posts, setPosts] = useState([]);
    // useEffect(() => {
    //     const fetchData = async () => {
    //         setPosts(data);
    //         console.log(posts)
    //     }
    //     fetchData();
    // }, [])
    return (
    <>
    <h1>This is the Posts Page</h1>
    {posts?.map(post => { //add '?' to chain props together in case data isn't there
        return <li key={post.id}>{post.title}</li>
    })}
    </>
    )
}