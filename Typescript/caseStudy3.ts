let city = "Indore";
let temperature: number = 20;
let isRaining = false;

function WeatherReport(city: string, temperature: number, isRaining: boolean): void {
    console.log(`In ${city}, it is ${temperature}°C. Is it raining? ${isRaining}`);
}

WeatherReport(city, temperature, isRaining);