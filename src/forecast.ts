// we will define what our hourly data will contain based on the url we just made with open-mateo.com
interface HourlyData{
    time: string[]
    temperature_2m: number[]
    precipitation_probability: number[]
    wind_speed_10m: number[]
    uv_index: number[]
}

// this interface is used to contain the bigger object that contains our Hourlydata
interface HourlyDataResponse{
    hourly: HourlyData
}
// this interface is what the user will be seeing, so we export it and the user will see the each hour of the day and get the information for wind speed, tempature, uvindex, time, and rainchance
export interface OneSingleHour{
    time: string
    temp: number
    rainChance: number
    windSpeed: number
    uvIndex: number
}

// this function will call our api link which has all of our data of the temp, time, rain, uv, and wind speed
// but in order for this to work we will need to give the functions to longitude and latiude so it can look up that city's data that we need 
export async function getForecast(latitude: number, longitude: number){
    // next we will save the big chunk of data to our variable response which will wait for the data to arrive. also in the url we give it the latitude and longitude so we can get data for different cites
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation_probability,wind_speed_10m,uv_index&timezone=auto&forecast_days=1&wind_speed_unit=mph&temperature_unit=fahrenheit`)
    
    // then once the response has arrived, we will check to see if the response was able to process, if not we will throw a error
    if(!response.ok){
        throw new Error("Error could not retrieve data")
    }

    // once we check that the response was able to process, we will get the data that we desire in json view, which turns the raw text from the API into a object that we can use in our data
    const data: HourlyDataResponse = await response.json()

    // then once we get the exact data we are looking for, we will map each datapoint to our interface for each hour of the day we are looking for. 
    const hours: OneSingleHour[] = data.hourly.time.map((time, i) => {
        return {time: time, temp: data.hourly.temperature_2m[i], rainChance: data.hourly.precipitation_probability[i], windSpeed: data.hourly.wind_speed_10m[i], uvIndex: data.hourly.uv_index[i]}
    })
    // then we will return our data
    return hours
}