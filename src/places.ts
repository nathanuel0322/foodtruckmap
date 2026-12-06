export interface Place {
    objectid: string;
    latitude: string;
    longitude: string;
    applicant: string;
    address: string;
    fooditems: string;
}

// Anything with mapbox's LngLatBounds.contains signature.
export interface Bounds {
    contains(lngLat: [number, number]): boolean;
}

export const placesWithinBounds = (places: Place[], bounds: Bounds) =>
    places.filter((place) => bounds.contains([parseFloat(place.longitude), parseFloat(place.latitude)]));
