import { motion } from "framer-motion";


function Loader(){

return(

<motion.div

className="loader"

initial={{opacity:1}}

animate={{opacity:0}}

transition={{
delay:2,
duration:1
}}

>

<h1>
Suha
</h1>


</motion.div>

)

}


export default Loader;