import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Lightbulb, Target, Users, Star } from 'lucide-react';

const AboutSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const team = [
    {
      name: 'Atharv Agrawal',
      role: 'Club Head',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    {
      name: 'Samman Verma',
      role: 'Secretary',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg'
    },
    {
      name: 'Ishan Jaiswal',
      role: 'President',
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg'
    }
  ];
  
  const features = [
    {
      icon: <Lightbulb className="w-8 h-8 text-primary-600" />,
      title: 'Innovation',
      description: 'Fostering creativity and innovative thinking through hands-on projects and challenges.'
    },
    {
      icon: <Target className="w-8 h-8 text-primary-600" />,
      title: 'Skill Development',
      description: 'Building technical and soft skills necessary for success in the 21st century.'
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: 'Collaboration',
      description: 'Working together in teams to solve real-world problems and create impactful solutions.'
    },
    {
      icon: <Star className="w-8 h-8 text-primary-600" />,
      title: 'Excellence',
      description: 'Striving for excellence in all endeavors and celebrating achievements.'
    }
  ];
  
  return (
    <section id="about" className="section bg-white dark:bg-gray-900">
      <div className="container" ref={ref}>
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            About <span className="text-gradient">NavTantra</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            NavTantra is an Atal Tinkering Lab (ATL) club dedicated to nurturing young innovators
            and problem-solvers. We provide a platform for students to explore, experiment, and
            learn through hands-on projects in science, technology, engineering, and mathematics.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-6 dark:bg-gray-800"
            >
              <div className="mb-4 p-3 bg-primary-50 dark:bg-primary-900/50 rounded-full w

-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mb-12">
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold mb-8 dark:text-white"
          >
            Meet Our Team
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card overflow-hidden dark:bg-gray-800"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-1 dark:text-white">{member.name}</h4>
                  <p className="text-primary-600 dark:text-primary-400">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;