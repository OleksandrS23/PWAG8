//Draw Regions
function drawAreas(areas, map, showInfo){
    if (areas != null){
        areas.map((a) => {
            if(a.polygon.coordinates != null){
                const coord = a.polygon.coordinates.map((c) =>{
                const ll = c.map((latLng) => {
                        return {lat: latLng[1], lng: latLng[0]}
                    })
                    return ll;
                });
                
                const polygon = new window.google.maps.Polygon({
                    paths: coord,
                    strokeColor: areas.color,
                    strokeOpacity: 0.8,
                    strokeWeight: 3,
                    fillColor: areas.color,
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