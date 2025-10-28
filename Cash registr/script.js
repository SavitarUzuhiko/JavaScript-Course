const price = document.querySelector('#price'),
        percent = document.querySelector("#percentage"),
        allPrice = document.querySelector('.allPrice'),
        allCash = document.querySelector('.p')

class CashRegister {
    calculate() {
        allCash.textContent = `Umumiy hisob: ${(Number(price.value) * Number(percent.value) / 100) + Number(price.value)} so'm`
    }
}

const cr = new CashRegister()

allPrice.addEventListener('click' , cr.calculate)