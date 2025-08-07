import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  async migrateIbge() {
    const states = await axios.get('https://brasilapi.com.br/api/ibge/uf/v1').then(res =>res.data);
    for(const state of states) {
      console.log(state);
    }
  }
}
