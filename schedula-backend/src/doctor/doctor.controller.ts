import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { AuthGuard, Roles } from '../auth/guards/auth.guard';

@Controller('doctor')
export class DoctorController {
  constructor(private doctorService: DoctorService) {}

  @Get('profile')
  @UseGuards(AuthGuard)
  @Roles(['DOCTOR'])
  async getProfile(@Request() req: any) {
    return this.doctorService.getProfile(req.user.id);
  }
}
