const Skills = () => {
  const skills = [
    { name: "HTML", level: "80%" },
    { name: "CSS", level: "75%" },
    { name: "JavaScript", level: "40%" },
    { name: "React JS", level: "50%" },
    { name: "Java", level: "65%" },
    { name: "DSA", level: "45%" },
  ];

  return (
    <div style={{marginTop:"70px"}}>
      <h1 style={{textAlign:"center"}}>My Skills</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div
            className="skill-card"
            key={index}
          >
            <h2>{skill.name}</h2>

            <div className="progress">
              <div
                className="progress-bar"
                style={{
                  width: skill.level,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;