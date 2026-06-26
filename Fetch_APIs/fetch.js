function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function fetchWithRetry(url,{ retries = 3 } = {}) {

    let backoff = 500;

    for (let attempt = 1;attempt <= retries + 1;attempt++) {

        try {

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            return response;

        } catch (error) {

            console.log(`Attempt ${attempt} failed`);

            if (attempt === retries + 1) {
                throw error;
            }

            console.log(`Waiting ${backoff}ms...`);

            await delay(backoff);

            backoff *= 2;
        }
    }
}

fetchWithRetry("https://jsonplaceholder.typicode.com/users",{ retries: 3 })
.then(response => response.json())
.then(data => console.log(data))
.catch(error => {
    console.error("Final Failure:",error.message);
});









//Race Fetch Against a TimeOut

function fetchWithTimeout(link,timeout){
    let timeoutPromise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            reject(new Error("Request timed out"));

        },timeout);

    });
    return Promise.race([fetch(link),timeoutPromise]);

}
fetchWithTimeout( "https://jsonplaceholder.typicode.com/users",3000)
.then(response=>response.json())
.then(data=>console.log(data))
.catch(error=>console.error(error.message));




// 
// async function fetchAllPages(url){
//     let allUsers = [];
//     let page = 1;
//     let totalPages = 1;
//     while(page<=totalPages){
//         let resp = await fetch(`${url}?page=${page}`);
//         if(!resp.ok){
//             throw new Error(`HTTP Error : ${resp.status}`);
//         }
//         let result = await resp.json();
//         console.log(result);
//         allUsers.push(...result.data);
//         totalPages = result.total_pages;
//         page++;
//     }
//     return allUsers;
// }
// fetchAllPages("https://reqres.in/api/users").then(users=> // 
//     console.log(users)
// ).catch(error=>console.error(error)); //! while working on this api  API: https://reqres.in/api/users it is showing 401 unauthorized user error.
                                        //!  so i created my own api to perform that task.


const pages = {
    1:{
        page : 1,
        total_pages : 3,
        data : [
            {id:1,name:"John"},
            {id:2,name:"Jane"},
            {id:3,name:"David"}]
    },
    2:{
        page : 2,
        total_pages : 3,
        data : [
            {id:4,name:"Alex"},
            {id:5,name:"Bob"},
            {id:6,name:"Sara"}]
    },
    3:{
        page : 3,
        total_pages : 3,
        data : [
            {id:7,name:"Mike"},
            {id:8,name:"Emma"},
            {id:9,name:"Tim"}]
    },

}

function fakeFetch(page){
    return new Promise((resolve)=>{
       setTimeout(()=>{
        resolve(pages[page]);
       },1000) 
    });
}

async function fetchAllPages(){
    let users = [];
    let page  = 1;
    let totalPages = 1;
    while(page<=totalPages){
        console.log("Fetching Page : ",page);
        let result = await fakeFetch(page);
        console.log(result);
        users.push(...result.data);
        totalPages = result.total_pages;
        page++; 
    }
    return users;
}

fetchAllPages().then((users)=>{
    console.log("all Users");
    console.log(users);
})





// async function fetchAllPages(url) {

//     let allData = [];
//     let page = 1;
//     const limit = 10;

//     while (true) {

//         const response = await fetch(
//             `${url}?_page=${page}&_limit=${limit}`
//         );

//         if (!response.ok) {
//             throw new Error(`HTTP Error: ${response.status}`);
//         }

//         const data = await response.json();

//         if (data.length === 0) {
//             break;
//         }

//         allData.push(...data);

//         page++;
//     }

//     return allData;
// }

// // Test
// fetchAllPages("https://jsonplaceholder.typicode.com/posts")
//     .then(data => {
//         console.log("Total Posts:", data.length);
//         console.log(data);
//     })
//     .catch(error => {
//         console.error(error);
//     });