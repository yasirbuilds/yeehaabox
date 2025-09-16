import {useEffect, useRef, useState} from 'react';
import {Image} from '@shopify/hydrogen';
// @ts-ignore
import EmblaCarousel from 'embla-carousel';
import {VIDEO_SECTION} from 'utils/data/videoSection';
import {VideoModal} from '../VideoModal';

const VideoSection = () => {
  const emblaRef = useRef<HTMLDivElement>(null);
  const [embla, setEmbla] = useState<any>(null);
  const [modalState, setModalState] = useState({
    isOpen: false,
    videoUrl: '',
  });

  useEffect(() => {
    if (emblaRef.current) {
      const emblaApi = EmblaCarousel(emblaRef.current, {
        loop: false,
        dragFree: true,
        containScroll: 'trimSnaps',
      });
      setEmbla(emblaApi);
      emblaApi.on('select', () => {
        // Optional: handle slide change if needed
      });

      return () => emblaApi.destroy();
    }
  }, []);

  const openModal = (videoUrl: string) => {
    setModalState({
      isOpen: true,
      videoUrl,
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      videoUrl: '',
    });
  };

  return (
    <section className="py-12 px-4 md:px-12 overflow-hidden">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex gap-6">
          {VIDEO_SECTION.videos.map((video) => (
            <div
              key={video.id}
              className="embla__slide flex-shrink-0 w-full"
            >
              <div className="group">
                <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-video mb-4">
                  <Image
                    src={video.thumbnail}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    width={400}
                    height={225}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      src="/image/play.png"
                      alt=""
                      className="w-24 h-24 cursor-pointer"
                      width={100}
                      height={100}
                      onClick={() => openModal(video.videoUrl)}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <VideoModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        videoUrl={modalState.videoUrl}
      />
    </section>
  );
};

export default VideoSection;
