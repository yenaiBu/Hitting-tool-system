package cn.wolfcode;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * SpringBoot 的主启动类。将来启动程序在这里启动
 */
@MapperScan("cn.wolfcode.mapper")
@SpringBootApplication
public class WeatherApp {

    public static void main(String[] args) {
        SpringApplication.run(WeatherApp.class,args);
    }

}
