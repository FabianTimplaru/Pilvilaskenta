import { Controller, Get, Post, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { AppService } from './app.service.js';
import { AuthService } from './auth/auth.service.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBody, ApiOkResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
    private readonly authService: AuthService
  ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @ApiTags('Authentication')
  @ApiOperation({
    summary: 'User login',
    description: 'Authenticates a user using their email address and password and returns a JWT access token.'
  })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['username', 'password'],
      properties: {
        username: {
          type: 'string',
          format: 'email',
          example: 'user@example.com',
          description: 'E-mail address of the user.'
        },
        password: {
          type: 'string',
          format: 'password',
          example: 'Password123!',
          description: 'Password of the user.'
        }
      }
    }
  })
  @ApiOkResponse({
    description: 'User successfully authenticated.',
    schema: {
      type: 'object',
      required: ['access_token'],
      properties: {
        access_token: {
          type: 'string',
          description: 'JWT access token used to authenticate protected API requests.',
          example: 'eyJhbGciOiJIUzI1NiIs...'
        }
      }
    }
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid e-mail or password.'
  })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('local'))
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }
}
