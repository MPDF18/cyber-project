const loginForm = document.getElementById('login-form')
const loggedUserKey = 'loggedInUser'

const goToHome = () => {
    window.location.href = './home.html'
}

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault()

        const username = document.getElementById('login-email').value.trim()
        const password = document.getElementById('login-password').value.trim()

        if (!username || !password) {
            alert('Please complete both fields before signing in.')
            return
        }

        if (username === 'admin' && password === 'admin') {
            localStorage.setItem(loggedUserKey, JSON.stringify({
                name: 'Administrator',
                username: 'admin'
            }))
            goToHome()
        } else {
            alert('Invalid username or password.')
        }
    })
}