let showSword = false, imgSrc, imgAlt, remembering = false, /*currentInterval,*/ storyLocal = 0
// noinspection GrazieInspection
let story = [
    "1-5]You have finally arrived at the doorway leading to the inner sanctuary of this base of the splinters of time.<br>" +
    "Biting Sorrow's hilt lays coldly in your hands.<br>" +
    "Just one final task awaits you.", //2
    "Proceed]The door falls to but a single strike.<br>" +
    "It seems Biting Sorrow has grown stronger still since you slew what claimed to be imagination itself.<br>" +
    "After the doorway crumbles, you step into an esoteric space that seems to have a vast array of...<br>" +
    "You can only describe it as <i>'time'</i> experiements.<br>" +
    "Various objects float in the air across from your location, going through rapid aging and de-aging.<br>" +
    "You see not the deity that you came to slay.", "", "", //3
    "It may as well have taken you half of an age to finally reach this place you find yourself at now.<br>" +
    "You had to fight your way through the splinters and bring an end to each and every one of them. <br>" +
    "One lingers on your mind.<br>" +
    "You slew one claiming to be unbeatable, The user who had bore a suit of gemstone encrusted armor instead of that...<br>" +
    "<i>'Pseudo-tights'</i> getup that the others wore.<br>" +
    "He claimed himself the most powerful mortal among them all.<br>" +
    "It was an intense battle, and his blade even left temporary scars on Biting Sorrow-<br>" +
    "This was indeed something none of the others managed to do.<br>" +
    "But he still lost.<br>" +
    "He claimed to fight for a better cause, and yet his blood spilled the same as any other.", //4
    "6-10",
    "Call time out.]∑You have grown tired of the games of Time.<br>" +
    "Your voice rings out, for the first time in a long while- for who needs to speak to whom they are slaying?<br>" +
    "<h2>\"I HAVE COME FOR YOU, TIME, SHOW YOURSELF!\"</h2>" +
    "It's only mere moments before you find yourself face to face with that...<br>" +
    "That <i>thing</i> that masquarades as a man, it wears a suit, and it's face is that of every clock you've ever seen, and more.<br>" +
    "He stares in your direction.",//5
    "Proceed]∑You step forward, further into the room of which Time claims as his own<br>" +
    "He manifests to your left, staring towards the experiments.<br>" +
    "<b>\"Fascinating, isn't it?\"</b><br>" +
    "<b>\"The things that I can do with just a small flow of chronitons.\"</b><br>" +
    "<b>\"Why, I could even make that sword you wield unwravel into the original concepts it's composed of.\"</b>",//6
    "",
    "The inner sanctum of Time's workshop brings to mind the memories of clocks you have once seen, like that grandfather clock<br>" +
    "that your father used to own, up until the day that your house burned to the ground in the wake of the perfected flame.<br>" +
    "You miss your father. But you know that Time cannot bring him to the present from that disaster he died within.<br>" +
    "It doesn't change the fact you still miss him.<br><br>" +
    "Your heart aches.<br><br>" +
    "When you finish here, none shall ever feel that kind of loss ever again.",//7
    "11-15",
    "", "", "",
    "",
    "16-20",
    "", "", "",
    "",
    "21-25",
    "", "", "",
    "",
    "26-30",
    "", "", "",
    "",
    "31-35",
    "Hesitate]You hesitate, your mind lingering on a memory of your father, but Biting Sorrow's will drives you act.<br>" +
    "You bring your sword forth, bearing it in the face of your final enemy, time itself.<br>" +
    "You strike, slashing with Biting Sorrow, who's frozen sheen clears to the color of glass-<br>" +
    "It's serrated edge meets with time's face, cutting into it and getting stuck partway<br>" +
    "His final words, as Biting Sorrow's blue hues before that portion of his face freezes over, are:❄<br>" +
    "\"You did it. Are you happy?\"<br>"//8
    , "Strike Him!]You attack, and as you strike, Biting Sorrow's blue hues shift to the color of glass.<br>" +
    "Biting Sorrow's serrated blade caves partway through the front of time's face-<br>" +
    "-having been reinforced with the power of the splinters<br>" +
    "Biting Sorrow's blue hues return, and frost creeps across his face❄.<br>" +
    "He asks you with his final words, \"Are you finally happy?\""//9
    , "",
    "Seeing Time in front of you has dredged up a memory from your battle with 'imagination'...<br>" +
    "It was the hardest of your foes, and it... toyed with you.<br>" +
    "You lost against it several times, it played with you for it's own amusement until it finally gave in-<br>" +
    "-Into the chilling embrace of Biting Sorrow.<br>" +
    "It claimed it was too late to stop you now, so it wanted to have a little fun before it went.<br><br>" +
    "That encounter was quite odd, wasn't it?",//10
    "36-40",
    "\"What?\"]You hesitate despite your better judgement, the question lingering in the air after you asked it.<br>" +
    "Unfortunately, this lapse in concentration on your behalf, and the... \"shock\" from Biting Sorrow reacting to the statement-<br>" +
    "-Has given Time enough time to freeze you in your tracks.<br>" +
    "You stand there, devoid of time as that clock plucks Biting Sorrow right from your hands.<br>" +
    "\"You've made quite the mess, frozen sword, in your bit for power you took advantage of an unstable mortal.\"<br>" +
    "\"You used them to gain power, and slay those who opposed you.\"<br>" +
    "He looks somber? Sad? No... he's tired.<br>" +
    "\"As much as I would have loved to lay down and let you finish the job, I couldn't this time.\"<br>" +
    "\"Next time... and I know there will be a next time, don't hesitate, you Sorrowful one,\"<br>" +
    "\"If you really want to end things properly.\"",//11
    "",
    "End Him Now!]With your better judgement, you decide to not listen to him ramble.<br>" +
    "You leap towards him and close the distance, brandishing Biting Sorrow as you finally attack your final obstacle.<br>" +
    "and as you strike, Biting Sorrow's blue hues shift to the color of glass.<br>" +
    "Biting Sorrow's serrated blade caves partway through the front of time's face,<br>" +
    "having been reinforced with the power of the splinters and changed to affect time.<br>" +
    "Biting Sorrow's blue hues return, and frost creeps across his ❄face.<br>" +
    "He says with his final words, \"So that's how it is, is it?\"",//12
    "Seeing time reminds you of the perfect flame, that utterly destructive thing that was left behind.<br>" +
    "It was left behind by the 'builders', as those splinters had said.<br>" +
    "You feel like that race of perfection seekers never considered how their creations might affect the worlds below.<br>" +
    "<br>That angered you to no end before you came here.",//13
    "41-45",
    "", "", "",
    "",
    "46-50",
    "", "", "",
    "",
    "51-55",
    "", "", "",
    "",
    "56-60",
    "", "", "",
    "",
    "61-65",
    "", "", "",
    "",
    "66-70",
    "", "", "",
    "",
    "70-75",
    "", "", "",
    "",
    "76-80",
    "", "", "",
    "",
    "81-85",
    "", "", "",
    "",
    "86-90",
    "", "", "",
    "",
    "91-95",
    "", "", "",
    "",
    "96-100",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "honestly shouldn't have used a heap for this but :shrug:",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    "",
    "", "", "",
    "",
    ""
]

