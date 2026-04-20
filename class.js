// // // function orderFood() {
// // //     return new Promise((res, rej) => {
// // //         setTimeout(() => {
// // //             console.log("Food Ordered")
// // //             res()
// // //         }, 2000)
// // //     })
// // // }

// // // function deliverFood(){
// // //     return new Promise((res,rej)=>
// // //     {        setTimeout(() => {
// // //             console.log("Food Delivered")
// // //             res()
// // //         }, 2000)
// // //     })
// // // }

// // // async function main(){
// // //     await orderFood()
// // //     await deliverFood()
// // //     console.log("Enjoy your meal")
// // // }

// // // orderFood()

// // //   orderFood().then(() => {
// // //     return deliverFood()
// // //   }).then(() => {
// // //     return("Enjoy your meal")
// // //   }).then((message) => {
// // //     console.log(message)
// // //   })

// // // main()

// // // console.log("first line")
// // // try {
// // //     let sample=234
// // //     console.log(sample)
// // //     console.log("Line after sample")
// // //     let age=16
// // // if (age<18){
// // //     throw new Error ("You are not eligible to vote")
// // // }
// // // } catch (e) {
// // //     console.log(e)
// // // }
// // // console.log("last line")

// // // async function fetchData() {
// // //     const response = await fetch('https://dummyjson.com/products');
// // //     const data = await response.json();
// // //     data.products.forEach(product => {
// // //         console.log(product.title)
// // //     });
// // // }

// // // fetchData()

// // // async function sendData() {
// // //     const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
// // //         method: 'POST',
// // //         headers: {
// // //             'Content-Type': 'application/json'
// // //         },
// // //          body: JSON.stringify({
// // //             title: 'foo',
// // //             body: 'bar',
// // //             userId: 1
// // //         })
// // //     });
// // //     const data = await response.json();
// // //     console.log(data);
// // // }

// // // sendData()  

// // // document.cookie="name=Alex;expires=Wed, 25 Feb 2026 23:59:59 UTC"



// // let index=2501730315
// // while(true){
// //     yield index
// //     index++
// // }
// // const gen=generate()
// // console.log(gen)
// // console.log(gen.next())
// // console.log(gen.next())
// // console.log(gen.next())
// // console.log(gen.next())
// // console.log(gen.next())

// // function add(a){
// //     return function add(a){}

// // }

// // const first=add(1)
// // console.log(first)
// // const second=first(2)
// // console.log(second)
// // console


// const form=document.getElementById("weatherForm")
// form.addEventListener('submit' , (event)=>{
//     Event.preventDefault()
//     const searchedCity=cityInput.value
//     console.log(searchedCity)
//     const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${searchedCity}&appid=$(API_KEY)0133cc5316757ac730cc46ae342334e4`)
    



// })

const API_KEY = "d1b8c9e5a0f2c3b1e4f5g6h7i8j9k0l";
const form = document.querySelector("weather-form");
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const searchedCity = city.value;
    if (!searchedCity)
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${searchedCity}&appid=${API_KEY}&units=metric`);
            appid = ${ API_KEY } `)`
            const data = await response.json();
            if (data.cod === 200) {
                console.log(data);
                weatherInfo.innerHTML = `
    <h3>weather info</h3>
    <p>city: ${data.name}</p>
    <p>temperature: ${(data.main.temp - 273.15).toFixed(1)}°C</p>
    <p>weather: ${data.weather[0].main}</p>
    <p>humidity: ${data.main.humidity}%</p>
    <p>wind speed: ${data.wind.speed} m/s</p>`

    if(!searchHistory.includes(searchedCity)){
        searchHistory.push(searchedCity)
        localStorage.setItem("searchHistory", JSON.stringify(searchHistory))
    }
            } else {
                weatherInfo.innerHTML = `
        <h3>weather info</h3>
        <p>city not found</p>`
            }
        } catch (error) {
            console.error(error);
            weatherInfo.innerHTML = `
                <h3>weather info</h3>
                <p>error fetching weather data</p>`
        }

        });

        function showHistory(){ 
            const history=JSON.parse(localStorage.getItem("searchHistory")) 
            history.forEach((city) => {
                const li=document.createElement("button")
                li.textContent=city
                weatherHistory.appendChild(li)
        })
    }

    showHistory()



       