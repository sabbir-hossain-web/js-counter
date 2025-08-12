const counter = document.querySelectorAll(".counter")
const arr = Array.from(counter)
arr.map((counter) => {

    let count = 0
     function start () {
       count++       
       counter.innerHTML = count
       if (counter.dataset.number == count) {
        
           clearInterval(end)
       }
    }
    const end = setInterval(start, counter.dataset.speed)
})