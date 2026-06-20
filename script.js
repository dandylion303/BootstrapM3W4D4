const section1 = document.querySelector('#trending-now .movies-container')
const section2 = document.querySelector('#watch-it-again .movies-container')
const section3 = document.querySelector('#new-releases .movies-container')


function showOnScroll() {
    const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight)

    if (scrollPercent >= 0.1) {
        section1.classList.add('is-visible')
    }

    if (scrollPercent >= 0.40) {
        section2.classList.add('is-visible')
    }

    if (scrollPercent >= 0.65) {
        section3.classList.add('is-visible')
    }
}

window.addEventListener('scroll', showOnScroll)



