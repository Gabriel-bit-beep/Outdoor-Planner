// we will import the activity interface to specifcy which activities the user can choice from
import { Activity } from "./scoring";

// we will make another interface that has all the activities that we can choice from and a function, that takes an activity and returns nothing
interface ActivityPickerProps{
    activity: Activity
    onPick: (activity: Activity) => void
}

// we will write the front end of the user being able to pick the activities, which is just a couple of buttons and a paragraph.
// but we will have a arrow function, so once the user clicks one of the three opitions provided, it will then call the onPick Function and display the activity that the user choice
function ActivityPicker({ activity, onPick}: ActivityPickerProps){
    return (
        <div>
            <p>Activity Picked: {activity} </p>
            <button onClick={() => onPick("Running")}>Running</button>
            <button onClick={() => onPick("Cycling")}>Cycling</button>
            <button onClick={() => onPick("Hiking")}>Hiking</button>
        </div>
    )
}

// then we will make this avilable to all other files that need to use itA
export default ActivityPicker