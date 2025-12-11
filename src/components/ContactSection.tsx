import CyberButton from './CyberButton';
import DialogueBox from './DialogueBox';
import TypingText from './TypingText';
import TypingG from './TypingG';
import { Mail, Github, Linkedin, Twitter, MapPin, Terminal } from 'lucide-react';
import ContactBackgroundAnimations from './ContactBackgroundAnimations';

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/Souparno467', username: '@Souparno467' },
  { 
    icon: Linkedin, 
    label: 'LinkedIn', 
    href: 'https://www.linkedin.com/in/souparno-goswami-36774728a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', 
    username: '/in/souparno-goswami' 
  },
  { icon: Mail, label: 'Email', href: 'mailto:gsouparno@gmail.com', username: 'gsouparno@gmail.com' },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden section-with-neon-border">
      <div className="neon-dotted-top-border" />
      <ContactBackgroundAnimations />
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <h2 className="font-orbitron text-3xl md:text-4xl text-primary neon-glow neon-blue-border-wrapper relative inline-block">
            <div className="neon-blue-border-top-left" />
            <div className="neon-blue-border-top-right" />
            <div className="neon-blue-border-bottom-left" />
            <div className="neon-blue-border-bottom-right" />
            CONTACT
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Dialogue */}
          <DialogueBox speaker="INCOMING_TRANSMISSION" className="mb-12">
            <div className="space-y-4">
              <p className="text-primary font-mono">
                <TypingText 
                  text="[ CONNECTION ESTABLISHED ]"
                  speed={50}
                />
              </p>
              <p className="text-muted-foreground">
                Ready to collaborate on your next project? Need a developer who treats code like an art form? 
                Initialize communication protocol below.
              </p>
            </div>
          </DialogueBox>

          {/* Contact Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Location Card */}
            <div className="bg-card/40 border border-primary/20 p-6 cyber-border hover:box-glow transition-all">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-accent" />
                <span className="font-orbitron text-lg">LOCATION</span>
              </div>
              <p className="text-muted-foreground font-mono text-sm">
                Kolkata, India<br />
                <span className="text-xs text-primary">[ Remote Ready ]</span>
              </p>
            </div>

            {/* Availability Card */}
            <div className="bg-card/40 border border-primary/20 p-6 cyber-border hover:box-glow transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Terminal className="text-primary" />
                <span className="font-orbitron text-lg">STATUS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-muted-foreground font-mono text-sm">
                  Open for opportunities
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-12">
            <div className="text-xs font-mono text-muted-foreground mb-4 text-center">
              COMMUNICATION_CHANNELS
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-card/40 border border-primary/20 p-4 hover:border-primary/60 hover:box-glow transition-all text-center"
                >
                  <social.icon className="w-6 h-6 mx-auto mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                  <div className="font-mono text-xs text-primary">{social.label}</div>
                  <div className="font-mono text-xs text-muted-foreground truncate">
                    {social.username}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <CyberButton variant="primary" href="mailto:gsouparno@gmail.com">
              <Mail size={18} />
              INITIATE CONTACT<TypingG />
            </CyberButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
