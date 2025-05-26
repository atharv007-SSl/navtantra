import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, BookOpen, Clock, Calendar } from 'lucide-react';
import { useEffect } from 'react';

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About Us | NavTantra';
    window.scrollTo(0, 0);
  }, []);
  
  const { ref: missionRef, inView: missionInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const { ref: teamRef, inView: teamInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const { ref: timelineRef, inView: timelineInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const team = [
    {
      name: 'Dr. Ananya Verma',
      role: 'Faculty Mentor',
      bio: 'Ph.D. in Computer Science with expertise in AI and robotics. Passionate about guiding young innovators.',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: 'Vikram Mehta',
      role: 'Technical Lead',
      bio: 'Electronics engineer with industry experience. Specializes in IoT and embedded systems.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: 'Meera Patel',
      role: 'Design Thinking Expert',
      bio: 'Creative professional with a background in product design. Helps students transform ideas into prototypes.',
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: 'Arjun Singh',
      role: 'Programming Instructor',
      bio: 'Software developer and STEM educator. Teaches coding and computational thinking.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    }
  ];
  
  const timeline = [
    {
      year: '2019',
      title: 'Foundation',
      description: 'NavTantra was established as part of the Atal Innovation Mission to foster creativity and innovation among students.',
      icon: <Calendar className="w-6 h-6 text-primary-600" />
    },
    {
      year: '2020',
      title: 'First Innovation Challenge',
      description: 'Organized the first annual innovation challenge, where students presented solutions to real-world problems.',
      icon: <Award className="w-6 h-6 text-primary-600" />
    },
    {
      year: '2021',
      title: 'Curriculum Expansion',
      description: 'Expanded our curriculum to include new areas such as AI, IoT, and design thinking.',
      icon: <BookOpen className="w-6 h-6 text-primary-600" />
    },
    {
      year: '2022',
      title: 'National Recognition',
      description: 'Received national recognition for outstanding contribution to STEM education and innovation.',
      icon: <Award className="w-6 h-6 text-primary-600" />
    },
    {
      year: '2023',
      title: 'Community Outreach',
      description: 'Launched community outreach programs to bring innovation and technology to underserved areas.',
      icon: <Clock className="w-6 h-6 text-primary-600" />
    }
  ];
  
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">About NavTantra</h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8">
              Discover our journey, mission, and the team behind NavTantra
            </p>
          </div>
        </div>
      </section>
      
      {/* Mission and Vision */}
      <section className="section bg-white" ref={missionRef}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={missionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">Our Mission & Vision</h2>
              <div className="space-y-6">
                <div className="bg-primary-50 p-6 rounded-lg border-l-4 border-primary-600">
                  <h3 className="text-xl font-semibold mb-2">Mission</h3>
                  <p className="text-gray-700">
                    To create a vibrant ecosystem that encourages students to think outside the box,
                    experiment with new ideas, and develop innovative solutions to real-world problems.
                    We aim to inspire the next generation of innovators, entrepreneurs, and change-makers.
                  </p>
                </div>
                
                <div className="bg-secondary-50 p-6 rounded-lg border-l-4 border-secondary-600">
                  <h3 className="text-xl font-semibold mb-2">Vision</h3>
                  <p className="text-gray-700">
                    To become a leading hub of innovation and creativity where students can transform
                    their ideas into reality, develop critical skills, and prepare for the challenges
                    and opportunities of the future.
                  </p>
                </div>
                
                <div className="bg-accent-50 p-6 rounded-lg border-l-4 border-accent-500">
                  <h3 className="text-xl font-semibold mb-2">Values</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Innovation and creativity in all endeavors</li>
                    <li>• Collaboration and teamwork</li>
                    <li>• Curiosity and lifelong learning</li>
                    <li>• Resilience and perseverance</li>
                    <li>• Ethical responsibility and social impact</li>
                  </ul>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={missionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Students working together" 
                    className="rounded-lg shadow-lg h-40 w-full object-cover"
                  />
                  <img 
                    src="https://images.pexels.com/photos/3912956/pexels-photo-3912956.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Technology workshop" 
                    className="rounded-lg shadow-lg h-64 w-full object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <img 
                    src="https://images.pexels.com/photos/5428003/pexels-photo-5428003.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Coding session" 
                    className="rounded-lg shadow-lg h-64 w-full object-cover"
                  />
                  <img 
                    src="https://images.pexels.com/photos/8566564/pexels-photo-8566564.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Robotics project" 
                    className="rounded-lg shadow-lg h-40 w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Our Team */}
      <section className="section bg-gray-50" ref={teamRef}>
        <div className="container">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              Meet Our <span className="text-gradient">Team</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={teamInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Our dedicated team of mentors and experts guide students on their journey
              of exploration, learning, and innovation.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                className="card group overflow-hidden"
              >
                <div className="relative overflow-hidden h-72">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Journey */}
      <section className="section bg-white" ref={timelineRef}>
        <div className="container">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={timelineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              Our <span className="text-gradient">Journey</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={timelineInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Explore the key milestones in our journey of fostering innovation
              and creativity among young minds.
            </motion.p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                className="flex gap-6 mb-12 relative"
              >
                <div className="flex-shrink-0 w-24 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-2">
                    {item.icon}
                  </div>
                  <p className="font-semibold text-gray-800">{item.year}</p>
                </div>
                
                <div className="flex-grow">
                  <div className="card p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
                
                {index < timeline.length - 1 && (
                  <div className="absolute top-16 left-12 w-0.5 h-20 bg-primary-200"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;