const input = document.querySelector(".input")
const btn = document.querySelector(".btn")
const main = document.querySelector(".main")



async function checkWeather() {
    const val = input.value.trim()
    const apiKey = 'cf5ed941c371b4ef7677f81c9a8e89c2'
    const API_WEATHER = `https://api.openweathermap.org/data/2.5/weather?q=${val}&units=metric&lang=ru&appid=${apiKey}`
    const responce = await fetch(API_WEATHER)
    const data = await responce.json()
    if (data.cod === 200) {
        main.innerHTML = ""
        const div = document.createElement("div")
        main.appendChild(div)
        let t = document.createElement("p")
        let n = document.createElement("h1")
        let descp = document.createElement("p")
        let image = document.createElement("img")
        div.appendChild(descp)
        div.appendChild(image)
        div.appendChild(t)
        div.appendChild(n)
        n.textContent = data.name
        t.textContent = `${Math.round(data.main.temp)}°C`
        descp.textContent = data.weather[0].description
        const codeIcon = data.weather[0].icon
        image.src = `https://openweathermap.org/img/wn/${codeIcon}@2x.png`
    }
    console.log(data)
}

btn.addEventListener("click" , ()=>{
    checkWeather()
    input.value = ""
})
