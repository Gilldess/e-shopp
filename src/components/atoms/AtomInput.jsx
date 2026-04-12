const AtomInput = ({className, placeholder, type, onChange, name, checked}) => {
    return(
        <input type={type} className={className} name={name} placeholder={placeholder} onChange={onChange} checked={checked}/>
    )
}

export default AtomInput