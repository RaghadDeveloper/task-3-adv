import { useEffect, useState } from "react";
import { galleryHeader } from "../../data/headers";
import { galleryFilters, roomsGallery } from "../../data/roomsGallery";
import FiltersContainer from "../FiltersContainer/FiltersContainer";
import RoomGallery from "../RoomGallery/RoomGallery";
import SectionHeader from "../SectionHeader/SectionHeader";
import styles from "./Gallery.module.css";

const Gallery = () => {
  const [roomName, setRoomName] = useState("All");
  const [rooms, setRooms] = useState(roomsGallery);

  useEffect(() => {
    if (roomName === "All") setRooms(roomsGallery);
    else setRooms(roomsGallery.filter((room) => room.title === roomName));
  }, [roomName]);

  return (
    <section className={styles.gallery}>
      <SectionHeader headerInfo={galleryHeader} />

      <FiltersContainer
        items={galleryFilters}
        setFilter={setRoomName}
        active={roomName}
      />

      <div className={styles.container}>
        {rooms?.map((room, index) => (
          <RoomGallery key={index} room={room} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
