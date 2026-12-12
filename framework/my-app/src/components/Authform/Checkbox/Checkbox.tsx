import { useId } from 'react'

type CheckboxProps = {
  name: string
  label: string
  defaultChecked?: boolean
  description?: string
}

export function Checkbox(props: CheckboxProps) {
  const descriptionId = useId()

  return (
    <div>
      <label>
        <input
          type="checkbox"
          name={props.name}
          defaultChecked={props.defaultChecked}
          aria-describedby={props.description ? descriptionId : undefined}
        />
        {props.description ? <b>{props.label}</b> : props.label}
      </label>

      {props.description && (
        <p id={descriptionId} className="announcement">
          {props.description}
        </p>
      )}

    </div>


    // <label>
    //   <input type="checkbox" name={props.name}
    //   defaultChecked={props.defaultChecked} 
    //   aria-describedby={props.description ? descriptionId : undefined}/>
    //   {props.label}
    // </label>
  )
}