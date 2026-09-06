import { motion } from "framer-motion";


function Education(){

const education = [

{
year:"2023 - 2027",
title:"B.Tech Computer Science Engineering",
place:"Universal Engineering College, Kerala"
},


{
year:"2020 - 2022",
title:"Higher Secondary Education",
place:"CHSS, Thrissur"
}

];


return(

<section id="education" className="education">


<motion.h2

initial={{opacity:0,y:50}}

whileInView={{opacity:1,y:0}}

transition={{duration:1}}

>
Education
</motion.h2>



<div className="timeline">


{
education.map((item,index)=>(


<motion.div

className="timeline-item"

key={index}

initial={{opacity:0,x:index%2===0?-50:50}}

whileInView={{opacity:1,x:0}}

transition={{duration:0.8}}

>


<div className="timeline-dot"></div>


<div className="timeline-card">

<h3>
{item.title}
</h3>

<span>
{item.year}
</span>

<p>
{item.place}
</p>

</div>


</motion.div>


))

}


</div>


</section>

)

}


export default Education;