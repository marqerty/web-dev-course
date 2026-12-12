import { useState, type SubmitEvent } from 'react'

export function useAuthForm() {
  const [error, setError] = useState('')
  const [savedEmail] = useState(() => localStorage.getItem('email') ?? '')
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    if (typeof password !== 'string' || password.length < 8) {
      setError('Пароль должен содержать минимум 8 символов')
      return
    }

    if (email !== 'ivan@example.lala' || password !== '12345ivan') {
      setError('Неверный email или пароль')
      return
    }

    if (formData.has('session')) {
        localStorage.setItem('email', email)
    } else {
       localStorage.removeItem('email')
    }

    setError('')
    alert('Поздравляю, вы вошли в аккаунт!')
  }

  return { error, handleSubmit, savedEmail }
}