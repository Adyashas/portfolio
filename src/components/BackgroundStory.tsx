export default function BackgroundStory() {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 bg-[#12100e] overflow-hidden pointer-events-none">
      {/* 
        A dark, warm retro background.
        We'll use CSS classes defined in index.css for the pixel grid and dithering.
      */}
      <div className="absolute inset-0 pixel-grid opacity-20" />
      <div className="absolute inset-0 dither-noise mix-blend-overlay opacity-40" />
      
      {/* Subtle vignette/dark edges to focus center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0)_0%,_rgba(0,0,0,0.8)_100%)] z-10" />
    </div>
  );
}
