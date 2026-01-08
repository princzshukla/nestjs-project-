import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}



  async createdUser(registeruserdto: RegisterDto) {
     try {
        return await this.userModel.create({
           fname:registeruserdto.fname,
           lname:registeruserdto.lname,
           email:registeruserdto.email,
           password:registeruserdto.password,
       })
     } catch (error:unknown) {
        console.log(error)
       
        const e = error as {code?:number}
        const duplicate_key_code = 11000;
        if(e.code === duplicate_key_code){
            throw new ConflictException('email is already taken')

        }
        throw error
     }

  }
}
