type CheckboxProps = {
  name: string
  label: string
}

export function Checkbox(props: CheckboxProps) {
  return (
    <label>
      <input type="checkbox" name={props.name} />
      {props.label}
    </label>
  )
}