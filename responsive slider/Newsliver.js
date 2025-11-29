var nextBtn = document.querySelector('.next'),
    prevBtn = document.querySelector('.prev'),
    carousel = document.querySelector('.carousel'),
    list  = document.querySelector('.list'),
    item = document.querySelectorAll('.item'),
    runnigTime = document.querySelector('.timeRunning')

let timeRunning = 1000
let timeAutonNext = 3000

nextBtn.onclick = function(){
    showSlider('next')
}

prevBtn.onclick = function(){
    showSlider('prev')
}

let runnigTimeOut
let runNextAuto = setTimeout(() => {
    nextBtn.click()
    },timeAutonNext);

function resetTimeAnimation(){
    runnigTime.style.animation = 'none'
    runnigTime.offsethight
    runnigTime.style.animation = null
    runnigTime.style.animation = 'runningTime 7s linner 1 forwards'

}

function showSlider(type) {
    let sliderItemDom = list.querySelectorAll('.carousel .list .item')
    if(type === 'next'){
        list.appendChild(sliderItemDom[0])
        carousel.classList.add('next')
    } else{
        list.prepend(sliderItemDom[sliderItemDom.length - 1])
        carousel .classList.add('prev')
    }

    clearTimeout(runnigTimeOut)
    runnigTimeOut = setTimeout( () =>{
        carousel.classList.remove('next')
        carousel.classList.remove('prev')
    }, timeAutonNext)

    clearTimeout(runNextAuto)
    runNextAuto = setTimeout(() =>{
        nextBtn.click()
    },timeAutonNext)

    resetTimeAnimation()
}
resetTimeAnimation()