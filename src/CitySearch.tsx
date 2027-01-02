// this import will allow the componet to remmeber a value that the user types
import { ChangeEvent, useState } from "react"
import { getLocation, Location } from './geocoding'
import { getForecast, OneSingleHour } from "./forecast";
import { Activity } from "./scoring";
import ActivityPicker from "./ActivityPicker";
import { scoreActivites, checkTime } from "./scoring";

// this function will return the string time, as a hour format so it's easier for the user to read. 
// we have it outside the citySearch because we aren't using the useState which needs to be remembered and updated everytime the user types something in the input.
function formatTime(time: string){
    return new Date(time).toLocaleTimeString('en-US', { hour: 'numeric'})
}

function CitySearch(){
    // this states will give you the current value of city and a function we can call later to change the the value of city which is setcity
    const [city, setCity] = useState("");
    // we will make another state that will keep track of the users last city searched
    const [searchedCity, setSearchedCity] = useState("")
    // for this state we use our import Location which has an interface and defines the longitude and latitude for us. we do this so that we can set our coordinates to this interface
    // so thatr we may be able to save the longitude and latitude. we use null so that it doesn't define an invalid request as 0, because it's an actual coordinate in the ocean 
    const [coordinates, setCoordinates] = useState<Location | null>(null)
    // we will use a state to display a message to the user to explain if the location they typed was found or not
    const [message, setMessage] = useState("")
    // we will make a state that will hour a list of our forecast that we defined in the other file
    const [hours, setHours] = useState<OneSingleHour[]>([])
    // we will have a state where we determine if the data loads at all we let the user know
    const [loading, setLoading] = useState(false)
    // we will write a state to keep track of the activity that the user picked, we will have a defualt option of the user clicking running
    // this will also allow us to set up the onPick function and send the activity that the user choice
    const [activity, setActivity] = useState<Activity>("Running")

    // we will write a function will store the users value in city by using setcity to save it. we also define what e is, and it this case its a even changer which uses html elements
    function handleCityChange(e: ChangeEvent<HTMLInputElement>){
        setCity(e.target.value);
    }

    // this function copiues the one state which is city and saved it into another state which is setSearchedCity, this will allow the program to keep track of the users last searched city
    // we use async because we need to wait for the response of the api to come back
    async function clickSearchedCity(){
        setSearchedCity(city)
        // at the first we will reset everything so that in case we get an city that doesn't exist the table from the previous city doesn't show
        setMessage('')
        setHours([])
        setCoordinates(null)
        setLoading(true)
        // we use a try and catch and finally block to determine when to show loading for the user. inside the try we wil do everything for a user and show the forecast if the user
        // types a valid city and when they type a invalid city
        try{
            // this is to ensure that once the user types the city they want to search for, it returns all the data for that city, specifically the latitude and longitude 
            const location = await getLocation(city)
            // then we set these coordinates to our state and save them to display back to the user
            setCoordinates(location)
            // this will check that there is a location, if not we will display an error message and return out of the function
            if(!location){
                setMessage("Error: Location not found")
                return
            }

            // then we will get the data from our function in another file and give the function the users cities latitude and longitude 
            const forecast = await getForecast(location.latitude, location.longitude)
            // oncd we get our list of time, wind, uv index, temp, and rain chance, then we will save it to our list of hours. 
            // this way we can make a map to each value in the list and display it in our website 
            setHours(forecast)
        }
        // the catch is here when something went wrong when trying to get the api data, it could be terrible internet and could cause the user not to be able to retrieve the
        // information so we show the user that we cannot load the forecast 
        catch{
            setMessage("Could Not Load forecast")
        }
        // at the end we set finally to false because after we either show the message or display the forecast we want to get rid of the loading showing up 
        // for the user so we will set it to false in order to do that
        finally{
            setLoading(false)
        }
    }
    
    return(<div className="city-intro">
                <div>
                    <input value={city} onChange={handleCityChange}/>
                    <p>City: {searchedCity}</p>
                    {coordinates && <p>Longitude: {coordinates.longitude} Latitude: {coordinates.latitude}</p>}
                    <p>{message}</p>
                    <button onClick={clickSearchedCity}>search city</button>
                    {loading && <p>Loading...</p>}
                    <ActivityPicker activity={activity} onPick={setActivity}/>
                    <table>
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Temp (°F)</th>
                                <th>Rain Chance (%)</th>
                                <th>UV Index</th>
                                <th>Wind Speed (mph)</th>
                                <th>Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {hours.map((hour) => (
                            <tr key={hour.time}>
                                <td>{formatTime(hour.time)}</td> 
                                <td>{hour.temp}</td> 
                                <td>{hour.rainChance}</td> 
                                <td>{hour.uvIndex}</td> 
                                <td>{hour.windSpeed}</td>
                                <td>{checkTime(hour.time) ? "Stay inside, it's late" : scoreActivites(hour, activity)}</td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>)
}

export default CitySearch