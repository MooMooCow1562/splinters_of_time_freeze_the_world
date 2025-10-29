let showSword = false, imgSrc, imgAlt, remembering, currentInterval, storyLocal, memLocale
const story = [];
const memories = [];

function viewSword() {
    if (!showSword) {
        imgSrc = document.getElementById('img').src
        imgAlt = document.getElementById('img').alt
        document.getElementById('img').src = 'images/bitingSorrow.png'
        document.getElementById('img').alt = ''
        displayTextGradually("... this is the jagged edged ice element sword that you\'ve carried all this time across the ages.")
        document.getElementById('showSword').innerHTML = 'Hide Sword'
        showSword = true;
    } else {
        document.getElementById('img').src = imgSrc
        document.getElementById('img').alt = imgAlt
        displayTextGradually("")
        document.getElementById('showSword').innerHTML = 'Show Sword'
        showSword = false;
    }
}

function remember() {
    if (showSword) {
        document.getElementById('img').src = imgSrc
        document.getElementById('img').alt = imgAlt
        document.getElementById('showSword').innerHTML = 'Show Sword'
        displayTextGradually("")
        showSword = false;
    }
    if (!remembering) {
        displayTextGradually("")
    } else {
    }
}

function action1() {

}

function action2() {

}

function action3() {

}

function displayTextGradually(variable) {
    clearInterval(currentInterval);
    document.getElementById('text').innerHTML = ""
    let i = 0;
    let displayMe = "";
    currentInterval = setInterval(function () {
        if (i < variable.length) {
            displayMe += variable.at(i);
            document.getElementById('text').innerHTML = displayMe
            i++;
        } else {
            clearInterval(this)
        }
    }, 15)
}

document.getElementById("showSword").click();
setTimeout(function () {
    let wide = document.getElementById('game').offsetWidth - Math.PI / 2 * (window.outerHeight - window.innerHeight)
    let high = document.getElementById('game').offsetHeight + 1.75 * (window.outerHeight - window.innerHeight);
    window.resizeTo(wide, high);
}, 100)
alert("Please do not resize the window.")
let storyFile = FileReader()
let memoryFile = FileReader()