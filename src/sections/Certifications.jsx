import { motion } from "framer-motion";

import {
    Brain,
    Sparkles,
    Cpu,
    Code2,
    CheckCircle
} from "lucide-react";


function Certifications(){


const certificates=[


{
title:"Artificial Intelligence Primer",
issuer:"Infosys",
year:"2025",
icon:<Brain/>
},


{
title:"Principles of Generative AI",
issuer:"Infosys",
year:"2025",
icon:<Sparkles/>
},


{
title:"Introduction to Machine Learning",
issuer:"NPTEL",
year:"2025",
icon:<Cpu/>
},


{
title:"Getting Started with Artificial Intelligence",
issuer:"IBM SkillsBuild",
year:"2025",
icon:<Brain/>
},


{
title:"Programming in Python",
issuer:"IIT Spoken Tutorial",
year:"2025",
icon:<Code2/>
}


];



return(

<section 
id="certifications"
className="certifications"
>


<motion.h2

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

>

Certifications

</motion.h2>



<motion.p

className="certificate-subtitle"

initial={{
opacity:0
}}

whileInView={{
opacity:1
}}

transition={{
duration:0.5
}}

>

Professional credentials and continuous learning

</motion.p>




<div className="certificate-line"></div>




<div className="certificate-container">


{

certificates.map((certificate,index)=>(


<motion.div


className="certificate-card"


key={index}



initial={{

opacity:0,

y:50

}}



whileInView={{

opacity:1,

y:0

}}



transition={{

duration:0.5,

delay:index*0.15

}}



whileHover={{

y:-12,

scale:1.03

}}



>



<div className="certificate-icon">

{certificate.icon}

</div>



<div className="certificate-content">


<h3>

{certificate.title}

</h3>



<div className="certificate-issuer">


<CheckCircle/>


<span>

{certificate.issuer}

</span>


</div>



<span className="certificate-year">

{certificate.year}

</span>



</div>



</motion.div>


))


}


</div>



</section>

)

}


export default Certifications;