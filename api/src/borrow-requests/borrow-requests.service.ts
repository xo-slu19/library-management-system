
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  private readonly fineRatePerDay = 50;

  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const dueDate = new Date(dto.dueDate);

    if (dueDate <= new Date()) {
      throw new BadRequestException('Due date must be in the future');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate,
      },
      include: {
        book: true,
        user: true,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: true,
      },
      orderBy: {
        requestedAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
      include: { book: true, user: true },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    return request;
  }

  async updateStatus(id: number, status: BorrowStatus) {
    const request = await this.findOne(id);

    const returnedAt = new Date();

    if (status === BorrowStatus.RETURNED) {
      if (request.status !== BorrowStatus.BORROWED) {
        throw new BadRequestException(
          'Only borrowed books can be returned',
        );
      }

      const fineAmount = calculateFine(
        request.dueDate,
        returnedAt,
        this.fineRatePerDay,
      );

      return this.prisma.borrowRequest.update({
        where: { id },
        data: {
          status,
          returnedAt,
          fineAmount,
        },
        include: { book: true, user: true },
      });
    }

    if (
      status === BorrowStatus.BORROWED &&
      request.status !== BorrowStatus.APPROVED
    ) {
      throw new BadRequestException(
        'Only approved requests can be borrowed',
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status },
      include: { book: true, user: true },
    });
  }
}
