declare class Coordinate {
    coordinates: Array<[number, number]>;
}
declare class Polygon {
    type: string;
    coordinates: Array<Coordinate>;
}
export declare class CreateAreaDto {
    name: string;
    price: number;
    polygon: Polygon;
}
export {};
