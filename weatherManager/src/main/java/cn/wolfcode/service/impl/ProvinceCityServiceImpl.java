package cn.wolfcode.service.impl;

import cn.wolfcode.domain.ProvinceCity;
import cn.wolfcode.mapper.ProvinceCityMapper;
import cn.wolfcode.service.IProvinceCityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service    // 将当前类创建对象存储到 Spring 容器中。同时代表他是一个业务层
public class ProvinceCityServiceImpl implements IProvinceCityService {

    // 在 Spring 容器中将刚刚测试好的 WeatherMapper 对象获取到
    @Autowired
    private ProvinceCityMapper provinceCityMapper;

    @Override
    public List<ProvinceCity> getProvinces() {
        // 我们直接调用 Mapper 层的 getProvinces 方法即可。
        return provinceCityMapper.getProvinces();
    }

    @Override
    public List<ProvinceCity> getProvinceList() {
        return provinceCityMapper.getProvinceList();
    }

    @Override
    public List<ProvinceCity> getCityList(Long provinceId) {
        // 若省份信息 id 有误，则抛异常给与用户提示。
        if(provinceId == null){
            throw new RuntimeException("省份ID有误");
        }
        return provinceCityMapper.getCityList(provinceId);
    }
}
