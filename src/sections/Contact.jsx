import { motion } from "framer-motion";

import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaMapMarkerAlt
} from "react-icons/fa";

import emailjs from "@emailjs/browser";

import { useRef, useState } from "react";


function Contact(){


const form = useRef();


const [sent,setSent] = useState(false);



const sendEmail = (e)=>{

    e.preventDefault();


    emailjs.sendForm(

        "service_mg9i20u",

        "template_k5w7yej",

        form.current,

        "fL93eSRasZEGZsss4"

    )

    .then(()=>{


        setSent(true);

        form.current.reset();


    })

    .catch((error)=>{


        console.log(error);


        alert("Failed to send message");


    });


};




return(


<section id="contact" className="contact">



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

Contact Me

</motion.h2>





<div className="contact-container">





{/* LEFT SIDE */}



<motion.div

className="contact-info"

initial={{
opacity:0,
x:-50
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.6
}}

>


<h3>

Let's Connect

</h3>



<p>

I'm open to discussing projects,
internships, collaborations and
new opportunities.

</p>




<div className="contact-item">

<FaEnvelope/>


<a
href="https://mail.google.com/mail/?view=cm&fs=1&to=suhaia2004@gmail.com"
target="_blank"
rel="noreferrer"
>
suhaia2004@gmail.com
</a>


</div>





<div className="contact-item">

<FaGithub/>


<a

href="https://github.com/suha-2004"

target="_blank"

rel="noreferrer"

>

github.com/suha-2004

</a>


</div>





<div className="contact-item">

<FaLinkedin/>


<a

href="https://www.linkedin.com/in/suha-i-a-a769ab358/"

target="_blank"

rel="noreferrer"

>

LinkedIn Profile

</a>


</div>





<div className="contact-item">

<FaMapMarkerAlt/>

<span>

India

</span>

</div>




</motion.div>







{/* RIGHT FORM */}





<motion.div

className="contact-form"

initial={{
opacity:0,
x:50
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.6
}}

>



<form ref={form} onSubmit={sendEmail}>


<input

type="text"

name="name"

placeholder="Your Name"

required

/>




<input

type="email"

name="email"

placeholder="Your Email"

required

/>





<textarea

name="message"

placeholder="Your Message"

required

/>





<button type="submit">

Send Message

</button>




{
sent &&

<p className="success">

Message sent successfully!

</p>

}



</form>



</motion.div>





</div>



</section>


)

}


export default Contact;