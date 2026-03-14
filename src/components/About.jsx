import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Profile Summary</h2>
        <p>
          Application Support Analyst with hands-on experience supporting
          enterprise applications in production environments.
        </p>
      </motion.div>
    </section>
  );
}

export default About;