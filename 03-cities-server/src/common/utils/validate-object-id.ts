import { BadRequestException } from "@nestjs/common";
import { isObjectIdOrHexString } from "mongoose";

export function validateObjectId(id: string): void {
    if (!isObjectIdOrHexString(id)) {
        throw new BadRequestException('Invalid ObjectId');
    }
};