import { OneSingleHour } from "./forecast";

// we are going to specify a variable that holds either hiking running or cycling but nothing else besides those three activities
export type Activity = "Hiking" | "Running" | "Cycling"

// we will specify the rules that an activity must have which is the max wind speed, temp, rain chance, and uv index. plus also a min temp. 
interface ActivityRules{
    maxUVIndex: number
    maxRainChance: number
    maxTemp: number
    minTemp: number
    maxWindSpeed: number
}

// this will be our look up table, when we call our activites rule, depending on the activity we get from the user, we will specify the rules for each activity.
// so every activity will have a different rule because every activity is different.
const activityRules: Record<Activity, ActivityRules> = {
    Running: { maxUVIndex: 5, maxRainChance: 50, maxTemp: 80, minTemp: 40, maxWindSpeed: 30},
    Hiking: { maxUVIndex: 2, maxRainChance: 40, maxTemp: 70, minTemp: 40, maxWindSpeed: 25},
    Cycling: { maxUVIndex: 5, maxRainChance: 40, maxTemp: 75, minTemp: 30, maxWindSpeed: 25}
}

// this function will check the time of city the user specifies. we check to see if it's past 11 pm and before 4 am, and if its between those times or exactly 11 pm,
// then we want to tell the user that at that time is not a good idea to be going out since its dangerous. 
export function checkTime(time: string){
    const timeCheck = new Date(time).getHours()
    return timeCheck === 23 || timeCheck < 4

}

// for this function we will get the hour of the time that it is for the city speccified for the user, and we will get the activity that the user wants to do at that city.
// we will then go check to make sure its not too late for the user to being going outside and doing an activity
export function scoreActivites(oneSingleHour: OneSingleHour, activity: Activity){
    const timeIsLate = checkTime(oneSingleHour.time)

    // if its too late, we will return 0, meaning its not a good time to be going out and doing any activity
    if (timeIsLate){
        return 0
    }

    // then we will get the rules of the activity that the user choose to do. And define our score to be 100
    const rules = activityRules[activity]
    let score = 100

    // all these if function will just check to look up table and see if the maxTemp, minTemp, wind speed, uv index, and rainChance for that city is greater than or less than the rules we have
    // set for the activities, we will decrease the score gradually 
    if(oneSingleHour.temp > rules.maxTemp){
        score -= (oneSingleHour.temp - rules.maxTemp) * 2
    }
    else if(oneSingleHour.temp < rules.minTemp){
        score -= (rules.minTemp - oneSingleHour.temp) * 2
    }

    if(oneSingleHour.rainChance > rules.maxRainChance){
        score -= (oneSingleHour.rainChance - rules.maxRainChance) * 2
    }
    
    if(oneSingleHour.windSpeed > rules.maxWindSpeed){
        score -= (oneSingleHour.windSpeed - rules.maxWindSpeed) * 2
    }

    if(oneSingleHour.uvIndex > rules.maxUVIndex){
        score -= (oneSingleHour.uvIndex - rules.maxUVIndex) * 2 
    }

    // at the end we will return the max between 0 and the score because we do not want to return a negative number.
    return Math.max(0, score)

}