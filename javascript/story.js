let showSword = false, imgSrc, imgAlt, remembering = false, currentInterval, storyLocal = 0
let story = [
    "loser]story 1",
    "", "proceed]story 3", "",
    "mem 1",
    "loser]",
    "action a]story 2.1", "proceed]story 2.2", "action c]story 2.3",
    "mem 2",
    "loser]",
    "action a]story 3.1", "proceed]story 3.2", "action c]story 3.3",
    "mem 3",
    "loser]",
    "action a]story 4.1", "proceed]story 4.2", "action c]story 4.3",
    "mem 4",
    "loser]",
    "action a]story 4.1", "proceed]story 4.2", "action c]story 4.3",
    "mem 5",
    "loser]",
    "action a]story 4.1", "proceed]story 4.2", "action c]story 4.3",
    "mem 6",
    "loser]",
    "action a]story 4.1", "proceed]story 4.2", "action c]story 4.3",
    "mem 7"
]

function viewSword() {
    if (!showSword) {
        imgSrc = document.getElementById('img').src
        imgAlt = document.getElementById('img').alt
        document.getElementById('img').src = 'images/bitingSorrow.png'
        document.getElementById('img').alt = ''
        displayTextGradually("... this is the jagged edged ice element sword that you\'ve carried all this time across the ages." +
            "<br>" +
            "So far, it has grown much stronger over your journey." +
            "<h2>Biting Sorrow</h2>", 'text')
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
        displayTextGradually(story[(5*storyLocal) + 4], 'text')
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
    console.log(variable + " " + variable.length)
    if(variable.length === 0){
        element.setAttribute('background-color', 'transparent')
        element.setAttribute('disabled', '')
        return;
    }else{
        element.setAttribute('background-color', 'default')
        element.removeAttribute('disabled')
    }
    setInterval(function () {
        if (i < variable.length) {
            displayMe += variable.at(i);
            document.getElementById(place).innerHTML = displayMe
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
