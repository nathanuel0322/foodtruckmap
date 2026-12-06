import { describe, expect, it } from "vitest";
import { Place, placesWithinBounds } from "./places";

const place = (objectid: string, latitude: string, longitude: string): Place => ({
    objectid,
    latitude,
    longitude,
    applicant: "",
    address: "",
    fooditems: "",
});

// A west/south/east/north box, checked as [lng, lat] like mapbox's LngLatBounds.
const box = (west: number, south: number, east: number, north: number) => ({
    contains: ([lng, lat]: [number, number]) => lng >= west && lng <= east && lat >= south && lat <= north,
});

describe("placesWithinBounds", () => {
    const bounds = box(-122.5, 37.7, -122.4, 37.8);

    it("keeps only places inside the bounds, parsing the string coordinates", () => {
        const inside = place("1", "37.75", "-122.45");
        const outside = place("2", "37.9", "-122.45");
        expect(placesWithinBounds([inside, outside], bounds)).toEqual([inside]);
    });

    it("passes longitude first, then latitude", () => {
        // swapped coordinates would fall outside the box
        expect(placesWithinBounds([place("1", "37.75", "-122.45")], bounds)).toHaveLength(1);
    });

    it("returns nothing for an empty list", () => {
        expect(placesWithinBounds([], bounds)).toEqual([]);
    });
});
