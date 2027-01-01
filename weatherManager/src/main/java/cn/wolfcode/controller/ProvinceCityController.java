package cn.wolfcode.controller;

import cn.wolfcode.domain.ProvinceCity;
import cn.wolfcode.service.IProvinceCityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController // 将当前类创建对象交给 Spring 容器管理。且只返回数据。
@RequestMapping("/provincecity") // 父路径。将来该 Controller 方法路径前都需要添加该父路径。
public class ProvinceCityController {

    @Autowired
    private IProvinceCityService provinceCityService;

    // 查询所有城市信息
    @GetMapping("/listprovincesCitys")
    public List<ProvinceCity> listprovincesCitys(){
        return provinceCityService.getProvinces();
    }

    // 查询所有省份信息
    @GetMapping("/listprovinces")
    public Map<String,Object> listprovinces(){
        // 该方法为查询所有省份集合。（只要省份）
        List<ProvinceCity> provinceList = provinceCityService.getProvinceList();
        // Map Key -> Value 的模式。我们可以封装成功或者失败，在携带数据。
        Map<String,Object> map = new HashMap<>();
        map.put("state","OK");      // 封装状态，状态若为 200 则成功
        map.put("result",provinceList); // 封装结果。
        return map;
    }

    // 查询省份对应的诚信信息
    @GetMapping("/listcitybyprovinceid")
    public Map<String,Object> listcitybyprovinceid(Long provinceId){
        List<ProvinceCity> cityList = provinceCityService.getCityList(provinceId);
        Map<String,Object> map = new HashMap<>();
        map.put("state","OK");
        map.put("result",cityList);
        return map;
    }



    // 将来他的请求路径就是 http://localhost:8081/provincecity/list
    // @GetMapping("/list")
    // public String myTest(){
    //     return "Hello Controller";
    // }

    // @GetMapping("/get")
    // public ProvinceCity get(){
    //     // 这里面是 Java 对象。
    //     ProvinceCity pc = new ProvinceCity();
    //     pc.setId(1L);
    //     pc.setCityName("沈阳");
    //     pc.setCityId("10010");
    //     pc.setParentId(1L);
    //     return pc;
    // }
}
