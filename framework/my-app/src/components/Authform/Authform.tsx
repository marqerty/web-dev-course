import type * as React from 'react'
import { TextInput } from './TextInput/Textinput'

export const Authform: React.FC = () => {
  return (
    <form className="card outline" onSubmit={(event) => event.preventDefault()}>
      <TextInput name="firstName" type="text" label="First Name" placeholder="First Name" />
      <TextInput name="lastName" type="text" label="Last Name" placeholder="Last Name" />
      <TextInput name="email" type="email" label="Email" placeholder="name@example.com" />
      <TextInput name="password" type="password" label="Password" placeholder="Password" />
      <label>
        <input type="checkbox" name="session" />
        Save session
      </label>
      <button type="submit">Sign in</button>
    </form>
  )
}