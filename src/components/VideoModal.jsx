import { FaTimes } from 'react-icons/fa';

const VideoModal = ({ url, onClose }) => {
  if (!url) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 animate-fade-in">
      <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white hover:text-accent z-10 bg-black/50 rounded-full p-2"
        >
          <FaTimes size={24} />
        </button>
        <iframe 
          src={`${url}?autoplay=1`} 
          title="Video Player"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};
export default VideoModal;