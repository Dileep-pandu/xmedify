import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Specialists() {
  return (
    <div className="section container">
      <h2>Our Medical Specialists</h2>

      <Swiper spaceBetween={20} slidesPerView={3}>
        {[1,2,3,4,5].map((n)=>(
          <SwiperSlide key={n}>
            <div style={{
              background:"white",
              padding:"20px",
              borderRadius:"10px",
              textAlign:"center"
            }}>
              <h3>Doctor {n}</h3>
              <p>Specialist</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
