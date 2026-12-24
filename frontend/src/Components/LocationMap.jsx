
import { useEffect, useState } from 'react'
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './LocationMap.css'

const PROPERTY_ADDRESS =
    '8V35+286, Abhinav Vidhya Mandir Marg, Bhayandar, Ghoddev, Lazarus Park, Bhayandar East, Mira Bhayandar, Maharashtra 401105, India'

const propertyIcon = L.divIcon({
    className: 'property-marker-wrapper',
    html: '<div class="property-marker"><span></span></div>',
    iconSize: [36, 36],
    iconAnchor: [18, 18]
})

function MapFocus({ position }) {
    const map = useMap()

    useEffect(() => {
        if (position) {
            map.flyTo(position, 16, { duration: 1.5 })
        }
    }, [position, map])

    return null
}

function LocationMap() {
    const [position, setPosition] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        async function findProperty() {
            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(PROPERTY_ADDRESS)}`
                )

                if (!response.ok) throw new Error('Location lookup failed')

                const results = await response.json()

                if (!results.length) throw new Error('Location not found')

                setPosition([
                    Number(results[0].lat),
                    Number(results[0].lon)
                ])
            } catch (err) {
                console.error(err)
                setError(true)
            } finally {
                setLoading(false)
            }
        }

        findProperty()
    }, [])

    const googleMapsUrl =
        `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(PROPERTY_ADDRESS)}`

    return (
        <section className="location-section" id="location">
            <div className="location-heading">
                <div>
                    <p className="location-eyebrow">A CONNECTED ADDRESS</p>
                    <h2>
                        Everything closer.
                        <br />
                        <em>Life, better connected.</em>
                    </h2>
                </div>

                <p className="location-description">
                    Discover the convenience of living in a neighbourhood
                    connected to everyday essentials, education and transport.
                </p>
            </div>

            <div className="location-layout">
                <div className="map-wrapper">
                    {position ? (
                        <MapContainer
                            center={position}
                            zoom={16}
                            scrollWheelZoom={true}
                            className="property-map"
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            <MapFocus position={position} />

                            <Marker position={position} icon={propertyIcon}>
                                <Popup>
                                    <strong>Panchvati Complex</strong>
                                    <br />
                                    Goddev, Bhayandar East
                                </Popup>
                            </Marker>
                        </MapContainer>
                    ) : (
                        <div className="map-loading">
                            {error
                                ? 'Unable to load the property location. Please try again.'
                                : 'Locating Panchvati Complex...'}
                        </div>
                    )}

                    <div className="map-label">
                        <span className="map-label-dot"></span>
                        PANCHVATI COMPLEX
                    </div>
                </div>

                <div className="location-info">
                    <p className="location-eyebrow">THE NEIGHBOURHOOD</p>
                    <h3>Well connected to what matters.</h3>

                    <p className="address-text">
                        8V35+286, Abhinav Vidhya Mandir Marg,
                        Bhayandar East, Maharashtra 401105.
                    </p>

                    <div className="location-note">
                        <span>01</span>
                        <p>
                            Explore nearby transport, education, healthcare
                            and lifestyle destinations.
                        </p>
                    </div>

                    <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="directions-button"
                    >
                        Get Directions ↗
                    </a>
                </div>
            </div>
        </section>
    )
}

export default LocationMap
