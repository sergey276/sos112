import { LoaderCircle, MapPin, MapPinOff } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

// Obrázok mapy je v priečinku public/, aby sa dal vymeniť bez zásahu do kódu.
const MAP_IMAGE_URL = `${import.meta.env.BASE_URL}map.png`;

const PIN_ICONS = {
  loading: LoaderCircle,
  success: MapPin,
  error: MapPinOff,
};

export default function LocationMap({ status, coords }) {
  const { t } = useLanguage();
  const PinIcon = PIN_ICONS[status];

  let badgeText = t.location.gpsLoading;
  if (status === 'success') badgeText = `GPS: ${coords.lat}, ${coords.lon}`;
  if (status === 'error') badgeText = t.location.gpsUnavailable;

  return (
    <div className={`map map--${status}`}>
      <div
        className="map__image"
        style={{ backgroundImage: `url("${MAP_IMAGE_URL}")` }}
        aria-hidden="true"
      />
      <PinIcon className="map__pin" size={48} strokeWidth={1.75} aria-hidden="true" />
      <p className="map__badge" role="status">
        {badgeText}
      </p>
      <p className="map__attribution">© OpenStreetMap contributors</p>
    </div>
  );
}
