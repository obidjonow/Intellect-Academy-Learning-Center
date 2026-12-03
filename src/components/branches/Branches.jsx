import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useLang } from "../../i18n/useLang";
import "leaflet/dist/leaflet.css";
import "./Branches.css";
import massiv from "../../assets/photo_2026-03-23_16-54-02.jpg";
import honabot from "../../assets/photo_2026-03-23_16-54-03.jpg";
import xonBuilding from "../../assets/buildings/xonobod-branch.jpg";
import qoyBuilding from "../../assets/buildings/qoyliq-branch.jpg";

// Custom marker icons
const branchIcon1 = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35],
});

const branchIcon2 = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35],
});

// Branches coordinates
const branches = [
  { key: "br.m1", lat: 41.2443, lng: 69.2876, icon: branchIcon1 },
  { key: "br.m2", lat: 41.2391, lng: 69.2753, icon: branchIcon2 },
];

// Filial kartalari (manzillar)
const BRANCH_CARDS = [
  { img: xonBuilding, name: "br.xon", addr: "br.xon.a", q: "Intellect Academy Xonobod 68-poliklinika Toshkent" },
  { img: qoyBuilding, name: "br.qoy", addr: "br.qoy.a", q: "Intellect Academy Qo‘yliq 6-kvartal Toshkent" },
];

// Center map on load
const AnimateMap = () => {
  const map = useMap();
  map.setView([41.2417, 69.2815], 14);
  return null;
};

const Branches = () => {
  const { t } = useLang();
  return (
    <section className="branches-map-section" id="branches">
      <h2 className="branches-map-title">
        {t("br.h1")} <span>{t("br.h2")}</span>
      </h2>

      <div className="branches-container">
        {/* Left block: Map */}
        <div className="branches-map">
          <MapContainer
            center={[41.2417, 69.2815]}
            zoom={15}
            scrollWheelZoom={true}
            style={{ height: "500px", width: "100%", borderRadius: "15px" }}
          >
            <AnimateMap />
            <TileLayer
              url="https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            {branches.map((branch, idx) => (
              <Marker key={idx} position={[branch.lat, branch.lng]} icon={branch.icon}>
                <Popup>
                  <div className="popup-content">
                    <h3>{t(branch.key)}</h3>
                    <p><FaPhoneAlt /> +998 33 307 00 77</p>
                    <p><FaMapMarkerAlt /> {t("br.city")}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Right block: Images */}
        <div className="branches-images">
          <img src={massiv} alt={t("br.m1")} className="branch-image" />
          <img src={honabot} alt={t("br.m2")} className="branch-image" />
        </div>
      </div>

      <div className="container branch-cards">
        {BRANCH_CARDS.map((b) => (
          <article className="branch-card" key={b.name}>
            <img src={b.img} alt={t(b.name)} loading="lazy" />
            <div className="branch-card-body">
              <h3>{t(b.name)}</h3>
              <p><FaMapMarkerAlt /> {t(b.addr)}</p>
              <p><FaPhoneAlt /> +998 33 307 00 77</p>
              <div className="branch-card-actions">
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.q)}`} target="_blank" rel="noopener noreferrer">{t("br.map")}</a>
                <a href="tel:+998333070077" className="alt">{t("br.call")}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Branches;