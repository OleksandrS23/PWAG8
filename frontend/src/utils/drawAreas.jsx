//Draw Regions
function drawAreas(areas, map, showInfo) {
    if (areas != null) {
        areas.forEach((a) => {
            if (a.polygon.coordinates != null) {
                const coord = a.polygon.coordinates.map((c) => {
                    return c.map((latLng) => {
                        return { lat: parseFloat(latLng[1]), lng: parseFloat(latLng[0]) }
                    })
                });

                const polygon = new window.google.maps.Polygon({
                    paths: coord,
                    strokeColor: a.color,
                    strokeOpacity: 0.8,
                    strokeWeight: 3,
                    fillColor: a.color,
                    fillOpacity: 0.20
                })
                // Add a listener for the click event.
                polygon.addListener('click', (e) => showInfo(e, a));
                polygon.setMap(map);
            }
        });
    }
}

export default drawAreas;