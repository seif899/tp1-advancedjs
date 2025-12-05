async function loadPosts(){
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    const list = document.getElementById("posts");
    posts.slice(0,5).forEach(p=>{
        const li=document.createElement("li");
        li.textContent=p.title;
        list.appendChild(li);
    });
}
loadPosts();

document.getElementById("btn").addEventListener("click", async ()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    const random = users[Math.floor(Math.random()*users.length)];
    document.getElementById("user").innerHTML = `
        <h3>${random.name}</h3>
        <p>${random.email}</p>
        <p>${random.address.city}</p>
    `;
});
