
// we make this interface because when we are requesting data, we want to specify which data we want to retreieve 
export interface Location{
    latitude: number
    longitude: number
}

// we make a list since the api we are calling to uses results and wraps all the data inside it
// we add a ? to tell typescript that the data might be missing, then we do a check to confirm this inside the function
interface LocationResponse{
    results?: Location[]
}

// we will define our function that will make the request to the html link we give it
// we are taking in a string, which is the users input of the city name they want to find
export async function getLocation(city: string){
    // then we will make the get request and wait for the website to respond back and give us a 200 which means the request worked
    // we also specify the city we want to get, so in this case we could be asking for tempe and we'll get all the data that tempe gives back
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)

    // then we check that the request we make is ok, which means the website was able to process our request 
    // if it could not then we will throw an error explaining that the request failed
    if (!response.ok){
        throw new Error("could not retrieve location")
    }

    // we will make a variable to save this data that we have retrieved if successful, we use the interface to specify the data we want exactly, which in this case is the latitude and longitude
    const data: LocationResponse = await response.json()

    // before we save anything, we first check to see that there is no result, if there isn't then we return null
    if(!data.results){
        return null
    }

    const location = data.results[0]
    // after we wait and successfully get our data, we will specify exactly what we want from the data, and then return it
    return {latitude: location.latitude, longitude: location.longitude}
} 
