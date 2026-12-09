
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const ratePerDay = 50;

  it('should return zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-10T10:00:00');
    const returnDate = new Date('2026-12-10T10:00:00');

    const fine = calculateFine(dueDate, returnDate, ratePerDay);

    expect(fine).toBe(0);
  });

  it('should calculate a fine when a book is returned late', () => {
    const dueDate = new Date('2026-12-10T10:00:00');
    const returnDate = new Date('2026-12-13T10:00:00');

    const fine = calculateFine(dueDate, returnDate, ratePerDay);

    expect(fine).toBe(150);
  });
});
