import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import axios from 'axios';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Swiper modules
import { Pagination, Navigation } from 'swiper/modules';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gallery states
  const [isOpen, setIsOpen] = useState(false);
  const [allImages, setAllImages] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const API_URL = 'https://to-dos-api.softclub.tj/api/to-dos';
  const IMAGE_BASE = 'https://to-dos-api.softclub.tj/images/';

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    try {
      const { data } = await axios.get(API_URL);

      const todoData = data.data || [];
      setTodos(todoData);

      const imagesList = [];

      todoData.forEach((todo) => {
        todo.images.forEach((img) => {
          imagesList.push({
            id: img.id,
            url: `${IMAGE_BASE}${img.imageName}`,
            name: todo.name,
          });
        });
      });

      setAllImages(imagesList);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  // Open Gallery
  const openGallery = (imgId) => {
    const index = allImages.findIndex((image) => image.id === imgId);
    setActiveIndex(index);
    setIsOpen(true);
  };

  // Delete Image
  const deleteImage = async (id) => {
    if (!window.confirm('Delete this image?')) return;

    try {
      await axios.delete(
        `https://to-dos-api.softclub.tj/api/to-dos/images/${id}`
      );

      setTodos((prev) =>
        prev.map((todo) => ({
          ...todo,
          images: todo.images.filter((img) => img.id !== id),
        }))
      );

      setAllImages((prev) => prev.filter((img) => img.id !== id));
    } catch (error) {
      console.error(error);
      alert('Delete Error');
    }
  };

  if (loading) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '50px',
          fontSize: '24px',
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          marginBottom: '20px',
        }}
      >
        Image Gallery
      </h2>

      {/* Main Slider */}
      <Swiper
        slidesPerView={'auto'}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        style={{
          paddingBottom: '40px',
        }}
      >
        {todos.map((todo) =>
          todo.images.map((img) => (
            <SwiperSlide
              key={img.id}
              style={{
                width: 'auto',
              }}
            >
              <div
                style={{
                  position: 'relative',
                }}
              >
                <img
                  src={`${IMAGE_BASE}${img.imageName}`}
                  alt={todo.name}
                  onClick={() => openGallery(img.id)}
                  style={{
                    width: '250px',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                    display: 'block',
                    cursor: 'pointer',
                  }}
                />

                <button
                  onClick={() => deleteImage(img.id)}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    width: '40px',
                    height: '40px',
                    border: 'none',
                    borderRadius: '50%',
                    background: 'red',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold',
                  }}
                >
                  🗑
                </button>
              </div>
            </SwiperSlide>
          ))
        )}
      </Swiper>

      {/* Gallery Modal */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.9)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <button
            onClick={() => setIsOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '30px',
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '40px',
              cursor: 'pointer',
              zIndex: 10000,
            }}
          >
            ×
          </button>

          <div
            style={{
              width: '80%',
              height: '80%',
            }}
          >
            <Swiper
              initialSlide={activeIndex}
              navigation={true}
              pagination={{
                type: 'fraction',
              }}
              modules={[Navigation, Pagination]}
              style={{
                width: '100%',
                height: '100%',
              }}
            >
              {allImages.map((image) => (
                <SwiperSlide
                  key={image.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={image.url}
                    alt={image.name}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
}