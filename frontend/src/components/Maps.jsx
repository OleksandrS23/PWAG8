import React from "react";
import '../styles/maps.css';
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';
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
        googleMapsApiKey: "AIzaSyAoGkUZ3gf3V9ie7wFXOYlYaMNOWRtvrig"
    });

    
    var infoWindow = isLoaded ? new window.google.maps.InfoWindow() : null;
    const [map, setMap] = useState(null);
    const [firstPoint, setFirstPoint] = useState(true);
    let poly = null;

    const onLoad = React.useCallback(function callback(map) {
        poly = new window.google.maps.Polyline;
        const bounds = new window.google.maps.LatLngBounds(center);
        map.fitBounds(bounds);

        if(props.polyline){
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
    function showInfo(event, areaInfo){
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

    return isLoaded ? (

        <GoogleMap
            mapContainerStyle={containerStyle}
            options={options}
            center={center}
            onLoad={onLoad}
            onUnmount={onUnmount}
        >
            { /* Child components, such as markers, info windows, etc. */ }

            {props.areas != null ? (
                props.drawAreas(props.areas, map, showInfo)
            ) : null}

        </GoogleMap>
        
    ) : <>Nothing to Load</>
}

export default Maps;