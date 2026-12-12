import { highlightField } from '../fieldHighlight'

type TextInputProps = {
  name: string
  type: 'text' | 'email' | 'password'
  label: string
  placeholder: string
  defaultValue?: string
}

export function TextInput(props: TextInputProps) {
  return (
    <input
      name={props.name}
      type={props.type}
      aria-label={props.label}
      placeholder={props.placeholder}
      defaultValue={props.defaultValue}
      onMouseMove={highlightField}
    />
  )
}