function viewSword() {
    if (!showSword) {
        imgSrc = document.getElementById('img').src
        imgAlt = document.getElementById('img').alt
        document.getElementById('img').src = 'images/bitingSorrow.png'
        document.getElementById('img').alt = 'sworb'
        displayTextGradually("... this is the jagged edged ice element sword that you\'ve carried all this time across the ages." +
            "<br>" +
            "So far, it has grown much stronger over your journey.<br>" +
            "<h2>Biting Sorrow</h2>" +
            "<h3>Primary stats</h3>" +
            "Attack Multiplier x1.8<br>" +
            "All around Mult x1.5<br>" +
            "Frost: 18/18 (regen 3 per turn)<br>" +
            "<h3>Spells:</h3>" +
            "Frostbite (5 frost)<br>" +
            " - x2.3 damage<br>" +
            " - High Chance to freeze enemies<br>" +
            "Dualbite (10 frost)<br>" +
            " - dualcast of Frostbite<br>" +
            "<h3>Additional Stats</h3>" +
            "Fractalized and Unimaginable", 'text')
        showSword = true;
    } else {
        document.getElementById('img').src = imgSrc
        document.getElementById('img').alt = imgAlt
        let temp = story[storyLocal].split(']');
        displayTextGradually(temp[1], 'text')
        showSword = false;
    }
}

function remember() {
    let temp = [];
    if (!remembering) {
        displayTextGradually(story[(5 * storyLocal) + 4], 'text')
        remembering = true;
    } else {
        temp = story[storyLocal].split(']');
        displayTextGradually(temp[1], 'text')
        remembering = false;
    }
}

