"use client";
import Image from "next/image";
import ClickSpark from "../src/Animations/ClickSpark/ClickSpark";
import { useEffect, useState } from "react";
import Iridescence from "../src/Backgrounds/Iridescence/Iridescence";
import LightRays from "../src/Backgrounds/LightRays/LightRays";
import Dock from "../src/Components/Dock/Dock";
import GooeyNav from "../src/Components/GooeyNav/GooeyNav";
import { Ship, Sailboat, Binoculars, Shrimp, Anchor, Waves, Fish, Compass, MapPin, Mail, Github, Linkedin, MessageCircleMore, ExternalLink, FileText, Play } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import FloatingBubbles from "../src/Animations/FloatingBubbles/FloatingBubbles";

// Deterministic skill level generator based on skill name
const getSkillLevel = (skillName: string) => {
  const hash = skillName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return 85 + (hash % 15); // Returns a value between 85-99
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('about');
  const [backgroundOpacity, setBackgroundOpacity] = useState(1);
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Make the image disappear much earlier - after scrolling 2 viewport heights
      const fadeDistance = windowHeight * 0.3;
      
      // Calculate opacity based on scroll position
      // Start at 1 (fully visible) and go to 0 (invisible) after scrolling 2 viewport heights
      const opacity = Math.max(0, 1 - (scrollY / fadeDistance));
      setBackgroundOpacity(opacity);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans min-h-screen overflow-x-hidden relative">
      {/* Ocean Background with ocean1.jpg */}
      <div className="fixed inset-0 z-0">
        {/* Oceanlight image at the top */}
        <div className="absolute inset-0">
          <Image
            src="/ocean1.jpg"
            alt="Ocean light background"
            fill
            className="object-cover object-top transition-opacity duration-300"
            style={{ opacity: backgroundOpacity }}
            priority
          />
        </div>
        
        {/* Gradient overlay that fades from light at top to dark at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/40 to-blue-950/90"></div>
        
        {/* Additional overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-blue-900/40 to-blue-950/80"></div>
      </div>

      {/* Floating Bubbles Animation */}
      <FloatingBubbles count={5} />

      {/* Navigation Dock */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
        <Dock items={[
          {
            icon: <Anchor size={24} className="text-white" />,
            label: "About",
            onClick: () => scrollToSection('about'),
          },
          {
            icon: <Binoculars size={24} className="text-white" />,
            label: "Projects",
            onClick: () => scrollToSection('projects'),
          },
          {
            icon: <Compass size={24} className="text-white" />,
            label: "Skills",
            onClick: () => scrollToSection('skills'),
          },
          {
            icon: <MessageCircleMore size={24} className="text-white" />,
            label: "Contact",
            onClick: () => scrollToSection('contact'),
          },
        ]} />
      </div>

      {/* About Section - Ocean Surface */}
      <section id="about" className="relative z-10 min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-transparent via-blue-800/30 to-blue-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-8xl mb-4 animate-float">🌊</div>
            <h1 className="text-6xl md:text-8xl font-bold mb-4 ocean-gradient">
              Helena Fu
            </h1>
            <p className="text-xl md:text-2xl text-cyan-200 mb-8 max-w-2xl mx-auto">
              Diving deep into the digital ocean, exploring AI and human interaction
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold text-cyan-300 mb-4">Navigating the Digital Seas</h3>
              <p className="text-lg text-blue-100 leading-relaxed">
                Hi! I'm Helena Fu, a junior studying Computer Science and Math at Tufts University. 
                I am dedicated to exploring the intersection of AI and humans—researching Human-Robot Interaction, 
                applying machine learning to oceanography and finance, and more.
              </p>
              <p className="text-lg text-blue-100 leading-relaxed">
                I've also been figure skating for 13 years and love reading about marine biology.
              </p>
              <div className="flex space-x-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-300">6+</div>
                  <div className="text-blue-200">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-300">3+</div>
                  <div className="text-blue-200">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-300">2</div>
                  <div className="text-blue-200">Awards Won</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {/* Portrait Card - Ship Window */}
              
                  <div className="relative">
                    {/* Window frame using window.png */}
                    <div className="relative mx-auto w-80 h-80">
                      <Image
                        src="/window.png"
                        alt="Window frame"
                        width={320}
                        height={320}
                        className="w-full h-full object-contain"
                      />
                      
                      {/* Portrait image positioned inside the window */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-64 h-64 rounded-full overflow-hidden">
                          <Image
                            src="/Helena_Fu_Portrait.png"
                            alt="Helena Fu Portrait"
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-full"></div>
                          </div>
                      </div>
                    </div>
                  </div>
                  
 
              
              {/* Skills Grid */}
              <Card className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-sm border-cyan-300/30">
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="bg-blue-900/50 border-cyan-300/30">
                      <CardContent className="text-center p-4">
                        <div className="text-3xl mb-2">🤖</div>
                        <h4 className="text-white font-semibold">AI & ML</h4>
                      </CardContent>
                    </Card>
                    <Card className="bg-blue-900/50 border-cyan-300/30">
                      <CardContent className="text-center p-4">
                        <div className="text-3xl mb-2">🎮</div>
                        <h4 className="text-white font-semibold">Game Design</h4>
                      </CardContent>
                    </Card>
                    <Card className="bg-blue-900/50 border-cyan-300/30">
                      <CardContent className="text-center p-4">
                        <div className="text-3xl mb-2">🔬</div>
                        <h4 className="text-white font-semibold">Research</h4>
                      </CardContent>
                    </Card>
                    <Card className="bg-blue-900/50 border-cyan-300/30">
                      <CardContent className="text-center p-4">
                        <div className="text-3xl mb-2">⚙️</div>
                        <h4 className="text-white font-semibold">Robotics</h4>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Deep Ocean */}
      <section id="projects" className="relative z-10 py-20 px-4 bg-gradient-to-b from-blue-900/50 via-blue-950/70 to-slate-900/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Ocean Discoveries</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "DSCVR.AI",
                description: "2025 Cornell AI Hackathon Winner. AI-powered, hyper-personalized writing environment—streamlining tedious writing and allowing researchers to focus on innovative ideas.",
                tech: ["Next.JS", "OpenAI", "AWS"],
                image: "🤖",
                demo: "https://www.youtube.com/watch?v=lpdmStPyQhA",
                github: "https://github.com/armaangupta06/NYCHackathon"
              },
              {
                title: "Machine Learning Trading Algorithm",
                description: "Building reliable, competitive trading indicators with transformer models, reinforcement learning, markov models, etc.",
                tech: ["Python", "TradingView"],
                image: "📈",
                demo: "sentiment_trading.pdf",
                github: "https://colab.research.google.com/drive/11DPbLb2yr_ltjE2ypoRiUySSmfBqmnxe?usp=sharing"
              },
              {
                title: "AI for Mitigating Harmful Algae Blooms",
                description: "Complex, hierarchical machine learning models predicting hydrographic measurements and harmful algae bloom risk.",
                tech: ["Python", "Scikit-Learn", "Keras"],
                image: "🌊",
                demo: "https://www.canva.com/design/DAGWM03UrTA/2CoYDowgkvXNyb6rkjyZuA/view?utm_content=DAGWM03UrTA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h015857a6de",
                github: "https://github.com/helena-f/BioInterphase-Team15"
              },
              {
                title: "Game Design",
                description: "Designing, programming, and making art for creative and unique games.",
                tech: ["C#", "Unity", "Procreate", "Blender"],
                image: "🎮",
                demo: "https://lock-and-key.itch.io/lock-and-key",
                github: "https://github.com/jmill-16/LockAndKey"
              },
              {
                title: "Human-Robot Interaction",
                description: "Evaluating cognitive load using pupillometry in shared mental models.",
                tech: ["Python", "ROS", "ActionScript", "C#"],
                image: "🤖",
                demo: "https://docs.google.com/document/d/1SVRsr39JB15hEyKpP31pHFw5KczTBzMI/edit?usp=sharing&ouid=116127517779203371950&rtpof=true&sd=true",
                github: null
              },
              {
                title: "Effective GDP Spending for Improved Public Health",
                description: "Second place prize at NSDC DataMania 2024; Neural networks informing change in life expectancy based on government investment in key sectors.",
                tech: ["Python", "Keras", "Scikit-Learn"],
                image: "📊",
                demo: "https://docs.google.com/presentation/d/1c2yRWstzW_8qlZ0hVjQVvCsDpZTBs5U0j3RVR0HlT2I/edit?usp=sharing",
                github: "https://colab.research.google.com/drive/1-wk3hvrDhAXaecgfN9YwyE08XF5XSTom?usp=sharing"
              }
            ].map((project, index) => (
              <Card key={index} className="group bg-gradient-to-br from-blue-900/50 to-cyan-900/50 backdrop-blur-sm border-cyan-300/30 hover:border-cyan-300/60 transition-all duration-300 transform hover:scale-105 hover-lift">
                <CardHeader>
                  <div className="text-4xl mb-4 animate-float">{project.image}</div>
                  <CardTitle className="text-xl font-semibold text-white">{project.title}</CardTitle>
                  <CardDescription className="text-blue-200 leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="bg-cyan-600/30 text-cyan-300 hover:bg-cyan-600/40">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.demo && (
                      <Button variant="outline" size="sm" className="bg-blue-900/50 border-cyan-300/30 hover:bg-blue-800/50">
                        <Play size={16} className="mr-2" />
                        Demo
                      </Button>
                    )}
                    {project.github && (
                      <Button variant="outline" size="sm" className="bg-blue-900/50 border-cyan-300/30 hover:bg-blue-800/50">
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section - Deep Ocean */}
      <section id="skills" className="relative z-10 py-20 px-4 bg-gradient-to-b from-slate-900/80 via-slate-950/70 to-gray-900/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Navigation Tools</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { category: "Frontend", skills: ["Next.JS", "React.js", "HTML", "JavaScript", "CSS"] },
              { category: "Backend", skills: ["Python", "C", "C++", "C#", "Java"] },
              { category: "AI & ML", skills: ["OpenAI", "RAG", "Scikit-Learn", "Keras", "TensorFlow"] },
              { category: "Tools", skills: ["Unity", "ROS", "OnShape", "DIARC", "ActionScript"] }
            ].map((category, index) => (
              <Card key={index} className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-sm border-cyan-300/30 hover:animate-glow">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-cyan-300">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="flex items-center justify-between">
                        <span className="text-blue-200">{skill}</span>
                        <div className="w-24 h-2 bg-blue-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                            style={{ width: `${getSkillLevel(skill)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Abyssal Zone */}
      <section id="contact" className="relative z-10 py-20 px-4 bg-gradient-to-b from-gray-900/80 via-slate-900/90 to-black/95">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Send a Message in a Bottle</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold text-cyan-300 mb-4">Let's Set Sail Together</h3>
              <p className="text-lg text-blue-100 leading-relaxed">
                Ready to embark on a new adventure? Whether you have a project that needs to navigate 
                through complex challenges or just want to discuss the latest in technology, I'm always 
                excited to connect with fellow explorers.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail size={24} className="text-cyan-300" />
                  <span className="text-blue-200">helena.fu@tufts.edu</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin size={24} className="text-cyan-300" />
                  <span className="text-blue-200">Tufts University, Medford, MA</span>
                </div>
              </div>
              <div className="flex space-x-4 pt-4">
                <Button variant="outline" size="icon" className="bg-blue-900/50 border-cyan-300/30 hover:bg-blue-800/50">
                  <Github size={24} className="text-cyan-300" />
                </Button>
                <Button variant="outline" size="icon" className="bg-blue-900/50 border-cyan-300/30 hover:bg-blue-800/50">
                  <Linkedin size={24} className="text-cyan-300" />
                </Button>
                <Button variant="outline" className="bg-blue-900/50 border-cyan-300/30 hover:bg-blue-800/50">
                  <FileText size={16} className="mr-2" />
                  Resume
                </Button>
              </div>
            </div>
            <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-sm border-cyan-300/30">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-cyan-300 font-semibold">Name</Label>
                    <Input 
                      id="name"
                      type="text" 
                      className="bg-blue-900/50 border-cyan-300/30 text-white placeholder-blue-300 focus:border-cyan-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-cyan-300 font-semibold">Email</Label>
                    <Input 
                      id="email"
                      type="email" 
                      className="bg-blue-900/50 border-cyan-300/30 text-white placeholder-blue-300 focus:border-cyan-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-cyan-300 font-semibold">Message</Label>
                    <Textarea 
                      id="message"
                      rows={4}
                      className="bg-blue-900/50 border-cyan-300/30 text-white placeholder-blue-300 focus:border-cyan-300"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-cyan-300/30 bg-black/90">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-200">
            © 2024 Helena Fu. Navigating the digital seas with passion and purpose.
          </p>
        </div>
      </footer>
    </div>
  );
}
