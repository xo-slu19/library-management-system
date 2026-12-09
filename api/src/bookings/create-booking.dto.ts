
import {
  IsInt,
  IsDateString,
  Min,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'validBookingTime', async: false })
class ValidBookingTime implements ValidatorConstraintInterface {
  validate(endTime: string, args: ValidationArguments) {
    const startTime = (args.object as CreateBookingDto).startTime;

    return (
      !isNaN(new Date(startTime).getTime()) &&
      !isNaN(new Date(endTime).getTime()) &&
      new Date(endTime) > new Date(startTime)
    );
  }

  defaultMessage() {
    return 'End time must be later than start time';
  }
}

export class CreateBookingDto {
  @IsInt()
  @Min(1)
  spaceId: number;

  @IsDateString()
  startTime: string;

  @IsDateString()
  @Validate(ValidBookingTime)
  endTime: string;
}
