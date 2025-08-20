import { WORDS, KEYBOARD_LETTERS } from "./consts"


const gameDiv = document.getElementById('game') // константу специально выносим в глобальную зону видимости чтобы любая функция могла иметь к ней доступ

const createPlaceholdersHTML = () => {

    const word = sessionStorage.getItem('word')

// 1----------------------------------------------------------
    const wordArray = Array.from(word);
    //acc -> accumulator
    //curr -> current

   const placeholdersHTML = wordArray.reduce((acc, curr, i) => acc + `<h1 id="letter_${i}" class="letter">_</h1>`, '')

//2---------------------------------------------------
    // const placeholdersArray = Array.from('_'.repeat(word.length))

    // const placeholdersHTML = placeholdersArray.reduce((acc, curr, i) => acc + `<h1 id="letter_${i}" class="letter">${curr}</h1>`, '')

// console.log(Array.from(word));// пример если получаем слово CODE то получаем  массив ['c','o','d','e']
//  console.log(Array.from('_'.repeat(word.length)));// в этом примере мы предлогаем вместо букв рандомного слова показать нижние подчеркивания, и повторить это столько раз сколько букв в слове
    
// 3---------------------------------------------------------
    // gameDiv.innerHTML = '<h1>Game</h1>' // перезаписывает все что находится в теге h1 в рамках нашего дива

    // gameDiv.innerHTML = `<h1>${wordToGuess}</h1>` // , для передачи динамических данных нам нужно использовать наклонные кавычки `` обязательно ставим знак доллара и фигурные скобки, внутрь фигурных скобок передаем JS код

    // let placeholdersHTML = '';
    // for (let i = 0; i < word.length; i++) {
    //     placeholdersHTML = placeholdersHTML + `<h1 id="letter_${i}" class="letter">_</h1>`;
    // }
    
    return `<div id="placeholders" class="placeholders-wrapper">${placeholdersHTML}</div>` // уберем gameDiv.innerHTML и просто вернем разметку при помощи return
}

const createKeyboard = () => {
    const keyboard = document.createElement('div');
    keyboard.classList.add('keyboard');
    keyboard.id = 'keyboard'

    const keyboardHTML = KEYBOARD_LETTERS.reduce((acc, curr) => {
       return acc + `<button class="button-primary" id="${curr}">${curr}</button>`
    }, '')

    keyboard.innerHTML = keyboardHTML;
    return keyboard;
}

export const startGame = () => {
    const randomIndex = Math.floor(Math.random() * WORDS.length)
    // Math.random() этот метод возвращает случайное число от 0 до < 1
    // Math.floor округление числа вниз
    const wordToGuess = WORDS[randomIndex];
    // localStorage.setItem('word', wordToGuess) // постоянное хранилище после обновления страницы значение останется в хранилище
    sessionStorage.setItem('word', wordToGuess) // хранилище на время сессии

    gameDiv.innerHTML = createPlaceholdersHTML(); //перезапишем html тем что нам вернет  наша функция createPlaceholdersHTML
    const keyboardDiv = createKeyboard();
    gameDiv.appendChild(keyboardDiv);
    //gameDiv.innerHTML += createKeyboard ();
    //gameDiv.innerHTML = gameDiv.innerHTML + ..
}

// Метод REDUSE
// const numbers = [1, 2, 3, 4, 5]
// const res = numbers.reduce((acc, curr) => acc + curr, '')
// console.log(res);
