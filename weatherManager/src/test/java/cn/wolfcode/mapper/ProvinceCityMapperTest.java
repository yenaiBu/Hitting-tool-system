package cn.wolfcode.mapper;

import cn.wolfcode.domain.ProvinceCity;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

/**
 * SpringBoot 测试类
 */
@SpringBootTest
class ProvinceCityMapperTest {

    // 从 Spring 容器中将我们的 Mapper 接口实现类对象获取到。
    @Autowired
    private ProvinceCityMapper provinceCityMapper;

    @Test
    void getProvincesTest() {
        List<ProvinceCity> provinceCityList = provinceCityMapper.getProvinces();
        provinceCityList.forEach(System.out::println);
    }
}