import { OneSingleHour } from "./forecast";


export type Activity = "Hiking" | "Running" | "Cycling"


export function checkTime(time: string){
    const timeCheck = new Date(time).getHours()
    return timeCheck === 23 || timeCheck < 4

}

export function scoreActivites(oneSingleHour: OneSingleHour, activity: Activity){
    const timeIsLate = checkTime(oneSingleHour.time)

    if (timeIsLate){
        return 0
    }

    let score = 100

    if(oneSingleHour.temp > 80){
        score -= (oneSingleHour.temp - 80) * 2
    }
    else if(oneSingleHour.temp < 40){
        score -= (40 - oneSingleHour.temp) * 2
    }

    if(oneSingleHour.rainChance > 50){
        score -= (oneSingleHour.rainChance - 50) * 2
    }
    
    if(oneSingleHour.windSpeed > 30){
        score -= (oneSingleHour.windSpeed - 30) * 2
    }

    if(oneSingleHour.uvIndex > 5){
        score -= (oneSingleHour.uvIndex - 5) * 2 
    }

    return Math.max(0, score)

}