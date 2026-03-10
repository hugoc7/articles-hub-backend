import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private usersService: UsersService
    ) {}

    public async signIn(email: string, password: string) {

        const user = await this.usersService.findOne(email);
        if(user?.password !== password)
        {
            throw new UnauthorizedException();
        }
        

        const payload = { 
            sub: user._id.toString()
        };
        
        return {
            // Here the JWT secret key that's used for signing the payload 
            // is the key that was passsed in the JwtModule
            access_token: await this.jwtService.signAsync(payload)
        };

    }

}
