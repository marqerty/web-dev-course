type ButtonProps = {
  label: string
  type: 'button' | 'submit'
  id?: string
}

export function Button(props: ButtonProps) {
  return (
    <button type={props.type} id={props.id}>
      {props.label}
    </button>
  )
}