declare class Coordinate {
    coordinates: Array<[number, number]>;
}
declare class Polygon {
    type: string;
    coordinates: Array<Coordinate>;
}
export declare class UpdateAreaDto {
    name: string;
    price: string;
    polygon: Polygon;
}
export {};
