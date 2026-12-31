import { createRoot } from 'react-dom/client';
import './index.css'
import App from './App'

// using these imports we will call the index.html file, which will help display my files, it will look for the div inside the html file
// the ! will tell the program that the div exists, then we enter what we want the div to display which is our app
createRoot(document.getElementById('root')!).render(<App />)