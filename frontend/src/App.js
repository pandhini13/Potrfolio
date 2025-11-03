import React, { useEffect, useState } from 'react';
import '@/App.css';
import { Mail, Phone, Linkedin, Github, ExternalLink, Download, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            LVS NANDINI
          </div>
          <div className="hidden md:flex gap-8">
            {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize transition-colors hover:text-indigo-600 ${
                  activeSection === item ? 'text-indigo-600 font-semibold' : 'text-gray-600'
                }`}
                data-testid={`nav-${item}-btn`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center pt-16" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-600 text-lg">Hi, I'm</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              L.V. SAI NANDINI
            </h1>
            <p className="text-2xl md:text-3xl text-indigo-600 font-semibold">Full Stack Developer</p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Crafting scalable web applications with passion for problem-solving
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg rounded-full"
                data-testid="get-in-touch-btn"
              >
                Get In Touch
              </Button>
              <Button
                onClick={() => scrollToSection('projects')}
                variant="outline"
                className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg rounded-full"
                data-testid="view-projects-btn"
              >
                View Projects
              </Button>
              <Button
                variant="outline"
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-6 text-lg rounded-full"
                data-testid="download-resume-btn"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-full blur-3xl opacity-30"></div>
              <img
                src="https://customer-assets.emergentagent.com/job_skill-showcase-176/artifacts/kb7l3b0u_WhatsApp%20Image%202025-11-03%20at%2019.48.39_2c7eafeb.jpg"
                alt="Profile"
                className="relative rounded-full w-80 h-80 object-cover border-8 border-white shadow-2xl"
                data-testid="profile-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '3+', label: 'Projects Completed' },
              { value: '5', label: 'Certifications' },
              { value: '99.7%', label: 'ML Model Accuracy' },
              { value: '7.6', label: 'CGPA' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center" data-testid={`stat-${idx}`}>
                <div className="text-4xl md:text-5xl font-bold text-indigo-600">{stat.value}</div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">About Me</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12 max-w-4xl">
            Dynamic and detail-oriented full stack developer with a solid foundation in Python, front-end technologies, 
            core Java, and data structures & algorithms. Adept at crafting scalable web applications, including a platform 
            that helps patients assess their nutrient intake. Driven by a passion for problem-solving, aiming to build 
            intuitive and efficient solutions that enhance user experience.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mb-6">Education</h3>
          <div className="space-y-6">
            {[
              {
                institution: 'Jain (Deemed-to-be University), Bangalore',
                degree: 'Bachelor of Technology in Computer Science & Engineering',
                period: '2022 - 2026',
                score: '7.6/10',
                status: '6th Semester (Currently Pursuing)'
              },
              {
                institution: 'Sri Chaintanya Junior College',
                degree: 'Intermediate in PCM (TS Board)',
                period: '2020 - 2022',
                score: '88.88%'
              },
              {
                institution: 'Sri Chaitanya Techno School',
                degree: 'AP State Board',
                period: '2020',
                score: '100%'
              }
            ].map((edu, idx) => (
              <Card key={idx} className="border-l-4 border-indigo-600" data-testid={`education-${idx}`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{edu.institution}</h4>
                      <p className="text-gray-600 mt-1">{edu.degree}</p>
                      {edu.status && <p className="text-sm text-indigo-600 mt-1">{edu.status}</p>}
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">{edu.period}</p>
                      <p className="text-xl font-bold text-indigo-600 mt-1">{edu.score}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50" data-testid="skills-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">Skills</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Technical Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Python', category: 'Programming' },
                  { name: 'Core Java', category: 'Programming' },
                  { name: 'React.js', category: 'Frontend' },
                  { name: 'Node.js', category: 'Backend' },
                  { name: 'HTML/CSS', category: 'Frontend' },
                  { name: 'JavaScript', category: 'Programming' },
                  { name: 'MongoDB', category: 'Database' },
                  { name: 'MySQL', category: 'Database' },
                  { name: 'Figma', category: 'Design' },
                  { name: 'Adobe Photoshop', category: 'Design' },
                  { name: 'Canva', category: 'Design' }
                ].map((skill, idx) => (
                  <Card key={idx} className="hover:shadow-lg transition-shadow" data-testid={`tech-skill-${idx}`}>
                    <CardContent className="p-4">
                      <p className="font-semibold text-gray-900">{skill.name}</p>
                      <p className="text-sm text-gray-500">{skill.category}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Soft Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                {['Creativity', 'Teamwork', 'Adaptability', 'Problem Solving', 'Communication', 'Time Management'].map((skill, idx) => (
                  <Card key={idx} className="hover:shadow-lg transition-shadow" data-testid={`soft-skill-${idx}`}>
                    <CardContent className="p-4">
                      <p className="font-semibold text-gray-900 text-center">{skill}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20" data-testid="experience-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">Experience</h2>
          
          <div className="space-y-8">
            {[
              {
                title: 'E-Commerce Website Developer',
                company: 'Independent Project',
                type: 'Project Work',
                period: '2025 - Present',
                location: 'Bangalore, Karnataka, India',
                points: [
                  'Designed and developed a dynamic e-commerce platform for sneakers and fashion using React.js, Node.js, and MongoDB',
                  'Integrated personalized recommendations, order management, and inventory tracking to enhance user experience',
                  'Streamlined operations and improved customer satisfaction through intuitive UI/UX design',
                  'Created a responsive weather forecast web app using JavaScript and OpenWeatherMap API with real-time data display'
                ],
                skills: ['React.js', 'Node.js', 'MongoDB', 'JavaScript', 'REST API']
              },
              {
                title: 'Independent Developer',
                company: 'Security Enhancement Project',
                type: 'Research & Development',
                period: '2024 - Present',
                location: 'Bangalore, Karnataka, India',
                points: [
                  'Built a security enhancement system using multiple classification algorithms',
                  'Achieved 99.7% threat detection accuracy through machine learning models',
                  'Applied dimensionality reduction to eliminate redundant features and reduce noise',
                  'Optimized model efficiency for real-time threat detection'
                ],
                skills: ['Python', 'Machine Learning', 'Classification Algorithms', 'Data Analysis']
              }
            ].map((exp, idx) => (
              <Card key={idx} className="border-l-4 border-purple-600" data-testid={`experience-${idx}`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{exp.title}</h3>
                      <p className="text-lg text-gray-700 mt-1">{exp.company}</p>
                      <p className="text-sm text-purple-600 mt-1">{exp.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">{exp.period}</p>
                      <p className="text-sm text-gray-500 mt-1">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {exp.points.map((point, pidx) => (
                      <li key={pidx} className="text-gray-600 flex">
                        <span className="mr-2">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, sidx) => (
                      <Badge key={sidx} variant="secondary" className="bg-purple-100 text-purple-700">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50" data-testid="projects-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Security Enhancement System',
                image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
                description: 'Advanced threat detection system using multiple classification algorithms with 99.7% accuracy. Implemented dimensionality reduction for optimal performance.',
                features: [
                  '99.7% threat detection accuracy',
                  'Dimensionality reduction for efficiency',
                  'Real-time threat analysis',
                  'Noise reduction optimization'
                ],
                tech: ['Python', 'Machine Learning', 'Classification', 'Data Science'],
                link: 'https://github.com/sainandini/security-system'
              },
              {
                title: 'E-Commerce Platform',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
                description: 'Dynamic e-commerce platform for sneakers and fashion with personalized recommendations, order management, and inventory tracking for enhanced user experience.',
                features: [
                  'Personalized product recommendations',
                  'Order management system',
                  'Inventory tracking',
                  'Responsive design'
                ],
                tech: ['React.js', 'Node.js', 'MongoDB', 'Express'],
                link: 'https://github.com/sainandini/ecommerce-platform'
              },
              {
                title: 'Weather Forecast Web App',
                image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop',
                description: 'Responsive weather application with real-time data using OpenWeatherMap API. Features input validation, error handling, and intuitive user interface.',
                features: [
                  'Real-time weather data',
                  'Input validation & error handling',
                  'Responsive design',
                  'Clean user interface'
                ],
                tech: ['JavaScript', 'HTML/CSS', 'OpenWeatherMap API', 'REST API'],
                link: 'https://github.com/sainandini/weather-app'
              }
            ].map((project, idx) => (
              <Card key={idx} className="overflow-hidden hover:shadow-xl transition-shadow" data-testid={`project-${idx}`}>
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <ul className="space-y-1 mb-4">
                    {project.features.map((feature, fidx) => (
                      <li key={fidx} className="text-sm text-gray-600 flex">
                        <span className="mr-2">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, tidx) => (
                      <Badge key={tidx} variant="outline" className="border-indigo-600 text-indigo-600">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                    onClick={() => window.open(project.link, '_blank')}
                    data-testid={`project-link-${idx}`}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Code
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20" data-testid="certifications-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">Certifications</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'The Art of Job Interview', provider: 'Big Interview', year: '2024' },
              { title: 'Python Basics', provider: 'Coursera', year: '2024' },
              { title: 'An Introduction to Interactive Programming in Python', provider: 'Coursera', year: '2024' },
              { title: 'Branding: The Creative Journey', provider: 'Online Course', year: '2024' },
              { title: 'Cyber Security for Everyone', provider: 'University of Maryland', year: '2024' }
            ].map((cert, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow" data-testid={`certification-${idx}`}>
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-gray-900">{cert.title}</h4>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-gray-600">{cert.provider}</p>
                    <p className="text-indigo-600 font-semibold">{cert.year}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-indigo-50 to-purple-50" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get In Touch</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl">
            I'm currently looking for new opportunities and my inbox is always open. Whether you have a question 
            or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                <a href="mailto:sainandini.lv@gmail.com" className="text-sm text-gray-600 hover:text-indigo-600" data-testid="contact-email">
                  sainandini.lv@gmail.com
                </a>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                <a href="tel:+919392002354" className="text-sm text-gray-600 hover:text-indigo-600" data-testid="contact-phone">
                  +91 9392002354
                </a>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <Linkedin className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">LinkedIn</h4>
                <a href="https://www.linkedin.com/in/sainandini" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-indigo-600" data-testid="contact-linkedin">
                  Connect with me
                </a>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <Github className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">GitHub</h4>
                <a href="https://github.com/pandhini13" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-indigo-600" data-testid="contact-github">
                  View my code
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <img
              src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4"
              alt="Emergent"
              className="w-8 h-8 rounded"
            />
            <p className="text-gray-400">
              Made with <a href="https://app.emergent.sh/?utm_source=emergent-badge" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300">Emergent</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
