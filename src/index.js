import './index.css'
import Bomb from '../assets/bomb.png'
// require('./index.css');
// const Bomb = require('../assets/bomb.png');

const mainTitle = document.createElement("h1")
mainTitle.textContent = "I love JavaScript"

const jsImageHTML = document.createElement('img')
jsImageHTML.src = Bomb

document.body.append(mainTitle, jsImageHTML)

console.log('Hello World!')