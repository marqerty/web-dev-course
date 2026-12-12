type ButtonProps = {
  label: string
  type: 'button' | 'submit'
  id?: string
  onClick?: () => void
}

export function Button(props: ButtonProps) {
  return (
    <button type={props.type} id={props.id} onClick={props.onClick}>
      {props.label}
    </button>
  )
}