import { NavLink } from "react-router"

const AtomLink = ({to = "", children = "", className = ''}) => {
    return(
        <NavLink to={to} className={className}>
            {children}
        </NavLink>
    )
}

export default AtomLink;