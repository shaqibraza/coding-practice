const getUsers = async () => {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }

        const users = await res.json()

        const data = [];
        for (const user of users) {
            if (user.name.toLowerCase().includes("a")) {
                data.push({
                    id: user.id,
                    name: user.name,
                    email: user.email
                });

            }
        }

        return data;
    } catch (error) {
        console.error("Failed to fetch users:", error.message);
        return [];
    }
}

getUsers().then(data => console.log(data));