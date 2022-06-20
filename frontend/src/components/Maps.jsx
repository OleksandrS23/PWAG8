import React, { Fragment } from "react";
import '../styles/maps.css';
import { GoogleMap, LoadScript, Marker, Polygon, useJsApiLoader, useLoadScript } from '@react-google-maps/api';
import * as ReactDOMServer from 'react-dom/server';
import { reduceRight } from "lodash";
import { useState } from "react";
import { useEffect } from "react";

const containerStyle = {
    height: '100%',
    flexGrow: 5
};

const center = {
    lat: 41.5518,
    lng: -8.4229
};

const options = {
    zoomControl: false,
    mapTypeControl: false,
    scaleControl: false,
    streetViewControl: false,
    rotateControl: false,
    fullscreenControl: false,
    mapTypeIds: "roadmap"
}

function Maps(props) {
    //control the calls
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: "YOUR_GOOGLE_API_KEY"
    });

    var infoWindow = isLoaded ? new window.google.maps.InfoWindow() : null;
    const [map, setMap] = useState(null);
    const [firstPoint, setFirstPoint] = useState(true);
    let poly = null;

    const onLoad = React.useCallback(function callback(map) {
        poly = new window.google.maps.Polyline;
        const bounds = new window.google.maps.LatLngBounds(center);
        map.fitBounds(bounds);

        if (props.polyline) {
            //initialize a polyline
            poly = new window.google.maps.Polyline({
                strokeColor: '#000',
                strokeOpacity: 1,
                strokeWeight: 3
            });

            poly.setMap(map)
            map.addListener("click", addLatLng);
        }
        setMap(map);
    }, []);

    const onUnmount = React.useCallback(function callback(map) {
        setMap(null)
    }, []);

    //Add Points in the map
    function addLatLng(event) {
        const path = poly.getPath();

        // Because path is an MVCArray, we can simply append a new coordinate
        // and it will automatically appear.
        path.push(event.latLng);

        props.getPath(event.latLng.toJSON());
    }

    //Show info of the Area
    function showInfo(event, areaInfo) {
        infoWindow.close();
        // Since this polygon has only one path, we can call getPath() to return the
        // MVCArray of LatLngs.
        //var vertices = this.getPath();

        var contentString = ReactDOMServer.renderToStaticMarkup(<h2>{areaInfo.name}</h2>)

        // Replace the info windows content and position.
        infoWindow.setContent(contentString);
        infoWindow.setPosition(event.latLng);

        infoWindow.open(map);
    }

    useEffect(() => {
        if (map && props.areas && props.areas.length > 0) {
            const bounds = new window.google.maps.LatLngBounds();
            props.areas.forEach(a => {
                a.polygon.coordinates[0].forEach(cord => {
                    bounds.extend({
                        lat: parseFloat(cord[1]),
                        lng: parseFloat(cord[0])
                    });
                })
            })
            map.fitBounds(bounds)
        }
    }, [props.areas, map])

    return isLoaded ? (
        <GoogleMap
            mapContainerStyle={containerStyle}
            options={options}
            center={center}
            onLoad={onLoad}
            onUnmount={onUnmount}
        >
            {
                props.areas.map(a => {
                    const path = a.polygon.coordinates[0].map(cord => {
                        return {
                            lat: parseFloat(cord[1]),
                            lng: parseFloat(cord[0])
                        }
                    });
                    if (path)
                        return <Polygon
                            path={path}
                            options={{
                                strokeColor: a.color,
                                strokeOpacity: 0.8,
                                strokeWeight: 3,
                                fillColor: a.color,
                                fillOpacity: 0.20,
                                map: map
                            }}
                            onClick={(e) => showInfo(e, a)}
                        />
                })
            }

        </GoogleMap>

    ) : <>Nothing to Load</>
}

export default Maps;