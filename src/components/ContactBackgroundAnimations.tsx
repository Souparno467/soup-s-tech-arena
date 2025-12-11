const ContactBackgroundAnimations = () => {
  return (
    <div className="section-bg-animations">
      {/* Man Shooting - Left Side */}
      <div 
        className="man-shooting"
        style={{
          bottom: '15%',
          left: '5%',
        }}
      >
        <div className="man-shooting-body" />
        <div className="man-shooting-head" />
        <div className="man-shooting-arm" />
        <div className="man-shooting-gun" />
      </div>

      {/* Man Shooting - Right Side */}
      <div 
        className="man-shooting"
        style={{
          bottom: '25%',
          right: '5%',
          transform: 'scaleX(-1)',
        }}
      >
        <div className="man-shooting-body" />
        <div className="man-shooting-head" />
        <div className="man-shooting-arm" />
        <div className="man-shooting-gun" />
      </div>

      {/* Man Shooting - Center Left */}
      <div 
        className="man-shooting"
        style={{
          bottom: '45%',
          left: '8%',
        }}
      >
        <div className="man-shooting-body" />
        <div className="man-shooting-head" />
        <div className="man-shooting-arm" />
        <div className="man-shooting-gun" />
      </div>

      {/* Man Shooting - Center Right */}
      <div 
        className="man-shooting"
        style={{
          bottom: '55%',
          right: '8%',
          transform: 'scaleX(-1)',
        }}
      >
        <div className="man-shooting-body" />
        <div className="man-shooting-head" />
        <div className="man-shooting-arm" />
        <div className="man-shooting-gun" />
      </div>
    </div>
  );
};

export default ContactBackgroundAnimations;

