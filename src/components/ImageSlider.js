import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ImageSlider = () => {
    const slides = [
        {
          src: "../images/slide-img-3.jpg",
          title: "Breaking Barriers Through Education",
          description: "Join us in our mission to provide quality education to children in underserved communities",
          align: "left"
        },
        {
          src: "../images/slide-img-2.png",
          title: "Empowering Children, Building Futures",
          description: "NGO Registered Under the Indian Society Act, 1860",
          align: "right"
        }
      ];

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={0}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      loop={true}
      className="image-slider"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <img src={slide.src} alt={`Slide ${index + 1}`} className="slider-image" />
          <div className={`slider-text ${slide.align}`}>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ImageSlider;
