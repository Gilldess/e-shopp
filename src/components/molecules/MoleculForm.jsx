import AtomInput from "../atoms/AtomInput"

function MoleculForm({name, label, placeholder, className, classLabel = "", onChange, type, checked, classContainer = "", ...props}) {
  return (
    <div className={classContainer}>
        <label htmlFor={name} className={classLabel}>{label}</label>
        <AtomInput name={name} placeholder={placeholder} className={className} onChange={onChange} type={type} checked={checked} {...props} />
    </div>
  )
}

export default MoleculForm