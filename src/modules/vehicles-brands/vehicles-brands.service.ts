import { Injectable } from '@nestjs/common';
import { CreateVehiclesBrandDto } from './dto/create-vehicles-brand.dto';
import { UpdateVehiclesBrandDto } from './dto/update-vehicles-brand.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { VehiclesBrand } from './entities/vehicles-brand.entity';
import { Like, Repository } from 'typeorm';
import axios from 'axios';
import { VehiclesModel } from '../vehicles-models/entities/vehicles-model.entity';
import { brandsResponse } from 'src/brands';
import { VehiclesVersion } from '../vehicles-versions/entities/vehicles-version.entity';

@Injectable()
export class VehiclesBrandsService {
  constructor(
    @InjectRepository(VehiclesBrand) private vehiclesBrandsRespository: Repository<VehiclesBrand>,
    @InjectRepository(VehiclesModel) private vehiclesModelsRespository: Repository<VehiclesModel>,
    @InjectRepository(VehiclesVersion) private vehiclesVersionsRespository: Repository<VehiclesVersion>,
  ) { }

  async migrateVehicleBrand() {
    const brandsCars = await axios.get('https://brasilapi.com.br/api/fipe/marcas/v1/carros').then(res => res.data);
    /* const brandsMotorcycles = await axios.get('https://brasilapi.com.br/api/fipe/marcas/v1/motos').then(res => res.data);
    const brandsTrucks = await axios.get('https://brasilapi.com.br/api/fipe/marcas/v1/caminhoes').then(res => res.data); */

    for (const brandCar of brandsCars) {
      const exist = await this.vehiclesBrandsRespository.findOne({ where: { apiValue: brandCar.valor, type: 'carros' } });
      if (!exist) {
        const data = this.vehiclesBrandsRespository.create({
          name: brandCar.nome,
          apiValue: brandCar.valor,
          type: 'carros',
        });

        const brand = await this.vehiclesBrandsRespository.save(data);
        await this.migrateVehiclesModels(brand);
        await this.migrateVehiclesVersions(brand);
      } else {
        await this.migrateVehiclesModels(exist);
        await this.migrateVehiclesVersions(exist);
      }
    }

    /* for (const brandMotorcycles of brandsMotorcycles) {
      const exist = await this.vehiclesBrandsRespository.findOne({ where: { apiValue: brandMotorcycles.valor, type: 'motos' } });
      if (!exist) {
        const data = this.vehiclesBrandsRespository.create({
          name: brandMotorcycles.nome,
          apiValue: brandMotorcycles.valor,
          type: 'motos',
        });

        const brand = await this.vehiclesBrandsRespository.save(data);
        await this.migrateVehiclesModels(brand);
      } else {
        await this.migrateVehiclesModels(exist);
      }
    }

    for (const brandTrucks of brandsTrucks) {
      const exist = await this.vehiclesBrandsRespository.findOne({ where: { apiValue: brandTrucks.valor, type: 'caminhoes' } });
      if (!exist) {
        const data = this.vehiclesBrandsRespository.create({
          name: brandTrucks.nome,
          apiValue: brandTrucks.valor,
          type: 'caminhoes',
        });

        const brand = await this.vehiclesBrandsRespository.save(data);
        await this.migrateVehiclesModels(brand);
      } else {
        await this.migrateVehiclesModels(exist);
      }
    } */

    const [data, total] = await this.vehiclesBrandsRespository.findAndCount({ order: { name: 'ASC' } });

    return {
      success: true,
      total,
      data
    }
  }

  async migrateVehiclesModels(brand: VehiclesBrand) {
    const brandCNM = brandsResponse.data.find(item => item.name.toLowerCase() == brand.name.toLowerCase());
    if(!brandCNM) return;
    const {data} = await axios.get(`https://www.chavesnamao.com.br/api/ads/vehicle/model?brandId=${brandCNM?.id}`).then(res => res.data);
    for (const model of data) {
      const exist = await this.vehiclesModelsRespository.findOne({ where: { apiValue: model.id, brand: {id: brand.id} } });
      if (!exist) {
        const data = this.vehiclesModelsRespository.create({
          name: model.name,
          apiValue: model.id,
          brand,
        });

        await this.vehiclesModelsRespository.save(data);
      }
    }
  }

  async migrateVehiclesVersions(brand: VehiclesBrand) {
    const versions = await axios.get(`https://brasilapi.com.br/api/fipe/veiculos/v1/${brand.type}/${brand.apiValue}`).then(res => res.data);
    for (const version of versions) {
      const exist = await this.vehiclesVersionsRespository.findOne({ where: { name: version.modelo, brand: {id: brand.id} } });
      if (!exist) {
        const data = this.vehiclesVersionsRespository.create({
          name: version.modelo,
          brand,
        });

        await this.vehiclesVersionsRespository.save(data);
      }
    }
  }

  async findAll() {
    const [results, total] = await this.vehiclesBrandsRespository.findAndCount();

    return {
      success: true,
      total,
      results,
    }
  }

  async findModels(brandId: number,) {
    const [results, total] = await this.vehiclesModelsRespository.findAndCount({
      where: {brand: {id: brandId}}
    });

    return {
      success: true,
      total,
      results,
    }
  }

  async findVersions(brandId: number, term: string) {
    const isNumeric = !isNaN(Number(term));
    const model = await this.vehiclesModelsRespository.findOne({where: isNumeric ? {id: Number(term)} : {name: Like(`${term}%`)}})
    const brand = await this.vehiclesBrandsRespository.findOne({where: [{id: brandId}, ]})

    const [results, total] = await this.vehiclesVersionsRespository.findAndCount({
      where: {brand: {id: brand?.id}, name: Like(`${model?.name}%`)}
    });

    return {
      success: true,
      model,
      brand,
      total,
      results,
    }
  }
}
