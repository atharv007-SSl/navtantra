import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Clock, MapPin, Users, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';

const EventsPage = () => {
  useEffect(() => {
    document.title = 'Events | NavTantra';
    window.scrollTo(0, 0);
  }, []);
  
  const { ref: upcomingRef, inView: upcomingInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const { ref: pastRef, inView: pastInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const upcomingEvents = [
    {
      title: 'Annual Innovation Challenge',
      date: 'August 15-20, 2023',
      time: '9:00 AM - 5:00 PM',
      location: 'NavTantra Innovation Lab',
      description: 'A week-long competition where students work in teams to develop innovative solutions to real-world problems.',
      image: 'https://images.pexels.com/photos/7103/writing-notes-idea-conference.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Competition'
    },
    {
      title: 'Robotics Workshop Series',
      date: 'September 5-26, 2023 (Every Saturday)',
      time: '10:00 AM - 1:00 PM',
      location: 'NavTantra Robotics Lab',
      description: 'A four-week workshop series on robotics fundamentals, programming, and building your own robot.',
      image: 'https://images.pexels.com/photos/8566433/pexels-photo-8566433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Workshop'
    },
    {
      title: 'Tech Talk: Future of AI',
      date: 'October 10, 2023',
      time: '4:00 PM - 6:00 PM',
      location: 'Main Auditorium',
      description: 'An insightful talk by industry experts on the future of artificial intelligence and its impact on society.',
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Seminar'
    }
  ];
  
  const pastEvents = [
    {
      title: 'Design Thinking Masterclass',
      date: 'July 15, 2023',
      description: 'A hands-on workshop on design thinking methodology and its application in problem-solving.',
      image: 'https://images.pexels.com/photos/7437489/pexels-photo-7437489.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Workshop'
    },
    {
      title: 'IoT Project Showcase',
      date: 'June 25, 2023',
      description: 'Students presented their Internet of Things projects, demonstrating innovative applications of connected devices.',
      image: 'https://images.pexels.com/photos/3912990/pexels-photo-3912990.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Showcase'
    },
    {
      title: 'Coding Bootcamp',
      date: 'May 10-12, 2023',
      description: 'An intensive three-day coding bootcamp focusing on web development and application building.',
      image: 'https://images.pexels.com/photos/5935791/pexels-photo-5935791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Workshop'
    },
    {
      title: 'Science and Technology Fair',
      date: 'April 22, 2023',
      description: 'An annual fair showcasing student projects across various domains of science and technology.',
      image: 'https://images.pexels.com/photos/8187720/pexels-photo-8187720.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      category: 'Fair'
    }
  ];
  
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-secondary-900 text-white py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">Events & Workshops</h1>
            <p className="text-lg md:text-xl text-secondary-100 mb-8">
              Discover our upcoming events, workshops, and competitions designed to
              inspire innovation and creativity.
            </p>
          </div>
        </div>
      </section>
      
      {/* Upcoming Events */}
      <section className="section bg-white" ref={upcomingRef}>
        <div className="container">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={upcomingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              Upcoming <span className="text-gradient">Events</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={upcomingInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Join us for these exciting events and enhance your skills, knowledge, and network.
            </motion.p>
          </div>
          
          <div className="space-y-12">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={upcomingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                className="card overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  <div className="md:col-span-1">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-2 p-6 md:p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-primary-100 text-primary-700 text-xs font-medium py-1 px-2 rounded">
                        {event.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">{event.title}</h3>
                    <p className="text-gray-600 mb-6">{event.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{event.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{event.time}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{event.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">Limited spots available</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <a href="#" className="btn btn-primary">
                        Register Now
                      </a>
                      <a 
                        href="#" 
                        className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
                      >
                        Learn more <ChevronRight className="w-4 h-4 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Past Events */}
      <section className="section bg-gray-50" ref={pastRef}>
        <div className="container">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={pastInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              Past <span className="text-gradient">Events</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={pastInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Take a look at our previous events and the exciting journey we've had so far.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pastEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={pastInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                className="card overflow-hidden"
              >
                <div className="relative h-48">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary-600 text-white text-xs font-medium py-1 px-2 rounded">
                    {event.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-500 text-sm mb-3">{event.date}</p>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <a 
                    href="#" 
                    className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
                  >
                    View gallery <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={pastInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              href="#" 
              className="btn btn-outline"
            >
              View All Past Events
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;