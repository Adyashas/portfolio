export default function BackgroundStory() {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 bg-[#050906] overflow-hidden pointer-events-none">
      
      {/* Moonlight atmospheric glow in top left and bottom right */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(circle_at_center,_rgba(12,35,25,0.4)_0%,_rgba(0,0,0,0)_70%)] blur-[100px] opacity-80" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-[radial-gradient(circle_at_center,_rgba(8,28,20,0.5)_0%,_rgba(0,0,0,0)_70%)] blur-[120px] opacity-80" />
      
      {/* Deep shadow / Vignette around the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0)_0%,_rgba(0,0,0,0.95)_100%)] z-10" />
    </div>
  );
}
