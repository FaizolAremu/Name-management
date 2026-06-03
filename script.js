const allStudent = []

const addName = () =>{
    const nameInput = document.getElementById('name')
    const errorDiv = document.getElementById('error')
    const resultDiv = document.getElementById('result')

    const name = nameInput.value.trim()

    if (name === '') {
        errorDiv.style.display = 'block';
        errorDiv.innerHTML = 'Name cannot be empty.'
        setTimeout(() => {
            errorDiv.style.display = 'none'
        }, 2000)
    } else {
        allStudent.push(name)
        nameInput.value = ''
        resultDiv.innerHTML = ''
        for (let i = 0; i < allStudent.length; i++) {
            resultDiv.innerHTML += `<p>${i+1}. ${allStudent[i]}</p>`
        }

    }
}

const removeName = () => {

    const resultDiv = document.getElementById('result')
    allStudent.pop();
    resultDiv.innerHTML = '';

    for (let i = 0; i < allStudent.length; i++) {

        resultDiv.innerHTML += `
        <p>${i + 1}. ${allStudent[i]}</p>
        `;

    }

}