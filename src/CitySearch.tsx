// this import will allow the componet to remmeber a value that the user types
import { ChangeEvent, useState } from "react"

function CitySearch(){
    // this componet will give you the current value of city and a function we can call later to change the the value of city which is setcity
    const [city, setCity] = useState("");
    // we will make another componet that will keep track of the users last city searched
    const [searchedCity, setSearchedCity] = useState("")
    // we will write a function will store the users value in city by using setcity to save it. we also define what e is, and it this case its a even changer which uses html elements
    function handleCityChange(e: ChangeEvent<HTMLInputElement>){
        setCity(e.target.value);
    }
    // this function copiues the one state which is city and saved it into another state which is setSearchedCity, this will allow the program to keep track of the users last searched city
    function clickSearchedCity(){
        setSearchedCity(city)
    }
    
    return(<div>
                <input value={city} onChange={handleCityChange}/>
                <p>City: {searchedCity}</p>
                <button onClick={clickSearchedCity}>search city</button>
            </div>)
}

export default CitySearch