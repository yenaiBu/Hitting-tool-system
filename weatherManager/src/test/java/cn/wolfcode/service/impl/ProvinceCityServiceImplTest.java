package cn.wolfcode.service.impl;

import cn.wolfcode.domain.ProvinceCity;
import cn.wolfcode.service.IProvinceCityService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

@SpringBootTest
class ProvinceCityServiceImplTest {

    @Autowired
    private IProvinceCityService weatherService;

    @Test
    void getProvinces() {
        List<ProvinceCity> provinceCityList = weatherService.getProvinces();
        provinceCityList.forEach(System.out::println);
    }
}