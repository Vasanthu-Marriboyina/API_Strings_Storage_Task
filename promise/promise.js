// creating a promise with time delay ten seconds

function timeDelayPromise(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve("Promise resolved after ten seconds");
        },10000);
    })

}

// Using ,then method to fullfill the promise
// timeDelayPromise().then((result)=>{
//     console.log(result);
// }).catch((error)=>{
//     console.log(error);

// })

//converting it into async and await

// async function run(){
//     const result = await timeDelayPromise();
//     console.log(result);
// }
// run();

// Using the try catch method and async and await

async function run(){
    try{
        const result = await timeDelayPromise();
        console.log(result);
    }catch(error){
        console.log("Error: ",error);

    }
}

run();