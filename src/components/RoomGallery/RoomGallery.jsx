import { useEffect, useState } from "react";
import SliderButton from "../SliderButton/SliderButton";
import styles from "./RoomGallery.module.css";

const RoomGallery = ({ room }) => {
  const { images, title, description } = room;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imagesToShow, setImagesToShow] = useState(1);
  const totalImages = images.length;

  const handleNext = () => {
    if (currentIndex < totalImages - imagesToShow)
      setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prevIndex) => prevIndex - 1);
  };

  useEffect(() => {
    const updateCardsToShow = () => {
      let newCardsToShow = 1;

      if (window.innerWidth < 700) {
        newCardsToShow = 1;
      } else if (window.innerWidth < 992) {
        newCardsToShow = 2;
      } else if (window.innerWidth < 1300) {
        newCardsToShow = 3;
      } else {
        newCardsToShow = 4;
      }

      setImagesToShow((prevCardsToShow) => {
        if (prevCardsToShow !== newCardsToShow) {
          const maxStartIndex = totalImages - newCardsToShow;
          setCurrentIndex((prevIndex) =>
            Math.min(prevIndex, maxStartIndex >= 0 ? maxStartIndex : 0)
          );
        }
        return newCardsToShow;
      });
    };

    updateCardsToShow();

    window.addEventListener("resize", updateCardsToShow);

    return () => {
      window.removeEventListener("resize", updateCardsToShow);
    };
  }, [totalImages]);

  if (totalImages <= imagesToShow) {
    return (
      <div className={styles.roomGallery}>
        <div className={styles.imagesContainer}>
          {images?.map((img, index) => (
            <img key={index} src={img} />
          ))}
        </div>
        <div className={styles.head}>
          <h4>{title}</h4>
        </div>
        <p>{description}</p>
      </div>
    );
  }

  return (
    <div className={styles.roomGallery}>
      <div className={styles.imagesContainer}>
        {images
          ?.slice(currentIndex, currentIndex + imagesToShow)
          .map((img, index) => (
            <img key={index} src={img} />
          ))}
      </div>
      <div className={styles.head}>
        <h4>{title}</h4>

        <div>
          <SliderButton
            direction="prev"
            onClick={handlePrev}
            mobile
            disabled={currentIndex === 0}
          />
          <SliderButton
            direction="next"
            onClick={handleNext}
            mobile
            disabled={currentIndex === totalImages - imagesToShow}
          />
        </div>
      </div>
      <p>{description}</p>
    </div>
  );
};

export default RoomGallery;
