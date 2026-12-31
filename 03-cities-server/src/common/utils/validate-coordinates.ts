import { BadRequestException } from "@nestjs/common";

export function validateCoordinates(coords: string): void {
    const coordinates = coords.split(',');
    if (coordinates.length !== 2) {
        throw new BadRequestException('There must be exactly 2 coordinates!');
    }

    const [latitude, longitude] = coordinates.map((element) => element.trim());

    if (!latitude || !longitude) {
        throw new BadRequestException('Coordinates cannot be empty!');
    }

    const decimalPattern = /^[+-]?\d+(\.\d+)?$/;

    if (!decimalPattern.test(latitude) || !decimalPattern.test(longitude)) {
        throw new BadRequestException('Coordinate format not valid!');
    }

    const numLatitude = Number(latitude);
    const numLongitude = Number(longitude);

    if (!Number.isFinite(numLatitude) || !Number.isFinite(numLongitude)) {
        throw new BadRequestException('Latitude and longitude must be finite inputs!');
    }

    if (numLatitude < -90 || numLatitude > 90) {
        throw new BadRequestException('Latitude must be in between -90 and 90 degrees!');
    }

    if (numLongitude < -180 || numLongitude > 180) {
        throw new BadRequestException('Longitude must be in between -180 and 180 degrees!');
    }
}