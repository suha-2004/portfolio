import { motion } from "framer-motion";


function Skills(){

const categories=[

{
title:"Programming Languages",
skills:["Python","Java","C++","JavaScript"]
},


{
title:"Artificial Intelligence & Machine Learning",
skills:[
"Machine Learning",
"Deep Learning",
"TensorFlow",
"Keras",
"Scikit-learn",
"Pandas",
"NumPy",
"OpenCV"
]
},


{
title:"Web Development",
skills:[
"React",
"HTML",
"CSS",
"JavaScript",
"Flask",
"FastAPI"
]
},


{
title:"Tools & Database",
skills:[
"Git",
"GitHub",
"MySQL",
"MongoDB",
"VS Code"
]
}

];


return(

<section id="skills" className="skills">


<motion.h2

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

transition={{duration:0.8}}

>
Technical Skills
</motion.h2>



<div className="skills-box">


{
categories.map((category,index)=>(


<motion.div

className="skill-category"

key={index}

initial={{
opacity:0,
x:-50
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
delay:index*0.2
}}

>


<h3>
{category.title}
</h3>



<div className="skill-items">


{
category.skills.map((skill,i)=>(


<motion.span

key={i}

initial={{
opacity:0,
scale:0
}}

whileInView={{
opacity:1,
scale:1
}}

transition={{
delay:
(index*0.2)+(i*0.1)
}}

>

{skill}

</motion.span>


))

}


</div>


</motion.div>


))

}


</div>


</section>

)

}


export default Skills;