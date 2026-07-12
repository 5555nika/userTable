// Импортируем стили
import './style.css'
interface IUser {
    name: string,
    lastname: string,
    age?: number,
    year?: number,
    hobby: string
}

let users: IUser[] = [
    {        
        name: "Олег",
        lastname: "Мостин",
        age: 18,
        hobby: 'Футбол'
    },{ 
        name: "Юлия",
        lastname: "Воронина",
        age: 21,
        hobby: "Танцы"
    },{ 
        name: "Юлия",
        lastname: "Антонова",
        age: 21,
        hobby: "Коты"
    },{ 
        name: "Евгения",
        lastname: "Ильина",
        age: 18,
        hobby: "Книги"
    }
]

function getForm () {
    const form = document.createElement('form')

    return form
}
const form = getForm()

function getInput (placeholder: string, type: string)  {
    const input = document.createElement('input')
    input.classList.add('input')
    input.placeholder = placeholder
    input.type = type

    return input
}

const inpName = getInput('enter name...', 'text')
const inpLastame = getInput('enter lastname...', 'text')
const inpAge = getInput('enter age...', 'number')
const inpHobby = getInput('enter hobby...', 'text')

function getBtn (title: string)  {
    const btn = document.createElement('button')
    btn.classList.add('btn')
    btn.textContent = title
    btn.type = 'submit'

    return btn
}

const btn = getBtn('add')

function getTable ()  {
    const table = document.createElement('table')
    const thead = document.createElement('thead')
    const tbody = document.createElement('tbody')
    const tr = document.createElement('tr')
    let thName = document.createElement('th')
    thName.textContent = 'name-lastname'
    let thAge = document.createElement('th')
    thAge.textContent = 'Age'
    let thYear = document.createElement('th')
    thYear.textContent = 'Year'
    let thHobby = document.createElement('th')
    thHobby.textContent = 'Hobby'
    let thRemove = document.createElement('th')
    thRemove.textContent = 'Delete'

    tr.append(thName, thAge, thYear, thHobby, thRemove)
    thead.append(tr)
    table.append(thead, tbody)
    document.body.append(table)

    return tbody
}

function getTr (user: IUser, name: string, age: number | string, year: number | string, handleDelete: () => void)  {
    const tr = document.createElement('tr')
    tr.classList.add('tr')
    let tdName = document.createElement('td')
    tdName.classList.add('td')
    tdName.textContent = name
    let tdAge = document.createElement('td')
    tdAge.classList.add('td')
    tdAge.textContent = String(age)
    let tdYear = document.createElement('td')
    tdYear.textContent = String(year)
    tdYear.classList.add('td')
    let tdHobby = document.createElement('td')
    tdHobby.textContent = user.hobby
    let tdRemove = document.createElement('td')

    const delBtn = document.createElement('button')
    delBtn.className = 'delete'
    delBtn.textContent = 'X'
    delBtn.onclick = () => {
        handleDelete()
    }

    tdRemove.append(delBtn)
    tr.append(tdName, tdAge, tdYear, tdHobby, tdRemove)

    return tr
}


form.addEventListener('submit', (e) => {
    e.preventDefault()
    const nameValue = inpName.value.trim() || ''
    const lastnameValue = inpLastame.value.trim() || ''
    const ageValue = Number(inpAge.value)
    const hobbyValue = inpHobby.value.trim() || ''


    users.push({
        name: nameValue,
        lastname: lastnameValue,
        age: ageValue,
        hobby: hobbyValue
    })
    render(users)

})

function render (users: IUser[])  {
    table.innerHTML = ''

    const currentUser = new Date().getFullYear()

    const handleDelete = (user: IUser) => {
        const index = users.indexOf(user)
        if (index !== -1) {
            users.splice(index, 1)
            render(users)
        }
    }

    users.forEach(user => {
        const name = `${user.name} ${user.lastname}`
        const age = user.age || (user.year ? currentUser - user.year : '')
        const year = user.year || (user.age ? currentUser - user.age : '')
        const newTr = getTr(user, name, age, year,  () => handleDelete(user))
        table.append(newTr)

    })
}


form.append(inpName, inpLastame, inpAge, inpHobby, btn)
document.body.append(form)
const table = getTable()

render(users)