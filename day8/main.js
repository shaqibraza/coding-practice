const getDashboardData = async () => {
    try {
        const [ usersResponse, postsResponse ] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users"),
            fetch("https://jsonplaceholder.typicode.com/posts")
        ]);

        if(!usersResponse.ok){
            throw new Error(`HTTP Error ${usersResponse.status}`);
        }

        if(!postsResponse.ok){
            throw new Error(`HTTP Error ${postsResponse.status}`);
        }

        const users = await usersResponse.json();

        const posts = await postsResponse.json();

        const usersData = [];
        for(const user of users){
            usersData.push({
                id: user.id,
                name: user.name,
                email: user.email
            })
        }

        const postsData = [];
        for(const post of posts){
            postsData.push({
                id: post.id,
                title: post.title,
                userId: post.userId
            })
        }

        const data = {
            users: usersData,
            posts: postsData
        }

        return data;

    } catch (error) {
        console.error("Failed to fetch data:", error.message);
        return {
            users: [],
            posts: []
        };
    }
}

getDashboardData().then(data => console.log(data));

/* 

Q1. What is concurrency? How does Promise.all() help?
Concurrency means multiple tasks can make progress during overlapping periods instead of one task having to finish before the next starts.

In our code, both network requests are initiated together. While one request is waiting for the server or network, the other request can also progress.

Promise.all() lets us await the completion of both promises together.


Q2. Is Promise.all() multithreading?
No. Promise.all() itself doesn't create threads.

It coordinates multiple Promises. In this example, network requests are handled asynchronously, allowing other JavaScript work to continue while requests are pending.

Concurrency doesn't necessarily mean parallel execution on multiple CPU threads.


Q3. What happens if one of the two requests fails?
If one of the input promises rejects, Promise.all() rejects as well.

For example:
const results = await Promise.all([
    fetch("/users"),
    fetch("/posts")
]);


If one fetch() rejects due to a network-level failure, the combined Promise rejects, and execution moves to the catch block.

However: an HTTP 404 or 500 alone doesn't reject fetch(). That's why we check response.ok after the promises resolve.

Also, a rejection of Promise.all() doesn't automatically cancel the other request.


Q4. Difference between Promise.all() and Promise.allSettled()?
Promise.all()	
Rejects if an input promise rejects	
Returns values when all fulfill	
Useful when all results are needed together	

Promise.allSettled()
Waits for all promises to settle
Returns status and value/reason for each
Useful when partial results are acceptable

Example:
const results = await Promise.allSettled([
    fetch("/users"),
    fetch("/posts")
]);


Each result will have either:
{ status: "fulfilled", value: ... }


or
{ status: "rejected", reason: ... }


Q5. Why does Promise.all() preserve order?
Because it returns results in the order of the input iterable, not the order in which the promises complete.
const results = await Promise.all([
    promiseA,
    promiseB,
    promiseC
]);


Even if promiseC completes first, results will still be arranged as [resultA, resultB, resultC].


Q6. Difference between sequential and concurrent execution?
Sequential:
const users = await fetch("/users");
const posts = await fetch("/posts");


The second request is initiated only after the first await completes.

Concurrent:
const [users, posts] = await Promise.all([
    fetch("/users"),
    fetch("/posts")
]);


Both requests are initiated before awaiting the combined Promise, so they can overlap.

*/