function updateButtons() {
    let buttonText = [];
    let temp = story[(5 * storyLocal) + 1].split(']');
    buttonText[0] = temp[0];
    temp = story[(5 * storyLocal) + 2].split(']');
    buttonText[1] = temp[0];
    temp = story[(5 * storyLocal) + 3].split(']');
    buttonText[2] = temp[0];
    //update remembering button text
    if (!remembering) {
        displayTextGradually("View Memory", 'memory')
    } else {
        displayTextGradually("Hide Memory", 'memory')
    }
    //update sword button text
    if (!showSword) {
        displayTextGradually('Show Sword', 'showSword')
    } else {
        displayTextGradually('Hide Sword', 'showSword')
    }
    displayTextGradually(buttonText[0], 'first')
    displayTextGradually(buttonText[1], 'second')
    displayTextGradually(buttonText[2], 'third')
}

function action(event) {
    let idOfEvent = event.target.id;
    if (idOfEvent === 'first' || idOfEvent === 'second' || idOfEvent === 'third') {
        if (showSword) viewSword();
        if (remembering) viewSword();
    } else if (idOfEvent === 'memory') {
        document.getElementById('img').src = imgSrc
        document.getElementById('img').alt = imgAlt
    } else if (idOfEvent === 'showSword') {
        if (remembering) remember();
    }
    let temp = [];
    switch (idOfEvent) {
        case 'first':
            storyLocal = (5 * storyLocal) + 1;
            temp = story[storyLocal].split(']');
            displayTextGradually(temp[1], 'text')
            break;
        case 'second':
            storyLocal = (5 * storyLocal) + 2;
            temp = story[storyLocal].split(']');
            displayTextGradually(temp[1], 'text')
            break;
        case 'third':
            storyLocal = (5 * storyLocal) + 3;
            temp = story[storyLocal].split(']');
            displayTextGradually(temp[1], 'text')
            break;
        case 'memory':
            remember()
            break;
        case 'showSword':
            viewSword();
            break;
    }
    updateButtons()
    if (storyLocal === 36) {
        displayTextGradually('', 'showSword')
        displayTextGradually('', 'memory')
    }
}

/*
//this function works, but... :(
function stringToHash(str){
    let int = 0;
    for (let strElement of str) {
        int += strElement.charCodeAt(0) - '0'.charCodeAt(0)
        console.log(int)
    }
    return int;
}*/

function displayTextGradually(variable, place) {
    //if (currentInterval[stringToHash(place)][1]){
    //    if(currentInterval[stringToHash(place)][1] === place){clearInterval(currentInterval[stringToHash(place)][0])}
    //}
    document.getElementById(place).innerHTML = ""
    let i = 0;
    let displayMe = "";
    //currentInterval = [stringToHash(place)][
    let element = document.getElementById(place);
    if (variable.length === 0) {
        element.setAttribute('background-color', 'transparent')
        element.setAttribute('disabled', '')
        return;
    } else {
        element.setAttribute('background-color', 'default')
        element.removeAttribute('disabled')
    }
    setInterval(function () {
        if (i < variable.length) {
            if ((variable.at(i) !== '∑') && (variable.at(i) !== '❄')) {
                displayMe += variable.at(i);
                document.getElementById(place).innerHTML = displayMe
            } else if (variable.at(i) !== '❄') {
                document.getElementById('img').src = 'images/timeSorrow.png'
                document.getElementById('img').alt = 'cloc'
            } else {
                document.getElementById('img').src = 'images/brokenTime.png'
                document.getElementById('img').alt = 'cloc brokem'
                setTimeout(() => {
                    window.close()
                }, 2000)
            }
            i++;
        } else {
            clearInterval(this)
        }
    }, 15)
    //        , place]
}

const buttons = document.querySelectorAll("button")
for (const button of buttons) {
    button.addEventListener("click", action);
}
alert("Please do not resize the window, I will resize it for you.")
viewSword();
displayTextGradually('Hide Sword', 'showSword')
// so this is a comment right okay yeah so this timeout is for resizing the window
// noinspection SpellCheckingInspection
setTimeout(function () {
    let wide = (document.getElementById('img').offsetWidth * 1.1);
    let high = (document.getElementById('img').offsetHeight * 1.3);
    window.resizeTo(wide, high);
    //this is uh
    //this is to hide sworb.
}, 100)
setTimeout(() => {
    alert("Window resized, please wait for text to finish displaying before you continue, if you don't, game breaking things might happen!")
}, 100)
