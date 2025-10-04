import { galleryHeader } from "../../data/headers";
import { roomsGallery } from "../../data/roomsGallery";
import RoomGallery from "../RoomGallery/RoomGallery";
import SectionHeader from "../SectionHeader/SectionHeader";
import styles from "./Gallery.module.css";

const Gallery = () => {
  return (
    <section className={styles.gallery}>
      <SectionHeader headerInfo={galleryHeader} />

      <div className={styles.container}>
        {roomsGallery.map((room, index) => (
          <RoomGallery key={index} room={room} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
