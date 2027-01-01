package cn.wolfcode.mapper;

import cn.wolfcode.domain.ProvinceCity;

import java.util.List;

/**
 * 天气查询 Mapper 接口
 */
public interface ProvinceCityMapper {
    // 查询所有城市信息
    List<ProvinceCity> getProvinces();

    // 查询所有省份信息
    List<ProvinceCity> getProvinceList();

    // 根据省份 id 查询对应城市信息
    List<ProvinceCity> getCityList(Long provinceId);
}
