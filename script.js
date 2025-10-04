let btn = document.getElementById("btn")
let content = document.getElementById("content")

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.lang = "en-GB"
    window.speechSynthesis.speak(text_speak)
}
function wishme() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 3 && hours < 9) {
        speak("Good Morning Mam!")
    }
    else if (hours >= 12 && hours < 3) {
        speak("Good Afternoon Mam!")
    }
    else if (hours >= 3 && hours < 10) {
        speak("Good Evening Mam!")
    }
    else {
        speak("Good Night Mam!")
    }
}
window.addEventListener('load', () => {
    wishme()
})
let speakrecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new speakrecognition()
recognition.onresult = (event) => {
    let currentindex = event.resultIndex
    let transcript = event.results[currentindex][0].transcript
    content.textContent = transcript
    takeCommand(transcript.toLowerCase())
}
btn.addEventListener("click", () => {
    recognition.start()
})
function takeCommand(message){
    if(message.includes("hello")){
        speak("hello Mam, What can i help you?")
    }
    else if(message.includes("who are you")){
        speak("I'm Sifra a Virtual Assistant Created by Areeba Mam")
    }
    else if(message.includes("thankyou")){
        speak("You're welcome!If you need anything,I'm here for you!")
    }
    else if(message.includes("how are you")){
        speak("I'm Fine Mam, thankyou")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube...")
        window.open("https://www.youtube.com","_blank")
    }
    else if(message.includes("open whatsapp")){
        speak("opening whatsapp...")
        window.open("https://www.whatsapp.com","_blank")
    }
    else if(message.includes("open google")){
        speak("opening google...")
        window.open("https://www.google.com","_blank")
    }
    else if(message.includes("open facebook")){
        speak("opening facebook...")
        window.open("https://www.facebook.com","_blank")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram...")
        window.open("https://www.instagram.com","_blank")
    }
    else if(message.includes("open snapchat")){
        speak("opening snapchat...")
        window.open("https://www.snapchat.com","_blank")
    }
    else if(message.includes("open fibre")){
        speak("opening fiver...")
        window.open("https://www.fiverr.com","_blank")
    }
    else if(message.includes("open calculator")){
        speak("opening calculator...")
        window.open("calculator://")
    }
    else {
        let finaltext="this is what i found on internet regarding" + message.replace("shipra","") || message.replace("shifra","")
        speak(finaltext)
        window.open(`https://www.google.com/search?q=${message.replace("shipra","")}`,"_blank")
    }
}