import { NavLink } from "react-router"

const AtomLink = ({to = "", children = "", className = '', ...props}) => {
    return(
        <NavLink to={to} className={className} {...props}>
            {children}
        </NavLink>
    )
}

export default AtomLink;