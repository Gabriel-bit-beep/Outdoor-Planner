import CitySearch from "./CitySearch"

// this is called a componet, and it just a function that returns what we want to see 
function App(){
    return (
        <div>
            <div className="intro">
                <h1>Outdoor Planner</h1>
                <p>This is a website that will help plan what to do for the outdoors</p>
                <CitySearch/>
            </div>
        </div>
    )
}

// at the very end of our function, we will export the app which means we will allow other files to be able to see and use the functions in this file
export default App