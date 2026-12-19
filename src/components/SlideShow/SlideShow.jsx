import MovieCard from "../MovieCard/MovieCard";
import styles from "./SlideShow.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";
import "swiper/css";

const SlideShow = ({ title, movies }) => {
  const swiperRef = useRef(null);

  return (
    <div>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.Row}>
        <button
          className={styles.navPrev}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          &#8249;
        </button>
        <button
          className={styles.navNext}
          onClick={() => swiperRef.current?.slideNext()}
        >
          &#8250;
        </button>
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={10}
          slidesPerView={5.8}
          loop={true}
          breakpoints={{
            0:    { slidesPerView: 2.2, spaceBetween: 8 },
            480:  { slidesPerView: 3.2, spaceBetween: 8 },
            768:  { slidesPerView: 4.2, spaceBetween: 10 },
            1024: { slidesPerView: 5.8, spaceBetween: 10 },
          }}
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SlideShow;
