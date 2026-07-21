import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { PatientService } from './patient.service';
import { AuthGuard, Roles } from '../auth/guards/auth.guard';

@Controller('patient')
export class PatientController {
  constructor(private patientService: PatientService) {}

  @Get('profile')
  @UseGuards(AuthGuard)
  @Roles(['PATIENT'])
  async getProfile(@Request() req: any) {
    return this.patientService.getProfile(req.user.id);
  }
}
