package cn.wolfcode.controller;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Map;

/**
 * 第三方接口，天气查询 Controller
 * */
@RestController
@RequestMapping("/weather")     // 父级路径
public class WeatherController {

    // 根据城市 id 查询当前城市的天气情况 （三方接口）
    @GetMapping("/selectweather")
    public Map selectWeather(Long cityId){
        // 创建一个 Rest 模板
        RestTemplate restTemplate = new RestTemplate();
        // 设置请求路径及参数 （三方接口的路径及所需参数）
        String uriString = UriComponentsBuilder.fromHttpUrl("https://apis.tianapi.com/tianqi/index")
                .queryParam("key","3796a42f97e00d4e035932d8d3b6f9cc")
                .queryParam("city",cityId)
                .queryParam("type","1")
                .toUriString();
        // 设置请求信息
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", "application/x-www-form-urlencoded");
        HttpEntity<String> entity = new HttpEntity<>("body",httpHeaders);
        ResponseEntity<Map> response = restTemplate.exchange(uriString, HttpMethod.POST,entity,Map.class);
        Map result = response.getBody();
        return result;
    }

    // 查询打工人语录（三方接口）
    @GetMapping("/workerquote")
    public Map workerQuote(){
        RestTemplate restTemplate = new RestTemplate();
        // 设置请求路径及参数 （三方接口的路径及所需参数）
        String uriString = UriComponentsBuilder.fromHttpUrl("https://apis.tianapi.com/dgryl/index")
                .queryParam("key","3796a42f97e00d4e035932d8d3b6f9cc")
                .toUriString();
        // 设置请求信息
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", "application/x-www-form-urlencoded");
        HttpEntity<String> entity = new HttpEntity<>("body",httpHeaders);
        ResponseEntity<Map> response = restTemplate.exchange(uriString, HttpMethod.POST,entity,Map.class);
        Map result = response.getBody();
        return result;
    }

    // 查询全网热搜榜（三方接口）
    @GetMapping("/networkhot")
    public Map networkHot(){
        RestTemplate restTemplate = new RestTemplate();
        // 设置请求路径及参数 （三方接口的路径及所需参数）
        String uriString = UriComponentsBuilder.fromHttpUrl("https://apis.tianapi.com/networkhot/index")
                .queryParam("key","3796a42f97e00d4e035932d8d3b6f9cc")
                .toUriString();
        // 设置请求信息
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.add("Content-Type", "application/x-www-form-urlencoded");
        HttpEntity<String> entity = new HttpEntity<>("body",httpHeaders);
        ResponseEntity<Map> response = restTemplate.exchange(uriString, HttpMethod.POST,entity,Map.class);
        Map result = response.getBody();
        return result;
    }
}
