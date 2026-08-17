function ProjectCard(props){
    return(
        <div className="project-card">
            <div className="project-image-placeholder">
                {props.image ? <img src={props.image} alt={props.title} /> : <span>Image coming soon</span>}
            </div>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    )
}
export default ProjectCard