const AtomInput = ({className, placeholder, type, onChange, name, checked, ...props}) => {
    return(
        <input type={type} className={className} name={name} placeholder={placeholder} onChange={onChange} checked={checked} {...props}/>
    )
}

export default AtomInput