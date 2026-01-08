import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly Userservice: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(registeruserdto: RegisterDto) {
    console.log('registeruderdto', RegisterDto);

    const saltRound = 10;
    const hash = await bcrypt.hash(registeruserdto.password, saltRound);

    //logic for register user
    /*    
        1.check if email already exist
        2.hash the password 
        3.store the user into db
        4.generate jwt token
        5.send token in response 
        
    */
    const user = await this.Userservice.createdUser({
      ...registeruserdto,
      password: hash,
    });
    const payload = { sub: user._id, };
    const token = await  this.jwtService.signAsync(payload)
    console.log(token)

return {access_token : token}
    
  }
}
