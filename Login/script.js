const signIn = document.getElementById('sign-in')
const signUp = document.getElementById('sign-up')
const form = document.getElementById('form')
const banner = document.getElementById('banner')
const loginForm = document.getElementById('login-form')
const registerForm = document.getElementById('register-form')
const usersKey = 'registeredUsers'
const loggedUserKey = 'loggedInUser'

const getUsers = () => {
    const storedUsers = localStorage.getItem(usersKey)
    return storedUsers ? JSON.parse(storedUsers) : []
}

const saveUsers = (users) => {
    localStorage.setItem(usersKey, JSON.stringify(users))
}

const goToHome = () => {
    window.location.href = './home.html'
}

if (signIn && signUp && form && banner) {
    signIn.addEventListener('click', (event) => {
        event.preventDefault()
        form.classList.remove('toggle')
        banner.classList.remove('toggle')
    })

    signUp.addEventListener('click', (event) => {
        event.preventDefault()
        form.classList.add('toggle')
        banner.classList.add('toggle')
    })
}

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault()

        const email = document.getElementById('login-email').value.trim()
        const password = document.getElementById('login-password').value.trim()

        if (!email || !password) {
            alert('Please complete both fields before signing in.')
            return
        }

        const users = getUsers()
        const userFound = users.find((user) => user.email === email && user.password === password)

        if (userFound) {
            localStorage.setItem(loggedUserKey, JSON.stringify({
                name: userFound.name,
                email: userFound.email
            }))
            goToHome()
        } else {
            alert('Invalid email or password.')
        }
    })
}

if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault()

        const name = document.getElementById('register-name').value.trim()
        const email = document.getElementById('register-email').value.trim()
        const password = document.getElementById('register-password').value.trim()

        if (!name || !email || !password) {
            alert('Please complete all the registration fields.')
            return
        }

        const users = getUsers()
        const emailExists = users.some((user) => user.email === email)

        if (emailExists) {
            alert('This email is already registered.')
            return
        }

        users.push({ name, email, password })
        saveUsers(users)
        localStorage.setItem(loggedUserKey, JSON.stringify({ name, email }))
        goToHome()
    })
}