import type * as React from 'react'
import { TextInput } from './Input/Input'
import { Button } from './Button/Button'
import { Checkbox } from './Checkbox/Checkbox'
import { useAuthForm } from './useAuthForm'
import arrow from '../../assets/arrow.svg'
import dancingCat from '../../assets/cat-cat-dance.gif'


export const Authform: React.FC = () => {
  const { error, handleSubmit, savedEmail } = useAuthForm()

  return (
    <form className="card outline" onSubmit={handleSubmit}>

      <h1>Welcome</h1>

      <p className="signup-text">
        Don't you have an account?{' '}
        <a href="/link">
          Sign up <img src={arrow} height={10} alt="" />
        </a>
      </p>

      <div className="together">
        <Button
          type="button"
          id="google-sign-in"
          label="Sign in with Google"
          onClick={() => alert('ура вы вошли с аккаунтом Google!')}
        />
        
        <Button
          type="button"
          id="hse-sign-in"
          label="Sign in with HSE"
          onClick={() => alert('ура вы вошли с аккаунтом HSE!')}
        />
      </div>

      <div className="together">
        <TextInput name="firstName" type="text" label="First Name" placeholder="First Name" />
        <TextInput name="lastName" type="text" label="Last Name" placeholder="Last Name" />
      </div>

      <TextInput name="email" type="email" label="Email" placeholder="name@example.com" defaultValue={savedEmail} />
      <TextInput name="password" type="password" label="Password" placeholder="Password" />
      <p className="error-message">{error}</p>

      <Checkbox
        name="announcements"
        label="Announcement"
        description="Receive Apple emails and communications including announcements, marketing, recommendations, and updates about Apple products, services and software."
      />
      <Checkbox
        name="mediaUpdates"
        label="Apps, Music, TV, and More"
        description="Receive Apple emails and communications including new releases, exclusive content, special offers, and marketing and recommendations for apps, music, movies, TV, books, podcasts, Apple Pay, Apple Card and more."
      />


      <Checkbox name="session" label="Save session" defaultChecked={Boolean(savedEmail)} />
      <div className="together">
        <Button type="submit" id="exitid" label="Sign in" />
        <img src={dancingCat} alt="Cat dancing" width={60} height={60} />
      </div>
    </form>
  )
}