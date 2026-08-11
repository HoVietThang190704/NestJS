import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';

@Injectable()
export class RefreshAuthGuard extends AuthGuard('refresh-jwt') {
  
}
