package cn.wolfcode.service;

import cn.wolfcode.domain.ProvinceCity;

import java.util.List;

/**
 * 天气业务层接口
 */
public interface IProvinceCityService {
    // 查询所有城市信息
    List<ProvinceCity> getProvinces();

    // 查询所有省份信息
    List<ProvinceCity> getProvinceList();

    // 根据省份 id 查询对应城市信息
    List<ProvinceCity> getCityList(Long provinceId);
}
