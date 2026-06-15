const Projects = () => {
  const projects = [
    {
      title:
        "Student Portfolio Website",
      desc:
        "Portfolio website built using React",
    },
    {
      title:
        "Restaurant Website",
      desc:
        "Responsive restaurant webpage",
    },
    {
      title:
        "E-Commerce Website",
      desc:
        "Shopping website built with React",
    },
  ];

  return (
    <div  style={{marginTop:"70px"}}>
      <h1 style={{textAlign:"center"}}>Projects</h1>

      <div className="projects-container">
        {projects.map(
          (project, index) => (
            <div
              className="project-card"
              key={index}
            >
              <h2>{project.title}</h2>

              <p>{project.desc}</p>

                <button className="more-btn">
                          More
                       </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Projects;