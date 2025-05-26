import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useEffect } from 'react';

const ContactPage = () => {
  useEffect(() => {
    document.title = 'Contact Us | NavTantra';
    window.scrollTo(0, 0);
  }, []);
  
  const { ref: formRef, inView: formInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const { ref: infoRef, inView: infoInView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-primary-600" />,
      title: 'Our Location',
      details: '123 Innovation Road, Knowledge City, New Delhi - 110001'
    },
    {
      icon: <Phone className="w-6 h-6 text-primary-600" />,
      title: 'Phone Number',
      details: '+91 9236729504'
    },
    {
      icon: <Mail className="w-6 h-6 text-primary-600" />,
      title: 'Email Address',
      details: 'navtantraofficial@gmail.com'
    },
    {
      icon: <Clock className="w-6 h-6 text-primary-600" />,
      title: 'Working Hours',
      details: 'Monday - Friday: 9:00 AM - 5:00 PM'
    }
  ];
  
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">Contact Us</h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8">
              Have questions or want to join NavTantra? We'd love to hear from you!
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Form and Info */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter subject"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter your message"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div
              ref={infoRef}
              initial={{ opacity: 0, x: 30 }}
              animate={infoInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">
                You can also reach out to us using the following contact details.
              </p>
              
              <div className="space-y-6 mb-10">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-primary-100 p-3 rounded-lg mr-4">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{info.title}</h3>
                      <p className="text-gray-600">{info.details}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-primary-50 p-6 rounded-lg border-l-4 border-primary-600">
                <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
                <p className="text-gray-700 mb-4">
                  We welcome visitors to our innovation lab. Feel free to drop by during our working hours
                  to explore our facilities and learn more about NavTantra.
                </p>
                <a href="#" className="btn btn-outline">
                  Get Directions
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Map */}
      <section className="h-[400px] bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-xl font-medium text-gray-600">Google Maps integration would be here</p>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;