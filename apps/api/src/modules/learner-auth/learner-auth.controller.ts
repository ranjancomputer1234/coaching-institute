import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { LearnerAuthService } from './learner-auth.service';
import {
  LearnerLoginDto,
  LearnerRegisterDto,
  LearnerUpdateMeDto,
  PasswordForgotDto,
  PasswordResetDto,
  PasswordVerifyDto,
  ResendVerificationDto,
  VerifyChallengeDto,
} from './dto/learner-auth.dto';
import { LearnerJwtAuthGuard } from '../../common/guards/learner-jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OptionalLearnerJwtAuthGuard } from '../../common/guards/optional-learner-jwt-auth.guard';

@Controller()
export class LearnerAuthController {
  constructor(private readonly learnerAuth: LearnerAuthService) {}

  @Post('auth/register')
  register(@Body() dto: LearnerRegisterDto) {
    return this.learnerAuth.register(dto);
  }

  @Post('auth/login')
  login(@Body() dto: LearnerLoginDto) {
    return this.learnerAuth.login(dto);
  }

  /**
   * Google Sign-In. The body is a plain object so extra keys are ignored.
   * Nest keeps one route decorator per method, so the older path is separate.
   */
  @Post('auth/google')
  googleSignIn(@Body() body: Record<string, unknown>) {
    return this.exchangeGoogle(body);
  }

  @Post('auth/google/exchange')
  googleExchange(@Body() body: Record<string, unknown>) {
    return this.exchangeGoogle(body);
  }

  private exchangeGoogle(body: Record<string, unknown>) {
    const text = (value: unknown) =>
      typeof value === 'string' && value.trim() ? value.trim() : undefined;
    const num = (value: unknown) => {
      if (typeof value === 'number' && Number.isFinite(value)) return value;
      if (typeof value === 'string' && value.trim()) {
        const parsed = Number(value);
        if (Number.isFinite(parsed)) return parsed;
      }
      return undefined;
    };
    return this.learnerAuth.googleSignIn({
      idToken: text(body?.idToken) ?? text(body?.id_token) ?? '',
      phone: text(body?.phone),
      city: text(body?.city),
      addressLine1: text(body?.addressLine1),
      addressLine2: text(body?.addressLine2),
      state: text(body?.state),
      pincode: text(body?.pincode),
      placeId: text(body?.placeId),
      latitude: num(body?.latitude),
      longitude: num(body?.longitude),
    });
  }

  @Post('auth/challenges/:id/verify')
  verifyChallenge(@Param('id') id: string, @Body() dto: VerifyChallengeDto) {
    return this.learnerAuth.verifyChallenge(id, dto);
  }

  @UseGuards(OptionalLearnerJwtAuthGuard)
  @Post('auth/email/resend')
  resendVerification(
    @Body() dto: ResendVerificationDto,
    @CurrentUser() user?: { learnerId?: string },
  ) {
    return this.learnerAuth.resendVerification(dto, user?.learnerId);
  }

  @Post('auth/password/forgot')
  passwordForgot(@Body() dto: PasswordForgotDto) {
    return this.learnerAuth.passwordForgot(dto);
  }

  @Post('auth/password/verify')
  passwordVerify(@Body() dto: PasswordVerifyDto) {
    return this.learnerAuth.passwordVerify(dto);
  }

  @Post('auth/password/reset')
  passwordReset(@Body() dto: PasswordResetDto) {
    return this.learnerAuth.passwordReset(dto);
  }

  @Post('auth/logout')
  logout() {
    return { ok: true };
  }

  @UseGuards(LearnerJwtAuthGuard)
  @Get('me')
  me(@CurrentUser() user: { learnerId: string }) {
    return this.learnerAuth.me(user.learnerId);
  }

  @UseGuards(LearnerJwtAuthGuard)
  @Patch('me')
  updateMe(
    @CurrentUser() user: { learnerId: string },
    @Body() dto: LearnerUpdateMeDto,
  ) {
    return this.learnerAuth.updateMe(user.learnerId, dto);
  }
}
