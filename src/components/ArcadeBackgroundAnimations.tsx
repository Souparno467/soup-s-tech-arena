const ArcadeBackgroundAnimations = () => {
  return (
    <div className="section-bg-animations">
      {/* Man Walking Reverse Shooting - Left Side */}
      <div 
        className="man-walking-reverse"
        style={{
          bottom: '20%',
          left: '3%',
        }}
      >
        <div className="man-walking-reverse-body" />
        <div className="man-walking-reverse-head" />
        <div className="man-walking-reverse-arm" />
        <div className="man-walking-reverse-gun" />
        <div className="man-walking-reverse-leg-left" />
        <div className="man-walking-reverse-leg-right" />
      </div>

      {/* Man Walking Reverse Shooting - Right Side */}
      <div 
        className="man-walking-reverse"
        style={{
          bottom: '30%',
          right: '3%',
          animation: 'man-walk-reverse-flipped 1.5s ease-in-out infinite',
        }}
      >
        <div className="man-walking-reverse-body" />
        <div className="man-walking-reverse-head" />
        <div className="man-walking-reverse-arm" />
        <div className="man-walking-reverse-gun" />
        <div className="man-walking-reverse-leg-left" />
        <div className="man-walking-reverse-leg-right" />
      </div>

      {/* Man Walking Reverse Shooting - Top Left */}
      <div 
        className="man-walking-reverse"
        style={{
          bottom: '60%',
          left: '5%',
          animationDelay: '0.5s',
        }}
      >
        <div className="man-walking-reverse-body" />
        <div className="man-walking-reverse-head" />
        <div className="man-walking-reverse-arm" />
        <div className="man-walking-reverse-gun" />
        <div className="man-walking-reverse-leg-left" />
        <div className="man-walking-reverse-leg-right" />
      </div>

      {/* Man Walking Reverse Shooting - Top Right */}
      <div 
        className="man-walking-reverse"
        style={{
          bottom: '70%',
          right: '5%',
          animation: 'man-walk-reverse-flipped 1.5s ease-in-out infinite',
          animationDelay: '1s',
        }}
      >
        <div className="man-walking-reverse-body" />
        <div className="man-walking-reverse-head" />
        <div className="man-walking-reverse-arm" />
        <div className="man-walking-reverse-gun" />
        <div className="man-walking-reverse-leg-left" />
        <div className="man-walking-reverse-leg-right" />
      </div>

      {/* Man Walking Reverse Shooting - Bottom Left */}
      <div 
        className="man-walking-reverse"
        style={{
          bottom: '10%',
          left: '2%',
          animationDelay: '0.75s',
        }}
      >
        <div className="man-walking-reverse-body" />
        <div className="man-walking-reverse-head" />
        <div className="man-walking-reverse-arm" />
        <div className="man-walking-reverse-gun" />
        <div className="man-walking-reverse-leg-left" />
        <div className="man-walking-reverse-leg-right" />
      </div>

      {/* Man Walking Reverse Shooting - Bottom Right */}
      <div 
        className="man-walking-reverse"
        style={{
          bottom: '5%',
          right: '2%',
          animation: 'man-walk-reverse-flipped 1.5s ease-in-out infinite',
          animationDelay: '1.25s',
        }}
      >
        <div className="man-walking-reverse-body" />
        <div className="man-walking-reverse-head" />
        <div className="man-walking-reverse-arm" />
        <div className="man-walking-reverse-gun" />
        <div className="man-walking-reverse-leg-left" />
        <div className="man-walking-reverse-leg-right" />
      </div>
    </div>
  );
};

export default ArcadeBackgroundAnimations;

