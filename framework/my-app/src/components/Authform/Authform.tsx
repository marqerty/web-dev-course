import type * as React from 'react'
import { TextInput } from './Input/Input'
import { Button } from './Button/Button'
import { Checkbox } from './Checkbox/Checkbox'
import { useAuthForm } from './useAuthForm'


export const Authform: React.FC = () => {
  const { error, handleSubmit, savedEmail } = useAuthForm()

  return (
    <form className="card outline" onSubmit={handleSubmit}>
      <div className="together">
        <TextInput name="firstName" type="text" label="First Name" placeholder="First Name" />
        <TextInput name="lastName" type="text" label="Last Name" placeholder="Last Name" />
      </div>
      <TextInput name="email" type="email" label="Email" placeholder="name@example.com" defaultValue={savedEmail} />
      <TextInput name="password" type="password" label="Password" placeholder="Password" />
      <p className="error-message">{error}</p>
      <Checkbox name="session" label="Save session" />
      <Button type="submit" id="exitid" label="Sign in" />
    </form>
  )
}