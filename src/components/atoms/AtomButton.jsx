const AtomButton = ({ type = "button", className = "", children = ""}) => {
    return (
        <button type={type} className={className} >
            {children}
        </button>
    )
}

export default AtomButton