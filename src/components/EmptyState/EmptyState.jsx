import './EmptyState.scss'

const EmptyState=({icon,title,description, buttonText, onClick})=>{
    return(
        <div className="empty-state">
            <span>{icon}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            {buttonText && onClick && (
                <button onClick={onClick}>{buttonText}</button>
            )}
        </div>
    )

}

export default EmptyState