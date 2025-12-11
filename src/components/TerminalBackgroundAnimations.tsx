const TerminalBackgroundAnimations = () => {
  return (
    <div className="terminal-bg-animations">
      {/* UFOs */}
      <div 
        className="ufo-element"
        style={{
          top: '8%',
          left: '3%',
          animationDelay: '0s',
          animationDuration: '5s',
        }}
      />
      <div 
        className="ufo-element"
        style={{
          top: '25%',
          right: '5%',
          animationDelay: '1.5s',
          animationDuration: '6s',
        }}
      />
      <div 
        className="ufo-element"
        style={{
          top: '55%',
          left: '8%',
          animationDelay: '3s',
          animationDuration: '5.5s',
        }}
      />
      <div 
        className="ufo-element"
        style={{
          top: '75%',
          right: '3%',
          animationDelay: '2s',
          animationDuration: '4.5s',
        }}
      />
      <div 
        className="ufo-element"
        style={{
          top: '40%',
          left: '2%',
          animationDelay: '4s',
          animationDuration: '5.8s',
        }}
      />

      {/* Digital Snakes */}
      <div 
        className="digital-snake"
        style={{
          top: '12%',
          animationDelay: '0s',
          animationDuration: '10s',
        }}
      />
      <div 
        className="digital-snake"
        style={{
          top: '38%',
          animationDelay: '3s',
          animationDuration: '12s',
        }}
      />
      <div 
        className="digital-snake"
        style={{
          top: '65%',
          animationDelay: '6s',
          animationDuration: '9s',
        }}
      />
      <div 
        className="digital-snake"
        style={{
          top: '88%',
          animationDelay: '4.5s',
          animationDuration: '11s',
        }}
      />

      {/* Guns/Action Elements */}
      <div 
        className="gun-element"
        style={{
          top: '18%',
          left: '1%',
          transform: 'rotate(15deg)',
          animationDelay: '0s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '45%',
          right: '1%',
          transform: 'rotate(-15deg) scaleX(-1)',
          animationDelay: '1s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '68%',
          left: '2%',
          transform: 'rotate(-10deg)',
          animationDelay: '2.5s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '22%',
          right: '2%',
          transform: 'rotate(20deg) scaleX(-1)',
          animationDelay: '1.5s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '52%',
          left: '0.5%',
          transform: 'rotate(5deg)',
          animationDelay: '3s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '82%',
          right: '0.5%',
          transform: 'rotate(-25deg) scaleX(-1)',
          animationDelay: '2s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '35%',
          left: '1.5%',
          transform: 'rotate(12deg)',
          animationDelay: '4s',
        }}
      />
      <div 
        className="gun-element"
        style={{
          top: '58%',
          right: '1.5%',
          transform: 'rotate(-18deg) scaleX(-1)',
          animationDelay: '3.5s',
        }}
      />
    </div>
  );
};

export default TerminalBackgroundAnimations;

