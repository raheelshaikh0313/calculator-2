const inputValue = document.getElementById("display")

const displayvalue = (num) => {
    inputValue.value += num
    console.log(num)
}

function calculate() {
    inputValue.value = eval(inputValue.value)
}
function clearAllData(){
    inputValue.value=""
}

function percent() {
    if (inputValue.value !== "") {
        inputValue.value = eval(inputValue.value) / 100;
    }
}


function DEL(){
    inputValue.value = inputValue.value.slice(0,-1)
}
